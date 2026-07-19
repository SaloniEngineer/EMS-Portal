import { MyContext } from "./MyContext.jsx";
import { useState } from "react";
import { BrowserRouter, Routes, Route, Navigate, Outlet } from "react-router-dom";
import Addemployee from "./pages/Addemployee.jsx";


import Sidebar from "./components/Sidebar.jsx";
import Navbar from "./components/Navbar.jsx";


import Login from "./pages/Login.jsx";
import Dashboard from "./pages/Dashboard.jsx";
import Employees from "./pages/Employees.jsx";

function ProtectedRoute({ user, children }) {
    return user ? children : <Navigate to="/login" replace />;
}


function StrictAppLayout() {
    return (
        <div style={{
            display: 'block',
            width: '100vw',
            minHeight: '100vh',
            position: 'relative',
            backgroundColor: '#f8fafc',
            margin: 0,
            padding: 0
        }}>
            
            <div style={{
                position: 'fixed',
                top: 0,
                left: 0,
                bottom: 0,
                width: '240px',
                zIndex: 50,
                backgroundColor: '#0f172a'
            }}>
                <Sidebar />
            </div>

            
            <div style={{
                marginLeft: '240px',
                display: 'block',
                minHeight: '100vh',
                position: 'relative'
            }}>
                
                <div style={{
                    display: 'block',
                    width: '100%',
                    position: 'sticky',
                    top: 0,
                    zIndex: 40,
                    backgroundColor: '#ffffff'
                }}>
                    <Navbar />
                </div>
                
                
                <main style={{
                    display: 'block',
                    padding: '24px',
                    width: '100%',
                    boxSizing: 'border-box'
                }}>
                    <Outlet />
                </main>
            </div>
        </div>
    );
}

function App() {
    const [user, setUser] = useState(() => {
        const saved = localStorage.getItem("user");
        return saved ? JSON.parse(saved) : null;
    });
    
    const [employees, setEmployees] = useState([]);
    const [loading, setLoading] = useState(false);


    
    const providerValue = {
        user, setUser,
        employees, setEmployees,
        loading, setLoading
    };

    return (
        <MyContext.Provider value={providerValue}>
            <BrowserRouter>
                <Routes>
                    <Route path="/login" element={<Login />} />
                    
                    <Route path="/" element={
                        <ProtectedRoute user={user}>
                            <StrictAppLayout />
                        </ProtectedRoute>
                    }>
                        <Route path="dashboard" element={<Dashboard />} />
                        <Route path="employees" element={<Employees />} />
                        <Route path="addemployee" element={<Addemployee />} />
                        <Route index element={<Navigate to="/dashboard" replace />} />
                    </Route>

                    <Route path="*" element={<Navigate to={user ? "/dashboard" : "/login"} replace />} />
                </Routes>
            </BrowserRouter>
        </MyContext.Provider>
    );
}

export default App;