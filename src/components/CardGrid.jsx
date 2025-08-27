// src/components/CardGrid.jsx
import React from 'react';

const CardGrid = ({ data }) => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 p-4">
      {data.map((item, index) => (
        <div key={index} className="bg-white rounded-xl shadow-md p-6 hover:shadow-xl transition">
          <h3 className="text-lg font-semibold">{item.title}</h3>
          <p className="text-sm text-gray-600">{item.description}</p>
        </div>
      ))}
    </div>
  );
};

export default CardGrid;
