const { DataTypes } = require('sequelize');
const { sequelize } = require('../config/db');

const Student = sequelize.define(
    'Student',
    {
        id: {
            type: DataTypes.INTEGER,
            autoIncrement: true,
            primaryKey: true,
        },

        name: {
            type: DataTypes.STRING,
            allowNull: false,
            validate: {
                notEmpty: {
                    msg: 'Name is Required',
                },
            },
        },

        course: {
            type: DataTypes.STRING,
            allowNull: false,
            validate: {
                notEmpty: {
                    msg: 'Course is Required',
                },
            },
        },

        userId: {
            type: DataTypes.INTEGER,
            allowNull: false,
            references: {
                model: 'users',   // ✔ EXACT table name
                key: 'id',
            },
            onDelete: 'CASCADE',  // 🔥 important
            onUpdate: 'CASCADE',
        },
    },
    {
        tableName: 'students',
        timestamps: true,
    }
);

module.exports = Student;
