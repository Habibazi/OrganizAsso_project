import { useState } from 'react';

export default function MessageSearch({ onSearch }) {
  const [query, setQuery] = useState('');

  function handleSubmit(event) {
    event.preventDefault();
    onSearch(query.trim());
  }

  return (
    <form className="inline-form" onSubmit={handleSubmit}>
      <input placeholder="Rechercher dans les messages..." value={query} onChange={(e) => setQuery(e.target.value)} />
      <button>Rechercher</button>
      <button type="button" onClick={() => { setQuery(''); onSearch(''); }}>Réinitialiser</button>
    </form>
  );
}
