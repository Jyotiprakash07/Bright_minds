import React, { useState } from 'react'
import bm1 from '../assets/bm1.jpg';

export default function SignUp({ onShowLogin }) {
  const [phone, setPhone] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')

  async function doRegister(e) {
    e.preventDefault()
    try {
      const res = await fetch('/api/auth/register', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ username: email, password }) })
      if (!res.ok) throw new Error('Registration failed')
      // after successful registration, go to login
      if (onShowLogin) onShowLogin()
    } catch (err) {
      console.error(err)
      alert('Registration failed')
    }
  }

  return (
    <>
    <section className='min-h-screen flex items-center justify-center font-mono bg-gradient-to-r from-cyan-500 from-10% via-green-200 via-50% to-green-50 to-100%'>
      <div className='flex shadow-2xl'>
        <div className="flex flex-col items-center justify-center text-center p-20 gap-8 bg-white rounded-2xl">
          <h1 className="text-5xl font-bold">Welcome</h1>
          <form onSubmit={doRegister} className="w-full">
          <div className="flex flex-col text-2xl text-left gap-1">
            <label className="text-sm">Phone Number</label>
            <input value={phone} onChange={e => setPhone(e.target.value)} type="tel" className="rounded-md p-1 border-2 outline-none focus:border-cyan-500 focus:bg-sky-200"/>
          </div>
          <div className="flex flex-col text-2xl text-left gap-1">
            <label className="text-sm">E-mail</label>
            <input value={email} onChange={e => setEmail(e.target.value)} type="email" className="rounded-md p-1 border-2 outline-none focus:border-cyan-500 focus:bg-sky-200"/>
          </div>
          <div className="flex flex-col text-2xl text-left gap-1">
            <label className="text-sm">Password</label>
            <input value={password} onChange={e => setPassword(e.target.value)} type="password" className="rounded-md p-1 border-2 out-line focus:border-cyan-400  focus:bg-sky-200" />
            <div className="flex gap-1 items-center">
              <input type="checkbox" />
              <span className="text-base">Remeber Me</span>
            </div>
          </div>
        <button type="submit" className="px-10 py-2 text-2xl rounded-md bg-gradient-to-tr from-pink-500 to-blue-300 mt-8 hover:from-amber-200 hover:to-pink-200">Sign Up</button>
          </form>
            <p>Already have an account</p> <a href="#" className="text-blue-500 hover:underline" onClick={onShowLogin}>LogIn</a>
        </div>
      </div>
    </section>
    </>
  );
}