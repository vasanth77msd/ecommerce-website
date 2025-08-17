import React, { useState } from 'react';
import SignIn from '../components/Auth/SignIn.jsx';
import SignUp from '../components/Auth/SignUp.jsx';

export default function WelcomePage({ onLoggedIn }) {
  const [showSignUp, setShowSignUp] = useState(false);
  return (
    <div className="container mt-5" style={{ maxWidth: '500px' }}>
      {showSignUp ? (
        <SignUp switchToSignIn={() => setShowSignUp(false)} />
      ) : (
        <SignIn onSignedIn={onLoggedIn} switchToSignUp={() => setShowSignUp(true)} />
      )}
    </div>
  );
}
