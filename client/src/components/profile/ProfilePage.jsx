import { useEffect, useState } from 'react';
import MemberInfo from './MemberInfo.jsx';
import MemberMessages from './MemberMessages.jsx';
import AccountPreferences from './AccountPreferences.jsx';
import * as userService from '../../api/userService.jsx';
import * as messageService from '../../api/messageService.jsx';

export default function ProfilePage({ userId }) {
  const [profile, setProfile] = useState(null);
  const [messages, setMessages] = useState([]);
  const [error, setError] = useState('');

  useEffect(() => {
    async function loadProfile() {
      try {
        const userData = await userService.getUserById(userId);
        setProfile(userData.user);
        const messageData = await messageService.searchMessages('', 'public');
        setMessages((messageData.data || []).filter((message) => message.authorId === userId));
      } catch (err) {
        setError(err.message);
      }
    }
    loadProfile();
  }, [userId]);

  return (
    <section className="panel">
      <h2>Profil</h2>
      {error && <p className="error">{error}</p>}
      {profile ? (
        <>
          <MemberInfo profile={profile} />
          <MemberMessages messages={messages} />
          <AccountPreferences userId={userId} />
        </>
      ) : <p>Chargement du profil...</p>}
    </section>
  );
}
