import React from 'react';

function Profiles() {
  const dummyProfiles = [
    { id: 1, name: 'Rahul Sharma', role: 'Software Engineer' },
    { id: 2, name: 'Amit Verma', role: 'Product Manager' },
    { id: 3, name: 'Priya Singh', role: 'UI/UX Designer' }
  ];

  return (
    <div style={{ padding: '20px', fontFamily: 'sans-serif' }}>
      <h2>User Profiles</h2>
      <div style={{ display: 'flex', flexDirection: 'column', gap: '15px', marginTop: '20px' }}>
        {dummyProfiles.map(profile => (
          <div key={profile.id} style={{ padding: '15px', border: '1px solid #ccc', borderRadius: '5px' }}>
            <h3 style={{ margin: '0 0 5px 0' }}>{profile.name}</h3>
            <p style={{ margin: 0, color: '#666' }}>{profile.role}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Profiles;