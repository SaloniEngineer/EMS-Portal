const Employee = require('../models/employee');

const getEmployees = async (req, res) => {
    try {

        const employees = await Employee.find()
            .populate('reportingManager', 'name');

        res.status(200).json(employees);

    } catch (err) {

        res.status(500).json({
            message: err.message
        });

    }
};

const createEmployee = async (req, res) => {
    try {

        if (
            req.body.reportingManager &&
            req.body.reportingManager === req.body._id
        ) {
            return res.status(400).json({
                message: "Employee cannot be their own manager"
            });
        }

        const newEmployee = new Employee(req.body);

        await newEmployee.save();

        res.status(201).json(newEmployee);

    } catch (err) {

        res.status(400).json({
            message: err.message
        });

    }
};

const getReportees = async (req, res) => {
    try {

        const reportees = await Employee.find({
            reportingManager: req.params.id
        }).populate('reportingManager', 'name');

        res.status(200).json(reportees);

    } catch (err) {

        res.status(500).json({
            message: err.message
        });

    }
};

module.exports = {
    getEmployees,
    createEmployee,
    getReportees
};