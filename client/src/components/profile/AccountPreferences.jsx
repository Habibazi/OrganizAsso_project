import { useState } from 'react';
import * as userService from '../../api/userService.jsx';
import { useAuth } from '../../context/AuthContext.jsx';

export default function AccountPreferences({ userId }) {
  const { refreshUser } = useAuth();
  const [name, setName] = useState('');
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');

  async function handleSubmit(event) {
    event.preventDefault();
    setError('');
    setMessage('');
    try {
      await userService.updateUser(userId, { name });
      await refreshUser();
      setMessage('Préférences mises à jour.');
      setName('');
    } catch (err) {
      setError(err.message);
    }
  }

  return (
    <article className="card">
      <h3>Préférences du compte</h3>
      <p className="muted">Exemple de préférence : modifier le nom affiché.</p>
      {error && <p className="error">{error}</p>}
      {message && <p className="success">{message}</p>}
      <form onSubmit={handleSubmit} className="inline-form">
        <input placeholder="Nouveau nom" value={name} onChange={(e) => setName(e.target.value)} />
        <button disabled={!name.trim()}>Mettre à jour</button>
      </form>
    </article>
  );
}
