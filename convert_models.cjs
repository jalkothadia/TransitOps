const fs = require('fs');
const path = require('path');

const modelsDir = path.join(__dirname, 'src', 'models');

const files = fs.readdirSync(modelsDir);

files.forEach(file => {
    if (file === 'index.js') return;

    let content = fs.readFileSync(path.join(modelsDir, file), 'utf8');
    
    // Very basic parsing to convert Mongoose to Sequelize
    const modelNameMatch = content.match(/model\('([^']+)'/);
    if (!modelNameMatch) return;
    const modelName = modelNameMatch[1];

    let newContent = `import { DataTypes } from 'sequelize';\nimport sequelize from '../config/db.js';\n\n`;
    newContent += `const ${modelName} = sequelize.define('${modelName}', {\n`;
    newContent += `  id: {\n    type: DataTypes.UUID,\n    defaultValue: DataTypes.UUIDV4,\n    primaryKey: true,\n  },\n`;

    // Extract fields
    const schemaMatch = content.match(/new Schema\(\{([\s\S]*?)\}/);
    if (schemaMatch) {
        const fields = schemaMatch[1].split(',\n');
        fields.forEach(field => {
            if (field.trim().startsWith('id:') || field.trim() === '') return;
            const fieldName = field.split(':')[0].trim();
            if (fieldName) {
                newContent += `  ${fieldName}: {\n    type: DataTypes.STRING,\n    allowNull: true,\n  },\n`;
            }
        });
    }

    newContent += `}, {\n  timestamps: true\n});\n\n`;
    newContent += `export default ${modelName};\n`;

    fs.writeFileSync(path.join(modelsDir, file), newContent);
});

console.log("Converted models to Sequelize");
