const { Student } = require('../models');
const { User } = require('../models');

class StudentController {

    // ✅ Create Student
    async create(req, res) {
        try {
            const userId = req.user.id;
            const data = await Student.create({ ...req.body, userId: userId });

            res.status(201).json({
                message: "Student added successfully",
                data
            });
        } catch (error) {
            console.error(error);

            if (error.name === 'SequelizeValidationError') {
                return res.status(400).json({
                    message: "Validation error",
                    errors: error.errors.map(err => err.message),
                });
            }

            res.status(500).json({ message: "An unexpected error occurred" });
        }
    }

    // ✅ Get All Students
    async getall(req, res) {
        try {
            const page = parseInt(req.query.page) || 1;
            const limit = parseInt(req.query.limit) || 10;

            const offset = (page - 1) * limit;

            const { count, rows } = await Student.findAndCountAll({
                limit,
                offset,
                include: {
                    model: User,
                    as: 'users'   // ⚠️ association alias must match
                },
                order: [['createdAt', 'DESC']]
            });

            res.status(200).json({
                message: "Students fetched successfully",
                totalRecords: count,
                currentPage: page,
                totalPages: Math.ceil(count / limit),
                students: rows
            });

        } catch (error) {
            console.error(error);
            res.status(500).json({ message: "Error retrieving student data" });
        }
    }


    // ✅ Get Single Student
    async getsingle(req, res) {
        const id = req.params.id;

        try {
            const data = await Student.findByPk(id);
            if (!data) {
                return res.status(404).json({ message: "Student not found" });
            }
            res.status(200).json({
                message: "Single student fetched",
                data
            });
        } catch (error) {
            console.error(error);
            res.status(500).json({ message: "Error retrieving student data" });
        }
    }

    // ✅ Update Student
    async studentupdate(req, res) {
        const id = req.params.id;

        try {
            // ✅ Step 1: check existence
            const student = await Student.findByPk(id);

            if (!student) {
                return res.status(404).json({ message: "Student not found" });
            }

            // ✅ Step 2: update
            await student.update(req.body);

            res.status(200).json({
                message: "Student updated successfully",
                data: student
            });

        } catch (error) {
            console.error(error);

            if (error.name === 'SequelizeValidationError') {
                return res.status(400).json({
                    message: "Validation error",
                    errors: error.errors.map(err => err.message),
                });
            }

            res.status(500).json({ message: "Error updating student data" });
        }
    }


    // ✅ Delete Student
    async studentdelete(req, res) {
        const id = req.params.id;

        try {
            const deleted = await Student.destroy({
                where: { id }
            });

            if (!deleted) {
                return res.status(404).json({ message: "Student not found" });
            }

            res.status(200).json({ message: "Student deleted successfully" });
        } catch (error) {
            console.error(error);
            res.status(500).json({ message: "Error deleting student" });
        }
    }
}

module.exports = new StudentController();
