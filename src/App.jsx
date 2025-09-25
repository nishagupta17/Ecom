import React from 'react'
import { Routes, Route, Link } from 'react-router-dom'
import User from './component/User'
import UserTable from './component/UserTable'


export default function App() {
return (
<div className="App">
<header className="header">
<h1>Users — DummyJSON</h1>
<nav>
<Link to="/">Users Table</Link>
<span> | </span>
<Link to="/add">Add User</Link>
</nav>
</header>


<main>
<Routes>
<Route path="/" element={<UserTable />} />
<Route path="/add" element={<User />} />
</Routes>
</main>
</div>
)
}