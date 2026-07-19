const express = require('express');
const router = express.Router();

const {
    getEmployees,
    createEmployee,
    getReportees
} = require('../Controllers/employee controller');

const { authenticate } = require('../middleware/authMiddleware');
const { authorize } = require('../middleware/roleMiddleware');
const Employee = require('../models/employee');

router.get('/', authenticate, getEmployees);

router.get('/:id/reportees', authenticate, getReportees);

router.post('/', authenticate, authorize('Super Admin', 'HR Manager'), createEmployee);

router.put('/:id', authenticate, authorize('Super Admin', 'HR Manager'), async (req, res) => {
    try {

        if (
            req.user.role === "HR Manager" &&
            req.body.role === "Super Admin"
        ) {
            return res.status(403).json({
                message: "HR Manager cannot assign Super Admin role"
            });
        }

        const updatedEmployee = await Employee.findByIdAndUpdate(
            req.params.id,
            req.body,
            { new: true }
        );

        res.json(updatedEmployee);

    } catch (err) {
        res.status(400).json({ message: err.message });
    }
});

router.delete('/:id', authenticate, authorize('Super Admin'), async (req, res) => {
    try {
        await Employee.findByIdAndDelete(req.params.id);
        res.json({ message: "Employee deleted successfully" });
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

module.exports = router;