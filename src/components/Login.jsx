import React, { useState } from 'react'
import bm1 from '../assets/bm1.jpg';


export default function Login({ onShowSignUp, onLogin }) {
  // local state for simple demo authentication
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')

  function doLogin(e) {
    e.preventDefault()
    // Demo: if username === 'admin' mark admin, otherwise regular user
    try {
      fetch('/api/auth/login', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ username, password }) })
        .then(r => r.json())
        .then(data => {
          if (data.token) {
            localStorage.setItem('bm_token', data.token)
            // parse token payload
            const payload = JSON.parse(atob(data.token.split('.')[1]))
            if (onLogin) onLogin({ username: payload.username, isAdmin: payload.isAdmin })
          } else {
            alert('Login failed')
          }
        })
    } catch (err) {
      console.error(err)
      alert('Login failed')
    }
  }

  return (
    <>
      <section className='min-h-screen flex items-center justify-center font-mono bg-gradient-to-r from-cyan-500 from-10% via-green-200 via-50% to-green-50 to-100%'>
        <div className='flex shadow-2xl'>
          <div className="flex flex-col items-center justify-center text-center p-20 gap-8 bg-blend-hard-light rounded-2xl">
            <h1 className="text-5xl font-bold">Welcome</h1>
            <form onSubmit={doLogin} className="w-full">
            <div className="flex flex-col text-2xl text-left gap-1">
              <label className="text-base">Username</label>
              <input value={username} onChange={e => setUsername(e.target.value)} type="text" className="rounded-md p-1 border-2 outline-none focus:border-cyan-500 focus:bg-sky-200"/>
            </div>
            <div className="flex flex-col text-2xl text-left gap-1">
              <label className="text-base">Password</label>
              <input value={password} onChange={e => setPassword(e.target.value)} type="password" className="rounded-md p-1 border-2 out-line focus:border-cyan-400  focus:bg-sky-200" />
              <div className="flex gap-1 items-center">
                <input type="checkbox" />
                <span className="text-base">Remeber Me</span>
              </div>
            </div>
            <button type="submit" className="px-10 py-2 text-2xl rounded-md bg-gradient-to-tr from-pink-500 to-blue-300 mt-8 hover:from-amber-200 hover:to-pink-200">Log In</button>
            </form>
            <p>Don't have a accont?</p>
            <a href="#" className="text-blue-500 hover:underline" onClick={onShowSignUp}>Register</a>
          </div>
          <img src={bm1} alt="" className='w-[450px] object-cover' />
        </div>
      </section>
    </>
  );
}