import { useContext, useEffect, useState } from 'react';
import { MyContext } from '../MyContext';
import axios from 'axios';

const Employees = () => {
  const { employees, setEmployees, loading, setLoading, user } = useContext(MyContext);

  const [search, setSearch] = useState('');
  const [departmentFilter, setDepartmentFilter] = useState('');
  const [roleFilter, setRoleFilter] = useState('');
  const [statusFilter, setStatusFilter] = useState('');
  const [sortBy, setSortBy] = useState('');

  const getEmployees = async () => {
    setLoading(true);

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
      console.error('Failed to fetch:', err);

    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    try {

      const token = localStorage.getItem('token');

      await axios.delete(
        `http://localhost:8080/api/employees/${id}`,
        {
          headers: {
            Authorization: `Bearer ${token}`
          }
        }
      );

      getEmployees();

    } catch (err) {
      console.error('Delete failed:', err);
    }
  };

  useEffect(() => {
    getEmployees();
  }, []);

  const departments = [...new Set(employees.map(emp => emp.department))];

  let filteredEmployees = employees.filter((emp) => {

    const matchesSearch =
      emp.name.toLowerCase().includes(search.toLowerCase()) ||
      emp.email.toLowerCase().includes(search.toLowerCase());

    const matchesDepartment =
      departmentFilter
        ? emp.department === departmentFilter
        : true;

    const matchesRole =
      roleFilter
        ? emp.role === roleFilter
        : true;

    const matchesStatus =
      statusFilter
        ? emp.status === statusFilter
        : true;

    return (
      matchesSearch &&
      matchesDepartment &&
      matchesRole &&
      matchesStatus
    );

  });

  if (sortBy === 'name') {

    filteredEmployees = [...filteredEmployees].sort((a, b) =>
      a.name.localeCompare(b.name)
    );

  } else if (sortBy === 'joiningDate') {

    filteredEmployees = [...filteredEmployees].sort(
      (a, b) => new Date(a.joiningDate) - new Date(b.joiningDate)
    );

  }

  if (loading) return <div>Loading...</div>;

  return (
    <div>

      <h1>Employees</h1>

      <div
        style={{
          display: 'flex',
          gap: '10px',
          marginBottom: '20px'
        }}
      >

        <input
          type="text"
          placeholder="Search by name or email"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        <select
          value={departmentFilter}
          onChange={(e) => setDepartmentFilter(e.target.value)}
        >
          <option value="">All Departments</option>

          {departments.map((dept) => (
            <option
              key={dept}
              value={dept}
            >
              {dept}
            </option>
          ))}

        </select>

        <select
          value={roleFilter}
          onChange={(e) => setRoleFilter(e.target.value)}
        >
          <option value="">All Roles</option>
          <option value="Super Admin">Super Admin</option>
          <option value="HR Manager">HR Manager</option>
          <option value="Employee">Employee</option>
        </select>

        <select
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
        >
          <option value="">All Status</option>
          <option value="Active">Active</option>
          <option value="Inactive">Inactive</option>
        </select>

        <select
          value={sortBy}
          onChange={(e) => setSortBy(e.target.value)}
        >
          <option value="">Sort By</option>
          <option value="name">Name</option>
          <option value="joiningDate">Joining Date</option>
        </select>

      </div>

      <table
        style={{
          width: '100%',
          borderCollapse: 'collapse'
        }}
      >

        <thead>

          <tr>

            <th style={{ textAlign: 'left', padding: '10px', borderBottom: '2px solid #ccc' }}>Name</th>

            <th style={{ textAlign: 'left', padding: '10px', borderBottom: '2px solid #ccc' }}>Department</th>

            <th style={{ textAlign: 'left', padding: '10px', borderBottom: '2px solid #ccc' }}>Designation</th>

            <th style={{ textAlign: 'left', padding: '10px', borderBottom: '2px solid #ccc' }}>Role</th>

            <th style={{ textAlign: 'left', padding: '10px', borderBottom: '2px solid #ccc' }}>Reporting Manager</th>

            <th style={{ textAlign: 'left', padding: '10px', borderBottom: '2px solid #ccc' }}>Status</th>

            {user?.role === 'Super Admin' && (
              <th style={{ textAlign: 'left', padding: '10px', borderBottom: '2px solid #ccc' }}>
                Action
              </th>
            )}

          </tr>

        </thead>

        <tbody>

          {filteredEmployees.length > 0 ? (

            filteredEmployees.map((emp) => (

              <tr key={emp._id}>

                <td style={{ padding: '10px', borderBottom: '1px solid #eee' }}>
                  {emp.name}
                </td>

                <td style={{ padding: '10px', borderBottom: '1px solid #eee' }}>
                  {emp.department}
                </td>

                <td style={{ padding: '10px', borderBottom: '1px solid #eee' }}>
                  {emp.designation}
                </td>

                <td style={{ padding: '10px', borderBottom: '1px solid #eee' }}>
                  {emp.role}
                </td>

                <td style={{ padding: '10px', borderBottom: '1px solid #eee' }}>
                  {emp.reportingManager?.name || '-'}
                </td>

                <td style={{ padding: '10px', borderBottom: '1px solid #eee' }}>
                  {emp.status}
                </td>

                {user?.role === 'Super Admin' && (

                  <td style={{ padding: '10px', borderBottom: '1px solid #eee' }}>
                    <button onClick={() => handleDelete(emp._id)}>
                      Delete
                    </button>
                  </td>

                )}

              </tr>

            ))

          ) : (

            <tr>
              <td colSpan="7">
                No employees found.
              </td>
            </tr>

          )}

        </tbody>

      </table>

    </div>
  );
};

export default Employees;