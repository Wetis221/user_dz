import { Routes, Route, Link, Navigate } from "react-router-dom";
import UsersPage from "./pages/UsersPage";
import UserDetails from "./pages/UserDetails";

export default function App() {
  return (
    <div style={{ padding: 20 }}>
      <h1>Users App</h1>

      <div style={{ marginBottom: 12 }}>
        <Link to="/users">Go to users</Link>
      </div>

      <Routes>
        <Route path="/" element={<Navigate to="/users" replace />} />
        <Route path="/users" element={<UsersPage />} />
        <Route path="/users/:id" element={<UserDetails />} />
        <Route path="*" element={<p>Not found</p>} />
      </Routes>
    </div>
  );
}
