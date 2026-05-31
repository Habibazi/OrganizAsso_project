export default function SearchResultList({ results }) {
  if (!results.length) return <p className="muted">Aucun résultat à afficher.</p>;

  return (
    <div className="thread-list">
      {results.map((result) => (
        <article className="thread-card" key={result.id || result._id}>
          <strong>{result.authorName}</strong>
          <p>{result.content}</p>
          <span className="badge">{result.forum}</span>
        </article>
      ))}
    </div>
  );
}
