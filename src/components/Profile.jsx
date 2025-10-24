import React from 'react'

export default function Profile({ roll, onBack }) {
  return (
    <div className="max-w-4xl mx-auto bg-white rounded-2xl shadow-2xl p-8 transform transition-transform duration-700 ease-out animate-fadeIn">
      <div className="flex items-center gap-6">
        <div className="w-28 h-28 bg-gradient-to-tr from-pink-400 to-indigo-500 rounded-full flex items-center justify-center text-white text-3xl font-bold">JD</div>
        <div>
          <h2 className="text-2xl font-extrabold">John Doe</h2>
          <p className="text-sm text-gray-500">Roll No: <span className="font-mono">{roll}</span></p>
          <p className="mt-2 text-gray-600">Department: Computer Science</p>
        </div>
      </div>
      <div className="mt-6 grid grid-cols-2 gap-4">
        <div className="p-4 bg-gray-50 rounded-lg">
          <h3 className="font-semibold">Contact</h3>
          <p className="text-sm text-gray-600">Email: john.doe@example.com</p>
          <p className="text-sm text-gray-600">Phone: +1 555-0123</p>
        </div>
        <div className="p-4 bg-gray-50 rounded-lg">
          <h3 className="font-semibold">Status</h3>
          <p className="text-sm text-green-600 font-medium">Active</p>
          <p className="text-sm text-gray-600 mt-2">GPA: 3.8</p>
        </div>
      </div>
      <div className="mt-6 flex justify-end">
        <button onClick={onBack} className="px-4 py-2 bg-gray-200 rounded-md hover:bg-gray-300">Back</button>
      </div>
    </div>
  )
}
