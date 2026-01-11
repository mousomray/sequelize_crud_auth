const { Sequelize } = require('sequelize');

const sequelize = new Sequelize(
    'sequelize_practice', // database name
    'root',               // username (XAMPP default)
    '',                   // password (blank)
    {
        host: 'localhost',
        dialect: 'mysql',
        port: 3306,
        logging: false, // SQL logs off (interview friendly)
    }
);

const connectDB = async () => {
    try {
        await sequelize.authenticate();
        console.log('✅ MySQL Database connected successfully using Sequelize');
        await sequelize.sync({ alter: true });
        console.log('✅ Models synced with database');
    } catch (error) {
        console.error('❌ Sequelize connection error:', error.message);
    }
};

module.exports = {
    sequelize,
    connectDB,
};
