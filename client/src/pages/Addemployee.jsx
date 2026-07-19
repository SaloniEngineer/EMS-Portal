import { useState, useContext, useEffect } from 'react';
import { MyContext } from '../MyContext';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';

const Addemployee = () => {
    const { setEmployees, employees } = useContext(MyContext);
    const navigate = useNavigate();

    const [formData, setFormData] = useState({
        name: '',
        email: '',
        phone: '',
        department: '',
        designation: '',
        salary: '',
        role: 'Employee',
        reportingManager: ''
    });

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        try {
            const token = localStorage.getItem('token');

            const payload = { ...formData };

            if (!payload.reportingManager) {
                delete payload.reportingManager;
            }

            await axios.post(
                'http://localhost:8080/api/employees',
                payload,
                {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                }
            );

            navigate('/employees');

        } catch (err) {
            console.error('Add employee failed:', err);
        }
    };

    useEffect(() => {
        const fetchEmployees = async () => {
            try {
                const token = localStorage.getItem('token');

                const { data } = await axios.get(
                    'http://localhost:8080/api/employees',
                    {
                        headers: {
                            Authorization: `Bearer ${token}`
                        }
                    }
                );

                setEmployees(data);

            } catch (err) {
                console.error('Failed to fetch employees:', err);
            }
        };

        fetchEmployees();
    }, []);

    return (
        <div>
            <h1>Add Employee</h1>

            <form onSubmit={handleSubmit}>

                <input
                    type="text"
                    name="name"
                    placeholder="Name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                />

                <input
                    type="email"
                    name="email"
                    placeholder="Email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                />

                <input
                    type="text"
                    name="phone"
                    placeholder="Phone"
                    value={formData.phone}
                    onChange={handleChange}
                    required
                />

                <input
                    type="text"
                    name="department"
                    placeholder="Department"
                    value={formData.department}
                    onChange={handleChange}
                    required
                />

                <input
                    type="text"
                    name="designation"
                    placeholder="Designation"
                    value={formData.designation}
                    onChange={handleChange}
                    required
                />

                <input
                    type="number"
                    name="salary"
                    placeholder="Salary"
                    value={formData.salary}
                    onChange={handleChange}
                    required
                />

                <select
                    name="role"
                    value={formData.role}
                    onChange={handleChange}
                >
                    <option value="Employee">Employee</option>
                    <option value="HR Manager">HR Manager</option>
                    <option value="Super Admin">Super Admin</option>
                </select>

                <select
                    name="reportingManager"
                    value={formData.reportingManager}
                    onChange={handleChange}
                >
                    <option value="">No Reporting Manager</option>

                    {employees.map((emp) => (
                        <option
                            key={emp._id}
                            value={emp._id}
                        >
                            {emp.name}
                        </option>
                    ))}
                </select>

                <button type="submit">
                    Add Employee
                </button>

            </form>
        </div>
    );
};

export default Addemployee;