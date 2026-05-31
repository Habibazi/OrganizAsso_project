import { useEffect, useState } from 'react';
import * as userService from '../../api/userService.jsx';

export default function PendingRequests() {
  const [pendingUsers, setPendingUsers] = useState([]);
  const [error, setError] = useState('');

  async function loadPendingUsers() {
    try {
      const data = await userService.getPendingUsers();
      setPendingUsers(data.users || []);
    } catch (err) {
      setError(err.message);
    }
  }

  useEffect(() => { loadPendingUsers(); }, []);

  async function accept(id) {
    await userService.validateUser(id);
    loadPendingUsers();
  }

  async function reject(id) {
    await userService.rejectUser(id);
    loadPendingUsers();
  }

  return (
    <article className="card">
      <h3>Demandes d'adhésion</h3>
      {error && <p className="error">{error}</p>}
      {!pendingUsers.length && <p className="muted">Aucune demande en attente.</p>}
      {pendingUsers.map((user) => (
        <div className="list-row" key={user.id}>
          <span>{user.name} — {user.email}</span>
          <div className="actions">
            <button onClick={() => accept(user.id)}>Valider</button>
            <button className="danger" onClick={() => reject(user.id)}>Refuser</button>
          </div>
        </div>
      ))}
    </article>
  );
}
