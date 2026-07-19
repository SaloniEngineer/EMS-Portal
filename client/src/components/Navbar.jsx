import { useContext } from 'react';
import { MyContext } from '../MyContext.jsx';
import { useNavigate } from 'react-router-dom';

const Navbar = () => {
  const context = useContext(MyContext) || {};
  const { user, setUser } = context;
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    setUser(null);
    navigate('/login');
  };

  return (
    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '10px 20px' }}>
      {user ? <span>Welcome, {user.name}</span> : <span>Guest</span>}
      {user && <button onClick={handleLogout}>Logout</button>}
    </div>
  );
};

export default Navbar;