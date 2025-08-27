import React from 'react';

const Login = () => {
  return (
    <div className="min-h-screen flex justify-center items-center bg-gradient-to-br from-blue-100 to-white">
      <form className="bg-white p-8 shadow-xl rounded-xl w-full max-w-sm">
        <h2 className="text-2xl font-bold text-blue-800 mb-6 text-center">Login</h2>
        <input className="w-full p-2 border rounded mb-4" type="text" placeholder="Username" />
        <input className="w-full p-2 border rounded mb-4" type="password" placeholder="Password" />
        <button className="w-full bg-blue-600 text-white py-2 rounded hover:bg-blue-700">Login</button>
      </form>
    </div>
  );
};

export default Login;