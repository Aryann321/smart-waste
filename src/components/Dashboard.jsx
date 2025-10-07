import React, { useEffect, useState, useRef } from 'react';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';

// Fix for default markers in Leaflet with React
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon-2x.png',
  iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png',
  shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png',
});

const binLocations = [
  { name: 'Shivalik College Bin', coords: [30.2845, 78.0776] },
  { name: 'Clock Tower Bin', coords: [30.3256, 78.041] },
  { name: 'ISBT Bin', coords: [30.282, 78.029] },
  { name: 'Pacific Mall Bin', coords: [30.3226, 78.0208] },
  { name: 'Rajpur Road Bin', coords: [30.3684, 78.08] },
];

const citizens = ['Rajesh Kumar', 'Priya Sharma', 'Amit Verma', 'Neha Joshi', 'Karan Singh'];

const Dashboard = () => {
  const [deposits, setDeposits] = useState(8);
  const [activityLog, setActivityLog] = useState([]);
  const [rewards, setRewards] = useState([
    { citizen: 'Rajesh Kumar', bin: 'Shivalik College Bin', points: 10, time: '2 mins ago' },
    { citizen: 'Priya Sharma', bin: 'Clock Tower Bin', points: 8, time: '5 mins ago' },
    { citizen: 'Amit Verma', bin: 'ISBT Bin', points: 6, time: '10 mins ago' },
  ]);

  const mapRef = useRef(null);
  const mapInstanceRef = useRef(null);

  useEffect(() => {
    if (mapInstanceRef.current) return;

    // Initialize map
    mapInstanceRef.current = L.map('map').setView([30.3165, 78.0322], 12);

    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      attribution: '© OpenStreetMap contributors',
    }).addTo(mapInstanceRef.current);

    // Add markers for each bin
    binLocations.forEach((bin) => {
      L.marker(bin.coords)
        .addTo(mapInstanceRef.current)
        .bindPopup(bin.name);
    });

    // Cleanup function
    return () => {
      if (mapInstanceRef.current) {
        mapInstanceRef.current.remove();
        mapInstanceRef.current = null;
      }
    };
  }, []);

  const syncBins = () => {
    const now = new Date().toLocaleTimeString();
    setDeposits((prev) => prev + 1);
    setActivityLog((prev) => [`Bins synced at ${now}`, ...prev.slice(0, 9)]); // Keep only last 10 items

    const randomCitizen = citizens[Math.floor(Math.random() * citizens.length)];
    const randomBin = binLocations[Math.floor(Math.random() * binLocations.length)].name;
    const points = Math.floor(Math.random() * 10) + 5;

    const newReward = { 
      citizen: randomCitizen, 
      bin: randomBin, 
      points, 
      time: 'Just now' 
    };
    setRewards((prev) => [newReward, ...prev.slice(0, 4)]); // Keep only last 5 items
  };

  return (
    <main className="main">
      <header className="header">
        <h1>Smart Waste Dashboard</h1>
        <button onClick={syncBins} className="sync-button">
          Sync All Bins
        </button>
      </header>

      <section className="stats">
        <div className="card total"><h3>Total Smart Bins</h3><p>5</p></div>
        <div className="card active"><h3>Active Bins</h3><p>5</p></div>
        <div className="card service"><h3>Bins Need Service</h3><p>0</p></div>
        <div className="card citizens"><h3>Registered Citizens</h3><p>12</p></div>
        <div className="card deposits"><h3>Today's Deposits</h3><p>{deposits}</p></div>
        <div className="card alerts"><h3>Active Alerts</h3><p>1</p></div>
      </section>

      <section className="activity">
        <h3>Recent Activity</h3>
        {activityLog.length > 0 ? (
          <ul>
            {activityLog.map((log, idx) => (
              <li key={idx}>{log}</li>
            ))}
          </ul>
        ) : (
          <p>No recent activity yet. Click "Sync All Bins" to get started.</p>
        )}
      </section>

      <section className="rewards">
        <h3>Recent Citizen Rewards</h3>
        {rewards.length > 0 ? (
          <table>
            <thead>
              <tr>
                <th>Citizen</th>
                <th>Bin Location</th>
                <th>Points Earned</th>
                <th>Time</th>
              </tr>
            </thead>
            <tbody>
              {rewards.map((reward, idx) => (
                <tr key={idx}>
                  <td>
                    <img
                      src={`https://ui-avatars.com/api/?name=${encodeURIComponent(reward.citizen)}&background=random`}
                      alt={reward.citizen}
                      width="24"
                      height="24"
                      loading="lazy"
                      style={{ borderRadius: '50%', marginRight: 8, verticalAlign: 'middle' }}
                    />
                    {reward.citizen}
                  </td>
                  <td>{reward.bin}</td>
                  <td>{reward.points}</td>
                  <td>{reward.time}</td>
                </tr>
              ))}
            </tbody>
          </table>
        ) : (
          <p>No rewards yet.</p>
        )}
      </section>

      <section className="map-container">
        <h3>Bin Locations</h3>
        <div id="map" className="map" ref={mapRef} />
      </section>
    </main>
  );
};

export default Dashboard;