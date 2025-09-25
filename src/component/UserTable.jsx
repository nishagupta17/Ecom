import React, { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'

export default function UserTable() {
  const [users, setUsers] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    async function load() {
      setLoading(true)
      try {
        const created = JSON.parse(localStorage.getItem('createdUsers') || '[]')
        const res = await fetch('https://dummyjson.com/users?limit=0')
        const json = await res.json()
        const fetched = json.users || []
        const createdMarked = created.map(u => ({ ...u, __local: true }))
        setUsers([...createdMarked, ...fetched])
      } catch (err) {
        console.error(err)
      } finally {
        setLoading(false)
      }
    }
    load()
  }, [])

  function handleDeleteLocal(id) {
    if (!window.confirm('Delete this user from local storage?')) return
    const created = JSON.parse(localStorage.getItem('createdUsers') || '[]')
    const newCreated = created.filter(u => u.id !== id)
    localStorage.setItem('createdUsers', JSON.stringify(newCreated))
    setUsers(prev => prev.filter(u => !(u.__local && u.id === id)))
  }

  return (
    <div className="table-container">
      <div className="table-header">
        <h2>Users</h2>
        <Link to="/add">
          <button>Add User</button>
        </Link>
      </div>

      {loading ? (
        <p>Loading users...</p>
      ) : (
        <table className="user-table">
          <thead>
            <tr>
              <th>ID</th>
              <th>First</th>
              <th>Last</th>
              <th>Email</th>
              <th>Phone</th>
              <th>Source</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {users.map(user => (
              <tr key={user.id ?? Math.random()}>
                <td>{user.id ?? '-'}</td>
                <td>{user.firstName ?? user.first_name ?? ''}</td>
                <td>{user.lastName ?? user.last_name ?? ''}</td>
                <td>{user.email ?? ''}</td>
                <td>{user.phone ?? ''}</td>
                <td>{user.__local ? 'Local' : 'API'}</td>
                <td>
                  {user.__local ? (
                    <button onClick={() => handleDeleteLocal(user.id)}>Delete</button>
                  ) : (
                    <span>-</span>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  )
}
