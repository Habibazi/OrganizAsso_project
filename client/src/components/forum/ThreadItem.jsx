import { useState } from 'react';
import ReplySection from './ReplySection.jsx';
import UpdateMessage from './UpdateMessage.jsx';
import RemoveMessage from './RemoveMessage.jsx';

export default function ThreadItem({ message, currentUser, onRefresh }) {
  const [expanded, setExpanded] = useState(true);
  const [editing, setEditing] = useState(false);
  const isOwner = currentUser?.id === message.authorId;
  const canManage = isOwner || currentUser?.role === 'admin';

  return (
    <article className="thread-card">
      <header className="thread-header">
        <div>
          <strong>{message.authorName}</strong>
          <span className="muted"> — {new Date(message.createdAt).toLocaleString('fr-FR')}</span>
        </div>
        <button onClick={() => setExpanded(!expanded)}>{expanded ? 'Réduire' : 'Voir'}</button>
      </header>

      {editing ? (
        <UpdateMessage message={message} onCancel={() => setEditing(false)} onUpdated={() => { setEditing(false); onRefresh(); }} />
      ) : (
        <p>{message.content}</p>
      )}

      {canManage && !editing && (
        <div className="actions">
          <button onClick={() => setEditing(true)}>Modifier</button>
          <RemoveMessage messageId={message.id || message._id} onRemoved={onRefresh} />
        </div>
      )}

      {expanded && <ReplySection message={message} currentUser={currentUser} onRefresh={onRefresh} />}
    </article>
  );
}
