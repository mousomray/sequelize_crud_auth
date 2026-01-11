const { DataTypes } = require('sequelize');
const { sequelize } = require('../config/db');

const User = sequelize.define(
    'User',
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

        email: {
            type: DataTypes.STRING,
            allowNull: false,
            unique: true,
            validate: {
                notEmpty: {
                    msg: 'Email is required',
                },
                isEmail: {
                    msg: 'Please enter a valid email address',
                },
            },
        },
        phone: {
            type: DataTypes.STRING,
            allowNull: false,
            validate: {
                notEmpty: {
                    msg: 'Phone number is required',
                },
                isNumeric: {
                    msg: 'Phone number must contain only digits',
                },
                len: {
                    args: [10, 10],
                    msg: 'Phone number must be exactly 10 digits',
                },
            },
        },

        password: {
            type: DataTypes.STRING,
            allowNull: false,
        },


    },
    {
        tableName: 'users',
        timestamps: true,
    }
);

module.exports = User;




