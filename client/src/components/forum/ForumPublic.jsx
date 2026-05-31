import { useEffect, useState } from 'react';
import MessageSearch from './MessageSearch.jsx';
import ThreadList from './ThreadList.jsx';
import NewMessageForm from './NewMessageForm.jsx';
import * as messageService from '../../api/messageService.jsx';

export default function ForumPublic({ currentUser }) {
  const [messages, setMessages] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filters, setFilters] = useState({ q: '' });
  const [error, setError] = useState('');

  async function loadMessages() {
    setLoading(true);
    setError('');
    try {
      const data = filters.q
        ? await messageService.searchMessages(filters.q, 'public')
        : await messageService.getMessages('public');
      setMessages(data.data || []);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => { loadMessages(); }, [filters.q]);

  return (
    <section className="panel">
      <h2>Forum public</h2>
      <p className="muted">Espace accessible aux membres validés.</p>
      <MessageSearch onSearch={(q) => setFilters({ q })} />
      <NewMessageForm forum="public" onCreated={loadMessages} />
      {error && <p className="error">{error}</p>}
      {loading ? <p>Chargement...</p> : <ThreadList messages={messages} currentUser={currentUser} onRefresh={loadMessages} />}
    </section>
  );
}
