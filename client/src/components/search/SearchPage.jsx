import { useState } from 'react';
import SearchResultList from './SearchResultList.jsx';
import * as messageService from '../../api/messageService.jsx';

export default function SearchPage() {
  const [query, setQuery] = useState('');
  const [forum, setForum] = useState('public');
  const [results, setResults] = useState([]);
  const [error, setError] = useState('');

  async function handleSearch(event) {
    event.preventDefault();
    setError('');
    try {
      const data = await messageService.searchMessages(query, forum);
      setResults(data.data || []);
    } catch (err) {
      setError(err.message);
    }
  }

  return (
    <section className="panel">
      <h2>Recherche</h2>
      <form className="inline-form" onSubmit={handleSearch}>
        <input placeholder="Mot-clé" value={query} onChange={(e) => setQuery(e.target.value)} />
        <select value={forum} onChange={(e) => setForum(e.target.value)}>
          <option value="public">Forum public</option>
          <option value="private">Forum privé</option>
        </select>
        <button>Rechercher</button>
      </form>
      {error && <p className="error">{error}</p>}
      <SearchResultList results={results} />
    </section>
  );
}
