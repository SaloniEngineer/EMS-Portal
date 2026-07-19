import React from 'react';
import { Outlet } from 'react-router-dom';
import Sidebar from './Sidebar.jsx';
import Navbar from './Navbar.jsx';

function Layout() {
  return (
    
    <div 
      style={{
        display: 'grid',
        gridTemplateColumns: '250px 1fr',
        width: '100vw',
        height: '100vh',
        minHeight: '100vh',
        overflow: 'hidden',
        margin: 0,
        padding: 0
      }}
      className="bg-slate-100 text-left"
    >
      {/* LEFT COLUMN: Sidebar setup */}
      <div className="bg-slate-900" style={{ height: '100%', overflowY: 'auto' }}>
        <Sidebar />
      </div>

      {/* RIGHT COLUMN: Navbar + Pages core view */}
      <div style={{ display: 'flex', flexDirection: 'column', height: '100vh', minHeight: '100vh' }}>
        <Navbar />
        
    
        <main style={{ flex: '1 1 auto', padding: '24px', overflowY: 'auto', display: 'block' }} className="bg-slate-100">
          <Outlet />
        </main>
      </div>
    </div>
  );
}

export default Layout;