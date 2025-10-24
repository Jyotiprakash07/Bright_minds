import React, { useEffect, useState } from 'react'

export default function Admin() {
  const [students, setStudents] = useState([])
  const [loading, setLoading] = useState(true)
  const [form, setForm] = useState({ roll: '', name: '', email: '', dept: '', gpa: '' })

  async function fetchStudents() {
    setLoading(true)
    const res = await fetch('/api/students')
    const data = await res.json()
    setStudents(data)
    setLoading(false)
  }

  useEffect(() => { fetchStudents() }, [])

  async function createStudent(e) {
    e.preventDefault()
    await fetch('/api/students', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(form) })
    setForm({ roll: '', name: '', email: '', dept: '', gpa: '' })
    fetchStudents()
  }

  return (
    <div className="p-8 max-w-5xl mx-auto">
      <h2 className="text-2xl font-bold mb-4">Admin — Manage Students</h2>
      <form onSubmit={createStudent} className="grid grid-cols-6 gap-2 mb-6">
        <input value={form.roll} onChange={e => setForm({...form, roll: e.target.value})} placeholder="Roll" className="col-span-1 p-2 border rounded" />
        <input value={form.name} onChange={e => setForm({...form, name: e.target.value})} placeholder="Name" className="col-span-2 p-2 border rounded" />
        <input value={form.email} onChange={e => setForm({...form, email: e.target.value})} placeholder="Email" className="col-span-2 p-2 border rounded" />
        <input value={form.gpa} onChange={e => setForm({...form, gpa: e.target.value})} placeholder="GPA" className="col-span-1 p-2 border rounded" />
        <input value={form.dept} onChange={e => setForm({...form, dept: e.target.value})} placeholder="Dept" className="col-span-2 p-2 border rounded" />
        <button className="col-span-1 px-4 py-2 bg-green-600 text-white rounded">Add</button>
      </form>

      {loading ? <p>Loading...</p> : (
        <table className="w-full table-auto bg-white rounded shadow">
          <thead>
            <tr className="text-left border-b">
              <th className="p-2">Roll</th>
              <th className="p-2">Name</th>
              <th className="p-2">Email</th>
              <th className="p-2">Dept</th>
              <th className="p-2">GPA</th>
            </tr>
          </thead>
          <tbody>
            {students.map(s => (
              <tr key={s.ROLL || s.roll} className="border-b">
                <td className="p-2">{s.ROLL || s.roll}</td>
                <td className="p-2">{s.NAME || s.name}</td>
                <td className="p-2">{s.EMAIL || s.email}</td>
                <td className="p-2">{s.DEPT || s.dept}</td>
                <td className="p-2">{s.GPA || s.gpa}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  )
}
