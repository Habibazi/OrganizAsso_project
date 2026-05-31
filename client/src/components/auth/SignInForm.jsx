import { useState } from 'react';
import { useAuth } from '../../context/AuthContext.jsx';

export default function SignInForm() {
  const { signIn } = useAuth();
  const [email, setEmail] = useState('admin@organizasso.fr');
  const [password, setPassword] = useState('Admin123!');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  async function handleSubmit(event) {
    event.preventDefault();
    setLoading(true);
    setError('');
    try {
      await signIn(email, password);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="form">
      <h2>Connexion</h2>
      {error && <p className="error">{error}</p>}
      <label>Email</label>
      <input value={email} onChange={(e) => setEmail(e.target.value)} type="email" required />
      <label>Mot de passe</label>
      <input value={password} onChange={(e) => setPassword(e.target.value)} type="password" required />
      <button disabled={loading}>{loading ? 'Connexion...' : 'Se connecter'}</button>
    </form>
  );
}
