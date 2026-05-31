import { useAuth } from '../../context/AuthContext.jsx';

export default function SignOutButton() {
  const { signOut } = useAuth();
  return <button onClick={signOut}>Se déconnecter</button>;
}
