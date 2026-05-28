import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { BarChart, Bar, XAxis, YAxis, Tooltip, LineChart, Line, ResponsiveContainer } from 'recharts';

function Dashboard() {
  const [analytics, setAnalytics] = useState(null);

  useEffect(() => {
    axios.get('http://localhost:5000/api/records/analytics')
      .then(res => setAnalytics(res.data))
      .catch(err => console.error(err));
  }, []);

  if (!analytics) return <div style={{ padding: '2rem' }}>Loading...</div>;

  return (
    <div style={{ padding: '2rem' }}>
      <h1>Healthcare Analytics Dashboard</h1>

      <div style={{ display: 'flex', gap: '1rem', marginBottom: '2rem' }}>
        <div style={{ background: '#1e40af', color: 'white', padding: '1.5rem', borderRadius: '8px', flex: 1 }}>
          <h3>Total Records</h3>
          <p style={{ fontSize: '2rem', fontWeight: 'bold' }}>{analytics.totalRecords}</p>
        </div>
        <div style={{ background: '#059669', color: 'white', padding: '1.5rem', borderRadius: '8px', flex: 1 }}>
          <h3>Countries</h3>
          <p style={{ fontSize: '2rem', fontWeight: 'bold' }}>{analytics.byCountry.length}</p>
        </div>
        <div style={{ background: '#7c3aed', color: 'white', padding: '1.5rem', borderRadius: '8px', flex: 1 }}>
          <h3>Diseases</h3>
          <p style={{ fontSize: '2rem', fontWeight: 'bold' }}>{analytics.byDisease.length}</p>
        </div>
      </div>

      <h2>Top 10 Countries by Cases</h2>
      <ResponsiveContainer width="100%" height={300}>
        <BarChart data={analytics.byCountry}>
          <XAxis dataKey="country" />
          <YAxis />
          <Tooltip />
          <Bar dataKey="total_cases" fill="#1e40af" />
        </BarChart>
      </ResponsiveContainer>

      <h2 style={{ marginTop: '2rem' }}>Cases by Year</h2>
      <ResponsiveContainer width="100%" height={300}>
        <LineChart data={analytics.byYear}>
          <XAxis dataKey="year" />
          <YAxis />
          <Tooltip />
          <Line type="monotone" dataKey="total_cases" stroke="#059669" />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}

export default Dashboard;
