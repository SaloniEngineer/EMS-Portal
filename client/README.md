# Employee Management System (EMS)

A full-stack MERN application for managing employees, featuring Role-Based Access Control (RBAC) and organizational hierarchy management.

## Tech Stack
- **Frontend:** React.js, Vite, Tailwind CSS
- **Backend:** Node.js, Express.js
- **Database:** MongoDB
- **Authentication:** JWT, bcrypt

## API Documentation
| Method | Endpoint | Description |
| :--- | :--- | :--- |
| POST | `/api/auth/login` | User login |
| GET | `/api/employees` | List all employees |
| POST | `/api/employees` | Add new employee |
| PUT | `/api/employees/:id` | Update employee |
| DELETE | `/api/employees/:id` | Delete employee |
| GET | `/api/organization/tree` | View reporting hierarchy |

## How to Run
1. **Backend:** Run `npm install` and `npm start` in the root folder.
2. **Frontend:** Navigate to `client/` folder, run `npm install` and `npm run dev`.