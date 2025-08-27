import React from 'react';

const LocalMatches = () => {
  const matches = [
    { title: 'Sunday Cricket League', location: 'Field A', time: '10:00 AM' },
    { title: 'Night T20 Match', location: 'Stadium X', time: '7:00 PM' },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-100 to-white p-6">
      <h2 className="text-2xl font-bold text-blue-800 mb-4">Upcoming Local Matches</h2>
      <ul className="space-y-4">
        {matches.map((match, idx) => (
          <li key={idx} className="bg-white p-4 rounded-lg shadow">
            <h3 className="text-xl font-semibold">{match.title}</h3>
            <p className="text-gray-600">Location: {match.location}</p>
            <p className="text-gray-600">Time: {match.time}</p>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default LocalMatches;
