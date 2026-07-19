import React from 'react';

function NotFound() {
  return (
    <div style={{ 
      textAlign: 'center', 
      padding: '50px 20px', 
      fontFamily: 'sans-serif' 
    }}>
      <h1 style={{ fontSize: '72px', color: '#ff4d4d', margin: '0' }}>404</h1>
      <h2>Page Not Found</h2>
      <p style={{ color: '#666' }}>
        
      </p>
      <a href="/" style={{ 
        display: 'inline-block', 
        marginTop: '20px', 
        padding: '10px 20px', 
        backgroundColor: '#007bff', 
        color: '#fff', 
        textDecoration: 'none', 
        borderRadius: '5px' 
      }}>
        Go Back Home
      </a>
    </div>
  );
}

export default NotFound;