import { useNavigate } from "react-router-dom";

function UserCard({ user }) {
  const navigate = useNavigate();

  return (
    <div 
      style={{ border: "1px solid black", margin: "10px", padding: "10px" }}
      onClick={() => navigate(`/users/${user.id}`)}
    >
      <p><b>Name:</b> {user.name}</p>
      <p><b>Username:</b> {user.username}</p>
      <p><b>Email:</b> {user.email}</p>
      <p><b>Phone:</b> {user.phone}</p>

      <button onClick={() => navigate(`/users/${user.id}`)}>
        Подробнее
      </button>
    </div>
  );
}

export default UserCard;
