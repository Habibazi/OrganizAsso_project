import { useState } from 'react';
import * as messageService from '../../api/messageService.jsx';

export default function UpdateMessage({ message, onCancel, onUpdated }) {
  const [content, setContent] = useState(message.content);
  const [error, setError] = useState('');

  async function handleSubmit(event) {
    event.preventDefault();
    try {
      await messageService.updateMessage(message.id || message._id, { content });
      onUpdated();
    } catch (err) {
      setError(err.message);
    }
  }

  return (
    <form className="form compact" onSubmit={handleSubmit}>
      {error && <p className="error">{error}</p>}
      <textarea value={content} onChange={(e) => setContent(e.target.value)} />
      <div className="actions">
        <button>Enregistrer</button>
        <button type="button" onClick={onCancel}>Annuler</button>
      </div>
    </form>
  );
}
