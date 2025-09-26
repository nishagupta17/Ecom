import { useState } from 'react'
import React from 'react'
import { Routes, Route, Link } from 'react-router-dom'
import User from './component/User'
// import UserTable from './component/UserTable'
import './App.css'

 function App() {
      const [count, setCount] = useState(0)
return (
<div className="App">

<Routes>
        {/* Route for home ("/") */}
        {/* <Route path="/" element={<h1>Welcome Home 🚀</h1>} /> */}

        {/* Route for users */}
        <Route path="/" element={<User />} />

        {/* Catch-all route (optional) */}
        {/* <Route path="*" element={<h2>404 - Page Not Found</h2>} /> */}
      </Routes>

</div>
)
}
export default App;


