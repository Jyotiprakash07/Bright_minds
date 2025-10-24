import React, { useState } from 'react'
import Profile from './components/Profile'

export default function Home({ onGoLogin, onGoSignUp, onGoAdmin, isAdmin }) {
  const [roll, setRoll] = useState('')
  const [showProfile, setShowProfile] = useState(false)
  const [animating, setAnimating] = useState(false)

  function handleSearch(e) {
    e.preventDefault()
    if (!roll.trim()) return
    setAnimating(true)
    // small timeout to show animation then show profile
    setTimeout(() => {
      setAnimating(false)
      setShowProfile(true)
    }, 700)
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-white to-gray-100 flex flex-col">
      {/* Nav */}
      <nav className="w-full py-4 px-6 bg-white shadow-sm">
        <div className="max-w-6xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-gradient-to-tr from-indigo-500 to-pink-500 rounded-lg flex items-center justify-center text-white font-bold">BM</div>
            <div>
              <h1 className="text-xl font-extrabold">Bright Minds</h1>
              <p className="text-xs text-gray-500">Student lookup</p>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <a href="#" className="text-gray-700 hover:text-indigo-600">Home</a>
            <a href="#" className="text-gray-700 hover:text-indigo-600">About</a>
            <button onClick={onGoLogin} className="ml-4 px-4 py-2 bg-white border rounded-md text-gray-700 hover:bg-gray-50">Log in</button>
            <button onClick={onGoSignUp} className="px-4 py-2 bg-indigo-600 text-white rounded-md hover:bg-indigo-700">Sign up</button>
            {isAdmin && (
              <button onClick={onGoAdmin} className="px-3 py-2 ml-2 text-sm bg-gray-100 rounded-md hover:bg-gray-200">Admin</button>
            )}
          </div>
        </div>
      </nav>

      {/* Body / Search area */}
      <main className="flex-1 flex items-center justify-center py-16">
        <div className="max-w-4xl w-full px-6">
          {!showProfile ? (
            <div className="bg-white rounded-3xl shadow-2xl p-10">
              <h2 className="text-3xl font-extrabold mb-2">Find a student</h2>
              <p className="text-gray-500 mb-6">Enter roll number to view profile</p>
              <form onSubmit={handleSearch} className="flex gap-4 items-center">
                <input
                  value={roll}
                  onChange={e => setRoll(e.target.value)}
                  aria-label="Roll number"
                  className="flex-1 px-4 py-3 border rounded-lg outline-none focus:ring-2 focus:ring-indigo-300 font-mono"
                  placeholder="e.g. 2025CS001"
                />
                <button type="submit" className="px-6 py-3 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700">Search</button>
              </form>

              {/* Animated hint */}
              <div className="mt-8">
                <div className={`h-3 bg-gray-200 rounded-full overflow-hidden ${animating ? 'ring-4 ring-indigo-200' : ''}`}>
                  <div style={{width: animating ? '100%' : '0%'}} className={`h-full bg-gradient-to-r from-pink-400 to-indigo-500 transition-all duration-700`}></div>
                </div>
              </div>
            </div>
          ) : (
            <div className="transition-transform duration-500">
              <Profile roll={roll} onBack={() => setShowProfile(false)} />
            </div>
          )}
        </div>
      </main>

      {/* Footer */}
      <footer className="py-8 bg-white border-t">
        <div className="max-w-6xl mx-auto px-6 text-center text-sm text-gray-500">
          © {new Date().getFullYear()} Bright Minds. Modern student directory.
        </div>
      </footer>
    </div>
  )
}