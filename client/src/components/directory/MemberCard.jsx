export default function MemberCard({ member }) {
  return (
    <article className="card member-card">
      <h3>{member.name}</h3>
      <p>{member.email}</p>
      <p><strong>Rôle :</strong> {member.role}</p>
      <p><strong>Statut :</strong> {member.status}</p>
    </article>
  );
}
