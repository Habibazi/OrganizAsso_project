export default function MemberMessages({ messages }) {
  return (
    <article className="card">
      <h3>Messages publiés</h3>
      {!messages.length && <p className="muted">Aucun message public publié.</p>}
      {messages.map((message) => (
        <p key={message.id || message._id} className="mini-message">{message.content}</p>
      ))}
    </article>
  );
}
