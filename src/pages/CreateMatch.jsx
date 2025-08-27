// // // src/pages/CreateMatch.jsx
// import React from 'react';

// const CreateMatch = () => {
//   return (
//     <div className="min-h-screen bg-gradient-to-br from-green-100 via-blue-100 to-indigo-200 flex items-center justify-center p-4">
//       <div className="bg-white/80 backdrop-blur-md shadow-2xl rounded-3xl p-8 w-full max-w-2xl transition-all duration-500 hover:shadow-blue-300 border border-blue-200">
//         <h2 className="text-3xl font-extrabold text-center text-blue-800 mb-6 tracking-wide">🏏 Create a Local Cricket Match</h2>
//         <form className="space-y-6">
//           <div>
//             <label className="block text-sm font-medium text-blue-900 mb-1">Match Title</label>
//             <input 
//               type="text"
//               placeholder="Enter Match Title"
//               className="w-full p-3 rounded-xl border border-blue-300 focus:outline-none focus:ring-2 focus:ring-blue-500 transition"
//             />
//           </div>

//           <div>
//             <label className="block text-sm font-medium text-blue-900 mb-1">Location</label>
//             <input 
//               type="text"
//               placeholder="Enter Match Location"
//               className="w-full p-3 rounded-xl border border-blue-300 focus:outline-none focus:ring-2 focus:ring-blue-500 transition"
//             />
//           </div>

//           <div>
//             <label className="block text-sm font-medium text-blue-900 mb-1">Date</label>
//             <input 
//               type="date"
//               className="w-full p-3 rounded-xl border border-blue-300 focus:outline-none focus:ring-2 focus:ring-blue-500 transition"
//             />
//           </div>

//           <div className="text-center">
//             <button 
//               type="submit"
//               className="bg-gradient-to-r from-blue-600 to-indigo-600 text-white font-semibold py-3 px-8 rounded-full shadow-md hover:scale-105 hover:shadow-xl transition-all duration-300"
//             >
//               🚀 Create Match
//             </button>
//           </div>
//         </form>
//       </div>
//     </div>
//   );
// };

// export default CreateMatch;
import React, { useState } from 'react';

const CreateMatch = () => {
  const [matchData, setMatchData] = useState({
    title: '',
    location: '',
    date: '',
  });

  const handleChange = (e) => {
    setMatchData({
      ...matchData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert(`🎉 Match "${matchData.title}" created at ${matchData.location} on ${matchData.date}`);
    // Add API call or form processing logic here
    setMatchData({ title: '', location: '', date: '' });
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-cyan-100 via-blue-100 to-indigo-200 flex items-center justify-center p-6">
      <div className="bg-white/80 backdrop-blur-md shadow-xl border border-blue-200 rounded-3xl p-10 w-full max-w-2xl transition-all hover:shadow-blue-400">
        <h2 className="text-3xl font-extrabold text-center text-blue-800 mb-8 tracking-wider">
          🏏 Create a Local Cricket Match
        </h2>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label className="block text-sm font-semibold text-blue-900 mb-1">Match Title</label>
            <input
              type="text"
              name="title"
              value={matchData.title}
              onChange={handleChange}
              placeholder="Eg: KVS Rangiya vs Railway Eleven"
              className="w-full p-3 rounded-xl border border-blue-300 focus:outline-none focus:ring-2 focus:ring-blue-500"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-semibold text-blue-900 mb-1">Location</label>
            <input
              type="text"
              name="location"
              value={matchData.location}
              onChange={handleChange}
              placeholder="Eg: Railway Field, Rangiya"
              className="w-full p-3 rounded-xl border border-blue-300 focus:outline-none focus:ring-2 focus:ring-blue-500"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-semibold text-blue-900 mb-1">Date</label>
            <input
              type="date"
              name="date"
              value={matchData.date}
              onChange={handleChange}
              className="w-full p-3 rounded-xl border border-blue-300 focus:outline-none focus:ring-2 focus:ring-blue-500"
              required
            />
          </div>

          <div className="text-center">
            <button
              type="submit"
              className="bg-gradient-to-r from-blue-600 to-indigo-600 text-white py-3 px-10 rounded-full shadow-md hover:scale-105 hover:shadow-xl transition-all duration-300 font-semibold"
            >
              🚀 Create Match
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default CreateMatch;
