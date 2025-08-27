// // // import React from 'react';

// // // const LiveScores = () => {
// // //   return (
// // //     <div className="min-h-screen bg-gradient-to-br from-blue-100 to-white p-6">
// // //       <h2 className="text-2xl font-bold text-blue-800 mb-4">Live Scores</h2>
// // //       <div className="bg-white shadow-md rounded-xl p-4">
// // //         <h3 className="text-lg font-semibold">Team A vs Team B</h3>
// // //         <p className="text-gray-700">Score: 120/3 in 15 overs</p>
// // //         <p className="text-gray-600">Last Wicket: Bowled by Player X</p>
// // //       </div>
// // //     </div>
// // //   );
// // // };

// // // export default LiveScores;
// // import React from 'react';

// // const LiveScores = () => {
// //   return (
// //     <div className="min-h-screen bg-gradient-to-br from-sky-200 via-white to-sky-100 p-6 flex flex-col items-center">
// //       <h2 className="text-3xl font-extrabold text-blue-900 mb-8 drop-shadow-md">🏏 Live Cricket Scores</h2>

// //       <div className="w-full max-w-4xl bg-white/70 backdrop-blur-md shadow-2xl rounded-2xl p-6 transition-all hover:scale-[1.01] hover:shadow-blue-300">
// //         <div className="flex flex-col sm:flex-row justify-between items-center gap-6">
// //           {/* Team A */}
// //           <div className="flex flex-col items-center">
// //             <img
// //               src="https://cdn-icons-png.flaticon.com/512/300/300221.png"
// //               alt="Team A Logo"
// //               className="w-20 h-20 object-contain"
// //             />
// //             <h3 className="text-xl font-semibold mt-2 text-blue-800">Team A</h3>
// //           </div>

// //           {/* Score */}
// //           <div className="text-center">
// //             <h4 className="text-xl font-bold text-green-700">120 / 3</h4>
// //             <p className="text-gray-600">15.2 Overs</p>
// //             <p className="text-sm text-gray-500 mt-1 animate-pulse">Last Wicket: Player X (Bowled)</p>
// //           </div>

// //           {/* Team B */}
// //           <div className="flex flex-col items-center">
// //             <img
// //               src="https://cdn-icons-png.flaticon.com/512/300/300203.png"
// //               alt="Team B Logo"
// //               className="w-20 h-20 object-contain"
// //             />
// //             <h3 className="text-xl font-semibold mt-2 text-red-800">Team B</h3>
// //           </div>
// //         </div>

// //         {/* Additional Details */}
// //         <div className="mt-6 text-sm sm:text-base text-gray-700">
// //           <p><strong>Toss:</strong> Team A won the toss and chose to bat</p>
// //           <p><strong>Umpires:</strong> Umpire 1 & Umpire 2</p>
// //           <p><strong>Venue:</strong> Local Stadium, City Name</p>
// //         </div>
// //       </div>
// //     </div>
// //   );
// // };

// // export default LiveScores;

// import React, { useState } from 'react';

// const dummyMatches = [
//   {
//     id: 1,
//     title: 'Team A vs Team B',
//     date: '2025-07-17',
//     score: '120/3 in 15 overs',
//     lastWicket: 'Bowled by Player X',
//     players: [
//       { name: 'Virat Kohli', role: 'Batsman', team: 'Team A' },
//       { name: 'Bumrah', role: 'Bowler', team: 'Team B' },
//       { name: 'Rohit Sharma', role: 'Batsman', team: 'Team A' },
//     ],
//   },
//   {
//     id: 2,
//     title: 'Team C vs Team D',
//     date: '2025-07-16',
//     score: '142/6 in 18 overs',
//     lastWicket: 'Caught by Player Y',
//     players: [
//       { name: 'KL Rahul', role: 'Batsman', team: 'Team C' },
//       { name: 'Ashwin', role: 'Bowler', team: 'Team D' },
//       { name: 'Dhawan', role: 'Batsman', team: 'Team C' },
//     ],
//   },
// ];

// const LiveScores = () => {
//   const [selectedMatch, setSelectedMatch] = useState(null);

//   return (
//     <div className="min-h-screen bg-gradient-to-br from-blue-100 to-white p-6">
//       <h2 className="text-3xl font-bold text-blue-800 mb-6 text-center">Live Matches & History</h2>

//       <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
//         {dummyMatches.map((match) => (
//           <div
//             key={match.id}
//             className="bg-white rounded-xl shadow-lg p-4 hover:scale-105 transition-transform duration-300 cursor-pointer"
//             onClick={() => setSelectedMatch(match)}
//           >
//             <h3 className="text-xl font-semibold mb-2">{match.title}</h3>
//             <p className="text-gray-700">{match.score}</p>
//             <p className="text-sm text-gray-500">Date: {match.date}</p>
//           </div>
//         ))}
//       </div>

//       {selectedMatch && (
//         <div className="bg-white shadow-xl rounded-xl p-6">
//           <h3 className="text-2xl font-bold text-blue-700 mb-4">Match Details: {selectedMatch.title}</h3>
//           <p className="text-lg mb-2">Score: {selectedMatch.score}</p>
//           <p className="mb-4 text-gray-600">Last Wicket: {selectedMatch.lastWicket}</p>

//           <h4 className="text-lg font-semibold text-blue-600 mb-2">Players:</h4>
//           <ul className="list-disc pl-5 space-y-1">
//             {selectedMatch.players.map((player, idx) => (
//               <li key={idx} className="text-gray-800">
//                 <span className="font-medium">{player.name}</span> - {player.role} ({player.team})
//               </li>
//             ))}
//           </ul>

//           <button
//             className="mt-4 bg-red-500 text-white px-4 py-2 rounded hover:bg-red-600"
//             onClick={() => setSelectedMatch(null)}
//           >
//             Close Details
//           </button>
//         </div>
//       )}
//     </div>
//   );
// };

// export default LiveScores;

// import React, { useState } from 'react';

// const dummyMatches = [
//   {
//     id: 1,
//     title: 'Team A vs Team B',
//     date: '2025-07-17',
//     score: '120/3 in 15 overs',
//     lastWicket: 'Bowled by Player X',
//     players: [
//       { name: 'Virat Kohli', role: 'Batsman', team: 'Team A' },
//       { name: 'Bumrah', role: 'Bowler', team: 'Team B' },
//       { name: 'Rohit Sharma', role: 'Batsman', team: 'Team A' },
//     ],
//   },
//   {
//     id: 2,
//     title: 'Team C vs Team D',
//     date: '2025-07-16',
//     score: '142/6 in 18 overs',
//     lastWicket: 'Caught by Player Y',
//     players: [
//       { name: 'KL Rahul', role: 'Batsman', team: 'Team C' },
//       { name: 'Ashwin', role: 'Bowler', team: 'Team D' },
//       { name: 'Dhawan', role: 'Batsman', team: 'Team C' },
//     ],
//   },
// ];

// const LiveScores = () => {
//   const [selectedMatch, setSelectedMatch] = useState(null);

//   return (
//     <div className="min-h-screen bg-gradient-to-br from-blue-100 to-white p-6">
//       <h2 className="text-3xl font-bold text-blue-800 mb-6 text-center">Live Matches & History</h2>

//       <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
//         {dummyMatches.map((match) => (
//           <div
//             key={match.id}
//             className="bg-white rounded-xl shadow-lg p-4 hover:scale-105 transition-transform duration-300 cursor-pointer"
//             onClick={() => setSelectedMatch(match)}
//           >
//             <h3 className="text-xl font-semibold mb-2">{match.title}</h3>
//             <p className="text-gray-700">{match.score}</p>
//             <p className="text-sm text-gray-500">Date: {match.date}</p>
//           </div>
//         ))}
//       </div>

//       {selectedMatch && (
//         <div className="bg-white shadow-xl rounded-xl p-6">
//           <h3 className="text-2xl font-bold text-blue-700 mb-4">Match Details: {selectedMatch.title}</h3>
//           <p className="text-lg mb-2">Score: {selectedMatch.score}</p>
//           <p className="mb-4 text-gray-600">Last Wicket: {selectedMatch.lastWicket}</p>

//           <h4 className="text-lg font-semibold text-blue-600 mb-2">Players:</h4>
//           <ul className="list-disc pl-5 space-y-1">
//             {selectedMatch.players.map((player, idx) => (
//               <li key={idx} className="text-gray-800">
//                 <span className="font-medium">{player.name}</span> - {player.role} ({player.team})
//               </li>
//             ))}
//           </ul>

//           <button
//             className="mt-4 bg-red-500 text-white px-4 py-2 rounded hover:bg-red-600"
//             onClick={() => setSelectedMatch(null)}
//           >
//             Close Details
//           </button>
//         </div>
//       )}
//     </div>
//   );
// };

// export default LiveScores;
// import React, { useState } from 'react';

// const dummyMatches = [
//   {
//     id: 1,
//     title: 'Team A vs Team B',
//     date: '2025-07-17',
//     score: '120/3 in 15 overs',
//     lastWicket: 'Bowled by Player X',
//     venue: 'Local Stadium 1',
//     status: 'Live',
//     players: [
//       { name: 'Virat Kohli', role: 'Batsman', team: 'Team A' },
//       { name: 'Bumrah', role: 'Bowler', team: 'Team B' },
//       { name: 'Rohit Sharma', role: 'Batsman', team: 'Team A' },
//     ],
//   },
//   {
//     id: 2,
//     title: 'Team C vs Team D',
//     date: '2025-07-16',
//     score: '142/6 in 18 overs',
//     lastWicket: 'Caught by Player Y',
//     venue: 'Local Ground 2',
//     status: 'Completed',
//     players: [
//       { name: 'KL Rahul', role: 'Batsman', team: 'Team C' },
//       { name: 'Ashwin', role: 'Bowler', team: 'Team D' },
//       { name: 'Dhawan', role: 'Batsman', team: 'Team C' },
//     ],
//   },
// ];

// const LiveScores = () => {
//   const [selectedMatch, setSelectedMatch] = useState(null);

//   const getRoleBadge = (role) => {
//     if (role === 'Batsman') return 'bg-green-100 text-green-800';
//     if (role === 'Bowler') return 'bg-blue-100 text-blue-800';
//     return 'bg-gray-100 text-gray-800';
//   };

//   const getTeamWisePlayers = (players) => {
//     const teamMap = {};
//     players.forEach((p) => {
//       if (!teamMap[p.team]) teamMap[p.team] = [];
//       teamMap[p.team].push(p);
//     });
//     return teamMap;
//   };

//   return (
//     <div
//       className="min-h-screen bg-cover bg-center p-6"
//       style={{
//         backgroundImage:
//           "linear-gradient(to right, rgba(0,0,50,0.6), rgba(0,100,200,0.4)), url('https://images.unsplash.com/photo-1607082349560-f6d2b1c7e6e9')",
//       }}
//     >
//       <h2 className="text-4xl font-bold text-white mb-8 text-center drop-shadow">🏏 Live & Past Matches</h2>

//       <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
//         {dummyMatches.map((match) => (
//           <div
//             key={match.id}
//             className="bg-white rounded-xl shadow-lg p-4 hover:scale-105 transition-transform duration-300 cursor-pointer"
//             onClick={() => setSelectedMatch(match)}
//           >
//             <h3 className="text-xl font-semibold text-blue-800">{match.title}</h3>
//             <p className="text-gray-700 font-medium">{match.score}</p>
//             <p className="text-sm text-gray-500">Date: {match.date}</p>
//             <p className="text-sm text-gray-500">Venue: {match.venue}</p>
//             <span
//               className={`inline-block mt-2 px-2 py-1 text-sm font-semibold rounded-full ${
//                 match.status === 'Live' ? 'bg-red-100 text-red-600' : 'bg-green-100 text-green-700'
//               }`}
//             >
//               {match.status}
//             </span>
//           </div>
//         ))}
//       </div>

//       {selectedMatch && (
//         <div className="bg-white shadow-2xl rounded-xl p-6 mt-4">
//           <h3 className="text-2xl font-bold text-blue-700 mb-4">
//             Match Details: {selectedMatch.title}
//           </h3>
//           <p className="text-lg text-gray-800">📅 Date: {selectedMatch.date}</p>
//           <p className="text-lg text-gray-800">📍 Venue: {selectedMatch.venue}</p>
//           <p className="text-lg mb-2">🏏 Score: {selectedMatch.score}</p>
//           <p className="mb-4 text-gray-600">💥 Last Wicket: {selectedMatch.lastWicket}</p>

//           <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
//             {Object.entries(getTeamWisePlayers(selectedMatch.players)).map(
//               ([teamName, teamPlayers], i) => (
//                 <div key={i}>
//                   <h4 className="text-lg font-semibold text-blue-600 mb-2">{teamName} Players:</h4>
//                   <ul className="space-y-1">
//                     {teamPlayers.map((player, idx) => (
//                       <li
//                         key={idx}
//                         className={`flex items-center gap-2 p-2 bg-gray-100 rounded-md shadow-sm`}
//                       >
//                         <span className="font-medium text-gray-800">{player.name}</span>
//                         <span
//                           className={`text-xs font-medium px-2 py-1 rounded-full ${getRoleBadge(
//                             player.role
//                           )}`}
//                         >
//                           {player.role}
//                         </span>
//                       </li>
//                     ))}
//                   </ul>
//                 </div>
//               )
//             )}
//           </div>

//           <div className="mt-6 text-right">
//             <button
//               className="bg-red-500 text-white px-6 py-2 rounded hover:bg-red-600 transition"
//               onClick={() => setSelectedMatch(null)}
//             >
//               Close Details
//             </button>
//           </div>
//         </div>
//       )}
//     </div>
//   );
// };

// export default LiveScores;
import React from "react";

const matchData = {
  International: [
    {
      id: 1,
      title: "India vs Australia",
      date: "20 July 2025",
      players: ["Virat", "Rohit", "Maxwell", "Smith"],
      location: "Wankhede Stadium"
    },
    {
      id: 2,
      title: "England vs South Africa",
      date: "22 July 2025",
      players: ["Root", "Buttler", "Rabada", "de Kock"],
      location: "Lord's Stadium"
    }
  ],
  National: [
    {
      id: 3,
      title: "India A vs India B",
      date: "18 July 2025",
      players: ["Player A1", "Player A2"],
      location: "Chinnaswamy Stadium"
    }
  ],
  Ranji: [
    {
      id: 4,
      title: "Mumbai vs Karnataka",
      date: "16 July 2025",
      players: ["Player R1", "Player R2"],
      location: "Eden Gardens"
    }
  ],
  State: [
    {
      id: 5,
      title: "Assam vs Bengal",
      date: "19 July 2025",
      players: ["Player S1", "Player S2"],
      location: "Barsapara Stadium"
    }
  ],
  Local: [
    {
      id: 6,
      title: "Rangiya Stars vs Nalbari Warriors",
      date: "17 July 2025",
      players: ["Sourav", "Rohit", "Raju", "Amit"],
      location: "District Field, Rangiya"
    }
  ]
};

const MatchSections = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-100 via-blue-200 to-white py-8 px-6">
      <h1 className="text-4xl font-bold text-center text-blue-800 mb-8">
        Cricket Matches Overview
      </h1>

      {Object.entries(matchData).map(([type, matches]) => (
        <div key={type} className="mb-12">
          <h2 className="text-2xl font-bold text-gray-700 mb-4">{type} Matches</h2>
          <div className="flex gap-6 overflow-x-auto pb-4 scroll-smooth">
            {matches.map((match) => (
              <div
                key={match.id}
                className="min-w-[300px] bg-white shadow-xl rounded-2xl p-5 transform hover:scale-105 transition-all duration-300 hover:rotate-1 hover:shadow-2xl"
              >
                <h3 className="text-xl font-semibold text-blue-700 mb-2">
                  {match.title}
                </h3>
                <p className="text-gray-600 mb-1">
                  <strong>Date:</strong> {match.date}
                </p>
                <p className="text-gray-600 mb-1">
                  <strong>Location:</strong> {match.location}
                </p>
                <p className="text-gray-600">
                  <strong>Players:</strong> {match.players.join(", ")}
                </p>
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
};

export default MatchSections;

