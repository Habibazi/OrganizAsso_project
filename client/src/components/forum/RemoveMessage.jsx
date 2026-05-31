import * as messageService from '../../api/messageService.jsx';

export default function RemoveMessage({ messageId, onRemoved }) {
  async function handleRemove() {
    const confirmed = window.confirm('Supprimer ce message ?');
    if (!confirmed) return;
    await messageService.deleteMessage(messageId);
    onRemoved();
  }

  return <button className="danger" onClick={handleRemove}>Supprimer</button>;
}
