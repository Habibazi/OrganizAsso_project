import { useState } from 'react';
import { useAuth } from '../../context/AuthContext.jsx';

export default function SignUpForm({ onSignupComplete }) {
  const { signUp } = useAuth();
  const [form, setForm] = useState({ name: '', email: '', password: '', password2: '' });
  const [status, setStatus] = useState('');
  const [error, setError] = useState('');

  function updateField(field, value) {
    setForm((previous) => ({ ...previous, [field]: value }));
  }

  async function handleSubmit(event) {
    event.preventDefault();
    setError('');
    setStatus('');
    try {
      const data = await signUp(form);
      setStatus(data.message || 'Inscription envoyée. Votre compte attend la validation admin.');
      setTimeout(onSignupComplete, 900);
    } catch (err) {
      setError(err.message);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="form">
      <h2>Inscription</h2>
      {error && <p className="error">{error}</p>}
      {status && <p className="success">{status}</p>}
      <label>Nom</label>
      <input value={form.name} onChange={(e) => updateField('name', e.target.value)} required />
      <label>Email</label>
      <input value={form.email} onChange={(e) => updateField('email', e.target.value)} type="email" required />
      <label>Mot de passe</label>
      <input value={form.password} onChange={(e) => updateField('password', e.target.value)} type="password" required />
      <label>Confirmation</label>
      <input value={form.password2} onChange={(e) => updateField('password2', e.target.value)} type="password" required />
      <button>Envoyer la demande</button>
    </form>
  );
}
