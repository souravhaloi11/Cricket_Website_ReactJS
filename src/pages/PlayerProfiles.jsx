// import React from 'react';

// const PlayerProfiles = () => {
//   const players = [
//     { name: 'Rohit Sharma', role: 'Batsman' },
//     { name: 'Jasprit Bumrah', role: 'Bowler' },
//     { name: 'Hardik Pandya', role: 'All-rounder' },
//   ];

//   return (
//     <div className="min-h-screen bg-gradient-to-br from-blue-100 to-white p-6">
//       <h2 className="text-2xl font-bold text-blue-800 mb-4">Player Profiles</h2>
//       <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
//         {players.map((player, idx) => (
//           <div key={idx} className="bg-white p-4 rounded-xl shadow-md">
//             <h3 className="text-xl font-semibold">{player.name}</h3>
//             <p className="text-gray-500">Role: {player.role}</p>
//           </div>
//         ))}
//       </div>
//     </div>
//   );
// };

// export default PlayerProfiles;

import React from 'react';

const players = [
  {
    name: 'Rohit Sharma',
    role: 'Batsman',
    experience: '15 years',
    rating: 4.8,
    image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/3/3e/Rohit_Sharma.jpg/330px-Rohit_Sharma.jpg',
  },
  {
    name: 'Jasprit Bumrah',
    role: 'Bowler',
    experience: '8 years',
    rating: 4.6,
    image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/6/6b/Jasprit_Bumrah.jpg/330px-Jasprit_Bumrah.jpg',
  },
  {
    name: 'Hardik Pandya',
    role: 'All-rounder',
    experience: '9 years',
    rating: 4.4,
    image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/e/e4/Hardik_Pandya.jpg/330px-Hardik_Pandya.jpg',
  },
];

const renderStars = (rating) => {
  const fullStars = Math.floor(rating);
  const halfStar = rating % 1 >= 0.5;
  const emptyStars = 5 - fullStars - (halfStar ? 1 : 0);

  return (
    <>
      {'★'.repeat(fullStars)}
      {halfStar && '☆'}
      {'☆'.repeat(emptyStars)}
    </>
  );
};

const PlayerProfiles = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-sky-100 to-blue-200 p-6">
      <h2 className="text-3xl font-bold text-blue-800 mb-8 text-center drop-shadow-md">🌟 Player Profiles</h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
        {players.map((player, idx) => (
          <div
            key={idx}
            className="bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-shadow duration-300 p-6 text-center"
          >
            <img
              src={player.image}
              alt={player.name}
              className="w-32 h-32 mx-auto rounded-full object-cover border-4 border-blue-300 mb-4"
            />
            <h3 className="text-xl font-semibold text-blue-700">{player.name}</h3>
            <p className="text-gray-600">Role: <span className="font-medium">{player.role}</span></p>
            <p className="text-gray-600">Experience: <span className="font-medium">{player.experience}</span></p>
            <div className="text-yellow-500 mt-2 text-lg">
              Rating: {renderStars(player.rating)} ({player.rating})
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default PlayerProfiles;
