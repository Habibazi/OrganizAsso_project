export default function MemberInfo({ profile }) {
  return (
    <article className="card">
      <h3>Informations du membre</h3>
      <p><strong>Nom :</strong> {profile.name}</p>
      <p><strong>Email :</strong> {profile.email}</p>
      <p><strong>Rôle :</strong> {profile.role}</p>
      <p><strong>Statut :</strong> {profile.status}</p>
    </article>
  );
}
