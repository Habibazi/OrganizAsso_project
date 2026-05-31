import { useEffect, useState } from 'react';
import ThreadList from '../forum/ThreadList.jsx';
import NewMessageForm from '../forum/NewMessageForm.jsx';
import * as messageService from '../../api/messageService.jsx';

export default function ForumPrive({ currentUser }) {
  const [messages, setMessages] = useState([]);
  const [error, setError] = useState('');

  async function loadMessages() {
    try {
      const data = await messageService.getMessages('private');
      setMessages(data.data || []);
    } catch (err) {
      setError(err.message);
    }
  }

  useEffect(() => { loadMessages(); }, []);

  return (
    <article className="card">
      <h3>Forum privé</h3>
      <p className="muted">Réservé aux administrateurs.</p>
      {error && <p className="error">{error}</p>}
      <NewMessageForm forum="private" onCreated={loadMessages} />
      <ThreadList messages={messages} currentUser={currentUser} onRefresh={loadMessages} />
    </article>
  );
}
