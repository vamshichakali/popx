import React from 'react';
import { useNavigate } from 'react-router-dom';

const Login = () => {
  const Navigate=useNavigate();
  return (
    <div className='min-h-screen flex justify-center bg-[#f7f8f9]'>
      <div className='w-full max-w-md px-6 pt-10'>
        <h1 className='text-3xl font-bold text-[#1D2226]'>Signin to Your<br/>
            PopX account
        </h1>
      <p className='mt-4 text-lg text-gray-500'>
        Lorem ipsum dolor sit amet,<br/>
        consectetur adipiscing elit,</p>  
        <form className='mt-8 space-y-6'>
          <fieldset disabled>
          <div className='relative mt-8'>
            <label className="absolute -top-2 left-3 bg-[#f7f8f9] px-1 text-sm text-purple-600">
              Email Address
            </label>
            <input 
            type="email"
            placeholder='Enter email address'
            className='w-full rounded-md border border-gray-300 bg-white px-4 py-4'/>
          </div>
          <div className='relative mt-6'>
            <label className="absolute -top-2 left-3 bg-[#f7f8f9] px-1 text-sm text-purple-600">
              Password
            </label>
            <input 
            type="password"
            placeholder='Enter password'
            className='w-full rounded-md border border-gray-300 bg-white px-4 py-4'/>
          </div>
          </fieldset>
          <button type="submit" className='mt-6 w-full rounded-md bg-gray-300 py-4
          text-lg font-semibold text-white' onClick={()=>Navigate("/account")}>Login</button>
        </form>
      </div>
    </div>
  )
}

export default Login