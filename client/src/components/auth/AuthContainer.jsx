import { useState } from 'react';
import SignInForm from './SignInForm.jsx';
import SignUpForm from './SignUpForm.jsx';
import SignOutButton from './SignOutButton.jsx';
import { useAuth } from '../../context/AuthContext.jsx';

export default function AuthContainer() {
  const [mode, setMode] = useState('login');
  const { user } = useAuth();

  return (
    <main className="auth-page">
      <section className="card auth-card">
        <h1>Organiz'Asso</h1>
        <p className="muted">Plateforme de discussion pour les membres de l'association.</p>

        {user ? (
          <SignOutButton />
        ) : mode === 'login' ? (
          <>
            <SignInForm />
            <button className="link-button" onClick={() => setMode('signup')}>Créer un compte</button>
          </>
        ) : (
          <>
            <SignUpForm onSignupComplete={() => setMode('login')} />
            <button className="link-button" onClick={() => setMode('login')}>J'ai déjà un compte</button>
          </>
        )}
      </section>
    </main>
  );
}
