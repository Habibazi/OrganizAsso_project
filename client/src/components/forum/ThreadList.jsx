import ThreadItem from './ThreadItem.jsx';

export default function ThreadList({ messages, currentUser, onRefresh }) {
  if (!messages.length) return <p className="muted">Aucun message pour le moment.</p>;

  return (
    <div className="thread-list">
      {messages.map((message) => (
        <ThreadItem key={message.id || message._id} message={message} currentUser={currentUser} onRefresh={onRefresh} />
      ))}
    </div>
  );
}
