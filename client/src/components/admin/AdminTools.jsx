export default function AdminTools({ activeSection, onChangeSection }) {
  const sections = [
    ['pending', 'Demandes en attente'],
    ['roles', 'Gestion des rôles'],
    ['private', 'Forum privé']
  ];

  return (
    <nav className="tabs">
      {sections.map(([value, label]) => (
        <button key={value} className={activeSection === value ? 'active' : ''} onClick={() => onChangeSection(value)}>
          {label}
        </button>
      ))}
    </nav>
  );
}
