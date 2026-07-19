const Employee = require('../models/employee');

const getDashboardStats = async (req, res) => {
    try {
        const totalCount = await Employee.countDocuments();
        const activeCount = await Employee.countDocuments({ status: 'Active' });
        const inactiveCount = await Employee.countDocuments({ status: 'Inactive' });
        const departments = await Employee.distinct('department');

        res.status(200).json({
            totalCount,
            activeCount,
            inactiveCount,
            departmentsCount: departments.length
        });
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};

module.exports = { getDashboardStats };