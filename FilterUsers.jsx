import { useEffect, useState } from "react";

function FilterUsers() {
  const [users, setUsers] = useState([]);
  const [filter, setFilter] = useState("");

  useEffect(() => {
    fetch("https://jsonplaceholder.typicode.com/users")
      .then((res) => res.json())
      .then((data) => {
        const filteredUsers = data.filter((user) =>
          user.name.toLowerCase().includes(filter.toLowerCase())
        );

        setUsers(filteredUsers);
      });
  }, [filter]);

  return (
    <div>
      <h2>Filter Users</h2>

      <input
        type="text"
        placeholder="Search user"
        value={filter}
        onChange={(e) => setFilter(e.target.value)}
      />

      {users.map((user) => (
        <p key={user.id}>{user.name}</p>
      ))}
    </div>
  );
}

export default FilterUsers;