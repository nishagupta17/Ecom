import { useEffect, useState } from "react";
import "../index.css"; 

function User() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("https://dummyjson.com/users")
      .then((res) => res.json())
      .then((data) => {
        setUsers(data.users);
        setLoading(false);
      })
      .catch((error) => {
        console.error("Error fetching users:", error);
        setLoading(false);
      });
  }, []);

  if (loading) return <p>Loading...</p>;

  return (
    <div className="container">
      {users.map((user) => (
        <div key={user.id} className="card">
          <img src={user.image} alt={`${user.firstName} ${user.lastName}`} />
          <div className="card-body">
            <h3>{user.firstName} {user.lastName}</h3>
            <p>{user.email}</p>
            <p>{user.company?.name || "No company info"}</p>
          </div>
        </div>
      ))}
    </div>
  );
}

export default User;
