import { useState } from 'react';
import * as messageService from '../../api/messageService.jsx';

export default function ReplySection({ message, onRefresh }) {
  const [content, setContent] = useState('');
  const [error, setError] = useState('');

  async function handleReply(event) {
    event.preventDefault();
    if (!content.trim()) return;
    setError('');
    try {
      await messageService.replyToMessage(message.id || message._id, { content });
      setContent('');
      onRefresh();
    } catch (err) {
      setError(err.message);
    }
  }

  return (
    <section className="replies">
      <h4>Réponses</h4>
      {(message.replies || []).map((reply) => (
        <p key={reply.id || reply._id} className="reply"><strong>{reply.authorName}</strong> : {reply.content}</p>
      ))}
      {error && <p className="error">{error}</p>}
      <form onSubmit={handleReply} className="inline-form">
        <input placeholder="Écrire une réponse..." value={content} onChange={(e) => setContent(e.target.value)} />
        <button>Répondre</button>
      </form>
    </section>
  );
}
