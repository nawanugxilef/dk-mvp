const MOCK_USERS = [
  { id: 1, name: "Felix",   role: "admin" },
  { id: 2, name: "Martin",  role: "coordinator" },
  { id: 3, name: "William", role: "doorknocker" },
  { id: 4, name: "Linh",    role: "doorknocker" },
];

export default function LoginPage({ onLogin }) {
  return (
    <div style={{ padding: "40px" }}>
      <h1>Doorknock MVP</h1>
      <h2>Select your account to log in:</h2>
      {MOCK_USERS.map((u) => (
        <div key={u.id} style={{ marginBottom: "10px" }}>
          <button onClick={() => onLogin(u)} style={{ marginRight: "10px" }}>
            Login as {u.name}
          </button>
          <span>({u.role})</span>
        </div>
      ))}
    </div>
  );
}
