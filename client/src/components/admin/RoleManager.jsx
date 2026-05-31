import { useEffect, useState } from 'react';
import * as userService from '../../api/userService.jsx';

export default function RoleManager() {
  const [users, setUsers] = useState([]);
  const [error, setError] = useState('');

  async function loadUsers() {
    try {
      const data = await userService.getMembers();
      setUsers(data.users || []);
    } catch (err) {
      setError(err.message);
    }
  }

  useEffect(() => { loadUsers(); }, []);

  async function promote(id) {
    await userService.promoteUser(id);
    loadUsers();
  }

  async function demote(id) {
    await userService.demoteUser(id);
    loadUsers();
  }

  return (
    <article className="card">
      <h3>Gestion des rôles</h3>
      {error && <p className="error">{error}</p>}
      {users.map((user) => (
        <div className="list-row" key={user.id}>
          <span>{user.name} — {user.role} — {user.status}</span>
          <div className="actions">
            {user.role === 'member'
              ? <button onClick={() => promote(user.id)}>Promouvoir admin</button>
              : <button onClick={() => demote(user.id)}>Rétrograder membre</button>}
          </div>
        </div>
      ))}
    </article>
  );
}
