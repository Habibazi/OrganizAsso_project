import { useState } from 'react';
import TopBar from './TopBar.jsx';
import ForumPublic from '../forum/ForumPublic.jsx';
import ProfilePage from '../profile/ProfilePage.jsx';
import MemberDirectory from '../directory/MemberDirectory.jsx';
import SearchPage from '../search/SearchPage.jsx';
import AdminSpace from '../admin/AdminSpace.jsx';

export default function MainPage({ user }) {
  const defaultView = user.status === 'validated' || user.role === 'admin' ? 'forum' : 'profile';
  const [currentView, setCurrentView] = useState(defaultView);

  function renderView() {
    if (user.status !== 'validated' && user.role !== 'admin') {
      return <ProfilePage userId={user.id} />;
    }

    switch (currentView) {
      case 'forum':
        return <ForumPublic currentUser={user} />;
      case 'profile':
        return <ProfilePage userId={user.id} />;
      case 'directory':
        return <MemberDirectory />;
      case 'search':
        return <SearchPage />;
      case 'admin':
        return user.role === 'admin' ? <AdminSpace adminUser={user} /> : <ForumPublic currentUser={user} />;
      default:
        return <ForumPublic currentUser={user} />;
    }
  }

  return (
    <main className="app-shell">
      <TopBar user={user} currentView={currentView} onChangeView={setCurrentView} />
      <section className="content">{renderView()}</section>
    </main>
  );
}
