
'use client';
import { useState } from 'react';

export default function Home() {
  const [data, setData] = useState(null);
  const [date, setDate] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const fetchAPOD = async () => {
    try {
      setLoading(true);
      setError('');
      const res = await fetch(`http://localhost:5000/apod?date=${date}`);
      const json = await res.json();
      if (json.error) setError(json.error);
      setData(json);
    } catch (e) {
      setError("Unable to fetch data!");
    }
    setLoading(false);
  };

  return (
    <main className="p-6 flex flex-col items-center">
      <h1 className="text-3xl font-bold mb-4">NASA APOD Viewer 🚀</h1>
      <input type="date" value={date}
        onChange={(e)=>setDate(e.target.value)}
        className="border p-2 rounded mb-2" />
      <button onClick={fetchAPOD}
        className="bg-blue-600 text-white p-2 rounded">
        Fetch APOD
      </button>

      {loading && <p className="mt-4 text-yellow-600">Loading...</p>}
      {error && <p className="mt-4 text-red-600">{error}</p>}

      {data && (
        <div className="mt-6 text-center max-w-xl">
          <h2 className="text-2xl font-semibold mb-2">{data.title}</h2>
          {data.media_type === 'image' ? (
            <img src={data.url} className="rounded shadow" />
          ) : (
            <iframe src={data.url} className="w-full h-64 rounded"></iframe>
          )}
          <p className="mt-4">{data.explanation}</p>
        </div>
      )}
    </main>
  );
}
