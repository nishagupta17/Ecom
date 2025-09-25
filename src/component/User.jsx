import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'

export default function User() {
  const [form, setForm] = useState({ firstName: '', lastName: '', email: '', phone: '' })
  const [loading, setLoading] = useState(false)
  const navigate = useNavigate()

  function handleChange(e) {
    const { name, value } = e.target
    setForm(prev => ({ ...prev, [name]: value }))
  }

  async function handleSubmit(e) {
    e.preventDefault()
    setLoading(true)
    try {
      // POST to dummyjson (simulated)
      const res = await fetch('https://dummyjson.com/users/add', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      })
      const data = await res.json()

      // Save to localStorage
      const localUser = { ...data, __local: true, createdAt: new Date().toISOString() }
      const created = JSON.parse(localStorage.getItem('createdUsers') || '[]')
      created.unshift(localUser)
      localStorage.setItem('createdUsers', JSON.stringify(created))

      alert('User created locally and saved to localStorage.')
      navigate('/')
    } catch (err) {
      console.error(err)
      alert('Failed to create user. See console for details.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="form-container">
      <h2>Add User</h2>
      <form onSubmit={handleSubmit} className="user-form">
        <label>
          First name
          <input name="firstName" value={form.firstName} onChange={handleChange} required />
        </label>

        <label>
          Last name
          <input name="lastName" value={form.lastName} onChange={handleChange} required />
        </label>

        <label>
          Email
          <input name="email" type="email" value={form.email} onChange={handleChange} required />
        </label>

        <label>
          Phone
          <input name="phone" value={form.phone} onChange={handleChange} />
        </label>

        <button type="submit" disabled={loading}>
          {loading ? 'Saving...' : 'Save'}
        </button>
      </form>
    </div>
  )
}
