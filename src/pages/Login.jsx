import React, { useState } from 'react'

const Login = () => {
  const [state, setState] = useState('sign-up')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [name, setName] = useState('')

  return (
    <form className='min-h-[80vh] flex items-center justify-center'>
      <div className='flex flex-col gap-3 items-start p-8 min-w-[340px] sm:min-w-96 border rounded-xl text-zinc-600 text-sm shadow-lg'>

        {/* Title */}
        <p className='text-2xl font-semibold'>
          {state === 'sign-up' ? "Create Account" : "Login"}
        </p>

        <p className='text-gray-600'>
          Please {state === 'sign-up' ? "sign up" : "log in"} to book appointments
        </p>

        {/* Full Name (only for sign-up) */}
        {state === 'sign-up' && (
          <div className='w-full'>
            <p className='mb-1 font-medium'>Full Name</p>
            <input
              type="text"
              onChange={(e) => setName(e.target.value)}
              value={name}
              className='w-full p-2 border rounded'
            />
          </div>
        )}

        {/* Email */}
        <div className='w-full'>
          <p className='mb-1 font-medium'>Email</p>
          <input
            type="email"
            onChange={(e) => setEmail(e.target.value)}
            value={email}
            className='border border-zinc-300 rounded w-full p-2'
          />
        </div>

        {/* Password */}
        <div className='w-full'>
          <p className='mb-1 font-medium'>Password</p>
          <input
            type="password"
            onChange={(e) => setPassword(e.target.value)}
            value={password}
            className='border border-zinc-300 rounded w-full p-2'
          />
        </div>

        {/* Button */}
        <button 
          type="submit"
          className='bg-primary text-white w-full py-2 rounded-md text-base mt-3'
        >
          {state === 'sign-up' ? "Create Account" : "Login"}
        </button>

        {/* Toggle */}
        <div className='text-sm mt-1'>
          {state === 'sign-up' ? (
            <p>
              Already have an account?{" "}
              <span 
                onClick={() => setState('login')} 
                className='text-primary underline cursor-pointer'
              >
                Login Here
              </span>
            </p>
          ) : (
            <p>
              Create account?{" "}
              <span 
                onClick={() => setState('sign-up')} 
                className='text-primary underline cursor-pointer'
              >
                Click here
              </span>
            </p>
          )}
        </div>

      </div>
    </form>
  )
}

export default Login
