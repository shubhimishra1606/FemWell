import { useState, useEffect } from 'react';
import api from '../api';

function History({ token }) {
  const [records, setRecords] = useState([]);
  const [message, setMessage] = useState('Loading...');

  useEffect(() => {
    api.get('/history', { headers: { Authorization: `Bearer ${token}` } })
      .then((response) => {
        setRecords(response.data);
        setMessage(response.data.length ? '' : 'No predictions yet');
      })
      .catch(() => setMessage('Could not load history. Please login again.'));
  }, [token]);

  return (
    <div className="bg-white rounded-2xl shadow-xl shadow-pink-100 p-6 sm:p-8">
      <h2 className="text-xl font-bold text-gray-800 mb-4">My History</h2>
      {message && <p className="text-gray-400 text-sm">{message}</p>}
      {records.map((r) => (
        <div key={r.id} className="flex justify-between items-center bg-pink-50 rounded-lg px-4 py-3 mb-2">
          <div>
            <p className={`text-sm font-semibold ${r.result.includes('Unlikely') ? 'text-green-600' : 'text-red-600'}`}>
              {r.result}
            </p>
            <p className="text-xs text-gray-400">{r.condition}</p>
          </div>
          <p className="text-xs text-gray-500">{new Date(r.created_at).toLocaleString()}</p>
        </div>
      ))}
    </div>
  );
}

export default History;