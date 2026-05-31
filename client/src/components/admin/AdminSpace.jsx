import { useState } from 'react';
import AdminTools from './AdminTools.jsx';
import PendingRequests from './PendingRequests.jsx';
import RoleManager from './RoleManager.jsx';
import ForumPrive from './ForumPrive.jsx';

export default function AdminSpace({ adminUser }) {
  const [activeSection, setActiveSection] = useState('pending');

  return (
    <section className="panel">
      <h2>Espace d'administration</h2>
      <p className="muted">Connecté en tant que {adminUser.name}</p>
      <AdminTools activeSection={activeSection} onChangeSection={setActiveSection} />
      {activeSection === 'pending' && <PendingRequests />}
      {activeSection === 'roles' && <RoleManager />}
      {activeSection === 'private' && <ForumPrive currentUser={adminUser} />}
    </section>
  );
}
