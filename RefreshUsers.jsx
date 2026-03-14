import { useState, useEffect, useCallback } from "react";

function RefreshUsers() {
  const [users, setUsers] = useState([]);

  const fetchUsers = useCallback(() => {
    fetch("https://jsonplaceholder.typicode.com/users")
      .then((res) => res.json())
      .then((data) => setUsers(data));
  }, []);

  useEffect(() => {
    fetchUsers();
  }, [fetchUsers]);

  return (
    <div>
      <h2>Users with Refresh</h2>
      <button onClick={fetchUsers}>Refresh</button>

      {users.map((user) => (
        <p key={user.id}>{user.name}</p>
      ))}
    </div>
  );
}

export default RefreshUsers;