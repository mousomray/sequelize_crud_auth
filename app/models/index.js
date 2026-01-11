'use strict';

const { sequelize } = require('../config/db');

// Import models manually
const Student = require('./student');
const User = require('./user');

User.hasMany(Student, {
    foreignKey: 'userId',
    as: 'students',
});

Student.belongsTo(User, {
    foreignKey: 'userId',
    as: 'users',
});

// 🔹 Store models
const db = {
    sequelize,
    Student,
    User
};

module.exports = db;
