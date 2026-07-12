const fs = require('fs');
const path = require('path');

const modelsDir = path.join(__dirname, 'src', 'models');
const configDir = path.join(__dirname, 'src', 'config');
const repositoriesDir = path.join(__dirname, 'src', 'repositories');
const srcDir = path.join(__dirname, 'src');

// 1. Rewrite db.js
const dbJsContent = `import { Sequelize } from 'sequelize';
import dotenv from 'dotenv';
import logger from './logger.js';

dotenv.config();

const sequelize = new Sequelize(
  process.env.DB_NAME || 'transitops',
  process.env.DB_USER,
  process.env.DB_PASSWORD,
  {
    host: process.env.DB_SERVER || 'localhost',
    dialect: 'mssql',
    logging: msg => logger.debug(msg),
    dialectOptions: {
      options: {
        encrypt: true,
        trustServerCertificate: true // For local dev
      }
    }
  }
);

export const connectDB = async () => {
  try {
    await sequelize.authenticate();
    logger.info('MSSQL Connection has been established successfully.');
  } catch (error) {
    logger.error('Unable to connect to the database:', error);
    throw error;
  }
};

export default sequelize;
`;
fs.writeFileSync(path.join(configDir, 'db.js'), dbJsContent);

// 2. Rewrite server.js
let serverJsContent = fs.readFileSync(path.join(srcDir, 'server.js'), 'utf8');
serverJsContent = serverJsContent.replace('import { connectMongo } from \'./config/db.js\';', 'import sequelize, { connectDB } from \'./config/db.js\';');
serverJsContent = serverJsContent.replace('await connectMongo();', 'await connectDB();\n    await sequelize.sync(); // Auto-create tables');
fs.writeFileSync(path.join(srcDir, 'server.js'), serverJsContent);

// 3. Rewrite BaseRepository.js
const baseRepoContent = `class BaseRepository {
  constructor(model) {
    this.model = model;
  }

  async findAll(options = {}) {
    return await this.model.findAll(options);
  }

  async findAndCountAll(options = {}) {
    return await this.model.findAndCountAll(options);
  }

  async findById(id, options = {}) {
    return await this.model.findByPk(id, options);
  }

  async findOne(options = {}) {
    return await this.model.findOne(options);
  }

  async create(data) {
    return await this.model.create(data);
  }

  async bulkCreate(dataList) {
    return await this.model.bulkCreate(dataList);
  }

  async update(id, data) {
    const record = await this.model.findByPk(id);
    if (!record) return null;
    return await record.update(data);
  }

  async delete(id) {
    const record = await this.model.findByPk(id);
    if (!record) return false;
    await record.destroy();
    return true;
  }

  async count(options = {}) {
    return await this.model.count(options);
  }
}

export default BaseRepository;
`;
fs.writeFileSync(path.join(repositoriesDir, 'BaseRepository.js'), baseRepoContent);

console.log("Rewrote config, server.js, and BaseRepository");
