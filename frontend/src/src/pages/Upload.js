import React, { useState } from 'react';
import axios from 'axios';

function Upload() {
  const [file, setFile] = useState(null);
  const [message, setMessage] = useState('');
  const [loading, setLoading] = useState(false);

  const handleUpload = async () => {
    if (!file) return setMessage('Please select a CSV file');
    const formData = new FormData();
    formData.append('file', file);
    setLoading(true);
    try {
      const res = await axios.post('http://localhost:5000/api/records/upload', formData);
      setMessage(res.data.message);
    } catch (err) {
      setMessage('Upload failed: ' + err.message);
    }
    setLoading(false);
  };

  return (
    <div style={{ padding: '2rem' }}>
      <h1>Upload Healthcare CSV</h1>
      <p style={{ color: '#666' }}>CSV must have columns: country, disease, cases, deaths, year</p>

      <div style={{ margin: '2rem 0', padding: '2rem', border: '2px dashed #1e40af', borderRadius: '8px', textAlign: 'center' }}>
        <input type="file" accept=".csv" onChange={e => setFile(e.target.files[0])} />
        <br /><br />
        <button
          onClick={handleUpload}
          disabled={loading}
          style={{ background: '#1e40af', color: 'white', padding: '0.75rem 2rem', border: 'none', borderRadius: '6px', cursor: 'pointer', fontSize: '1rem' }}
        >
          {loading ? 'Uploading...' : 'Upload CSV'}
        </button>
      </div>

      {message && (
        <div style={{ padding: '1rem', background: '#f0fdf4', border: '1px solid #059669', borderRadius: '6px', color: '#059669' }}>
          {message}
        </div>
      )}
    </div>
  );
}

export default Upload;