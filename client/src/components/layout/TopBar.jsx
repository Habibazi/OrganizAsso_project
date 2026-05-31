import SignOutButton from '../auth/SignOutButton.jsx';

export default function TopBar({ user, currentView, onChangeView }) {
  const buttons = [
    ['forum', 'Forum public'],
    ['profile', 'Profil'],
    ['directory', 'Annuaire'],
    ['search', 'Recherche']
  ];

  if (user.role === 'admin') buttons.push(['admin', 'Administration']);

  return (
    <header className="topbar">
      <div>
        <h1>Organiz'Asso</h1>
        <p>{user.name} — {user.role} — {user.status}</p>
      </div>
      <nav>
        {buttons.map(([view, label]) => (
          <button key={view} className={currentView === view ? 'active' : ''} onClick={() => onChangeView(view)}>{label}</button>
        ))}
        <SignOutButton />
      </nav>
    </header>
  );
}
