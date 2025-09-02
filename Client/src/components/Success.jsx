import React from 'react';
import { Link } from "react-router-dom";

function Success() {
  return (
    <div className='flex items-center justify-center min-h-screen bg-green-100'>
      <div className='bg-white p-8 rounded shadow-md w-80 text-center'>
        <h2 className='text-2xl font-bold mb-4 text-green-600'>Success!</h2>
        <p className='mb-6'>You have successfully logged in or signed up.</p>
        <Link to="/" className='text-blue-500 hover:underline'>Go to Login</Link>
      </div>
    </div>
  );
}

export default Success;