import { useState } from 'react';
import * as messageService from '../../api/messageService.jsx';

export default function NewMessageForm({ forum = 'public', onCreated }) {
  const [content, setContent] = useState('');
  const [error, setError] = useState('');

  async function handleSubmit(event) {
    event.preventDefault();
    if (!content.trim()) return;
    setError('');
    try {
      await messageService.createMessage({ forum, content });
      setContent('');
      onCreated?.();
    } catch (err) {
      setError(err.message);
    }
  }

  return (
    <form className="form new-message" onSubmit={handleSubmit}>
      <label>Nouveau message</label>
      {error && <p className="error">{error}</p>}
      <textarea value={content} onChange={(e) => setContent(e.target.value)} placeholder="Écrivez votre message..." />
      <button>Publier</button>
    </form>
  );
}
