import { useAuth } from "../context/AuthContext";
export default function Profile() {
  const { user } = useAuth();
  return <main className="page narrow-page"><div className="panel"><h1>My profile</h1><p><strong>Name:</strong> {user?.name}</p><p><strong>Email:</strong> {user?.email}</p><p><strong>Role:</strong> {user?.role}</p></div></main>;
}
