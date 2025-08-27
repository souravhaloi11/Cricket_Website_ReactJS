// // src/pages/Home.jsx
import React from "react";
import { Flame, Trophy, Users } from "lucide-react";

const features = [
  {
    icon: <Flame size={40} />,
    title: "Live Local Matches",
    description: "Get real-time updates of local cricket tournaments and leagues happening near you.",
  },
  {
    icon: <Trophy size={40} />,
    title: "Create Tournaments",
    description: "Easily organize and manage local tournaments. Invite teams and track match progress.",
  },
  {
    icon: <Users size={40} />,
    title: "Player Community",
    description: "Connect with local players. Join teams, upload your skills, and build your profile.",
  },
];

const Home = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-[#0f2027] via-[#203a43] to-[#2c5364] text-white p-6">
      <div className="text-center py-16">
        <h1 className="text-5xl font-extrabold tracking-tight mb-4">🏏 Welcome to LocalCricket Arena</h1>
        <p className="text-xl text-gray-300 max-w-2xl mx-auto">
          Explore local matches, connect with players, and showcase your cricket skills in real-time.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8 px-4 md:px-16 pb-20">
        {features.map((item, idx) => (
          <div
            key={idx}
            className="bg-white/10 backdrop-blur-lg rounded-2xl p-6 shadow-2xl transform hover:-translate-y-2 hover:scale-105 transition-all duration-300 border border-white/20"
          >
            <div className="flex items-center justify-center mb-4 text-yellow-400">
              {item.icon}
            </div>
            <h3 className="text-xl font-semibold text-white mb-2 text-center">{item.title}</h3>
            <p className="text-gray-300 text-center">{item.description}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Home;
