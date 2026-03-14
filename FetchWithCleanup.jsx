import { useEffect, useState } from "react";

function FetchWithCleanup() {
  const [users, setUsers] = useState([]);

  useEffect(() => {
    const controller = new AbortController();

    fetch("https://jsonplaceholder.typicode.com/users", {
      signal: controller.signal,
    })
      .then((res) => res.json())
      .then((data) => setUsers(data));

    return () => {
      console.log("Cleanup executed");
      controller.abort();
    };
  }, []);

  return (
    <div>
      <h2>Fetch With Cleanup</h2>

      {users.map((user) => (
        <p key={user.id}>{user.name}</p>
      ))}
    </div>
  );
}

export default FetchWithCleanup;