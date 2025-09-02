import React from 'react';
import { Link } from "react-router-dom";

function Fail() {
  return (
    <div className='flex items-center justify-center min-h-screen bg-red-100'>
      <div className='bg-white p-8 rounded shadow-md w-80 text-center'>
        <h2 className='text-2xl font-bold mb-4 text-red-600'>Failed!</h2>
        <p className='mb-6'>Login or Signup failed. Please try again.</p>
        <Link to="/" className='text-blue-500 hover:underline'>Go to Login</Link>
      </div>
    </div>
  );
}

export default Fail;