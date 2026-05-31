import { useEffect, useState } from 'react';
import MemberCard from './MemberCard.jsx';
import * as userService from '../../api/userService.jsx';

export default function MemberDirectory() {
  const [members, setMembers] = useState([]);
  const [error, setError] = useState('');

  useEffect(() => {
    async function loadMembers() {
      try {
        const data = await userService.getMembers();
        setMembers(data.users || []);
      } catch (err) {
        setError(err.message);
      }
    }
    loadMembers();
  }, []);

  return (
    <section className="panel">
      <h2>Annuaire des membres</h2>
      {error && <p className="error">{error}</p>}
      <div className="grid">
        {members.map((member) => <MemberCard key={member.id} member={member} />)}
      </div>
    </section>
  );
}
