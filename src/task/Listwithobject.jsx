function UserList() {
  const users = [
    { id: 1, name: "Mounika", age: 22 },
    { id: 2, name: "Anu", age: 24 },
  ];

  return (
    <ul>
      {users.map((user) => (
        <li key={user.id}>
          {user.name} - {user.age} years
        </li>
      ))}
    </ul>
  );
}

export default UserList;
