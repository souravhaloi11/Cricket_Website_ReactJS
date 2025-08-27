// import React from 'react';

// const FieldBooking = () => {
//   return (
//     <div className="min-h-screen bg-gradient-to-br from-blue-100 to-white p-6">
//       <h2 className="text-2xl font-bold text-blue-800 mb-4">Book a Cricket Field</h2>
//       <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
//         {[1, 2, 3].map(i => (
//           <div key={i} className="bg-white p-4 rounded-xl shadow-lg">
//             <h3 className="text-xl font-semibold mb-2">Field {i}</h3>
//             <p className="text-gray-600">Location: Zone {i}</p>
//             <button className="mt-2 bg-blue-600 text-white px-4 py-1 rounded hover:bg-blue-700">Book Now</button>
//           </div>
//         ))}
//       </div>
//     </div>
//   );
// };

// export default FieldBooking;
import React from 'react';

const fields = [
  {
    id: 1,
    name: 'Turf Ground A',
    location: 'Zone 1',
    image: 'https://images.unsplash.com/photo-1593531180763-fc1f437b1b0c',
    isAvailable: true,
  },
  {
    id: 2,
    name: 'Matting Ground B',
    location: 'Zone 2',
    image: 'https://images.unsplash.com/photo-1579972334965-3a8c6b206f33',
    isAvailable: false,
  },
  {
    id: 3,
    name: 'Cement Pitch C',
    location: 'Zone 3',
    image: 'https://images.unsplash.com/photo-1593083669057-1b124b0126cb',
    isAvailable: true,
  },
];

const FieldBooking = () => {
  return (
    <div
      className="min-h-screen bg-cover bg-center relative"
      style={{
        backgroundImage:
          "linear-gradient(to bottom right, rgba(0, 0, 50, 0.5), rgba(0, 100, 200, 0.6)), url('https://images.unsplash.com/photo-1508921912186-1d1a45ebb3c1')", // Use your image URL
      }}
    >
      <div className="p-6 relative z-10">
        <h2 className="text-4xl font-bold text-white mb-8 text-center drop-shadow-xl">
          Book a Cricket Field
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {fields.map((field) => (
            <div
              key={field.id}
              className="bg-white rounded-2xl shadow-2xl overflow-hidden hover:scale-105 transform transition duration-300"
            >
              <img
                src={field.image}
                alt={`Field ${field.id}`}
                className="w-full h-48 object-cover"
              />
              <div className="p-4">
                <h3 className="text-xl font-bold text-blue-700">{field.name}</h3>
                <p className="text-gray-500 mb-2">Location: {field.location}</p>

                <span
                  className={`inline-block text-sm font-medium px-3 py-1 rounded-full ${
                    field.isAvailable
                      ? 'bg-green-100 text-green-800'
                      : 'bg-red-100 text-red-700'
                  }`}
                >
                  {field.isAvailable ? 'Available' : 'Booked'}
                </span>

                <button
                  className={`mt-4 w-full py-2 rounded-lg font-semibold ${
                    field.isAvailable
                      ? 'bg-blue-600 text-white hover:bg-blue-700'
                      : 'bg-gray-400 text-white cursor-not-allowed'
                  }`}
                  disabled={!field.isAvailable}
                >
                  {field.isAvailable ? 'Book Now' : 'Unavailable'}
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Optional dark overlay for full background */}
      <div className="absolute inset-0 bg-black opacity-30 z-0"></div>
    </div>
  );
};

export default FieldBooking;
