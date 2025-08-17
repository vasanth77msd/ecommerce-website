// import React from 'react';
// import { Routes, Route, Navigate } from 'react-router-dom';
// import HomePage from './pages/HomePage.jsx';
// import SignIn from './components/Auth/SignIn.jsx';


// function RequireAuth({ children }) {
//   const token = localStorage.getItem('token');
//   return token ? children : <Navigate to="/signin" replace />;
// }

// export default function App() {
//   return (
//     <Routes>
//       <Route path="/signin" element={<SignIn />} />
//       <Route
//         path="/"
//         element={
//           <RequireAuth>
//             <HomePage />
//           </RequireAuth>
//         }
//       />
//       <Route path="*" element={<Navigate to="/" replace />} />
//     </Routes>
//   );
// }

import React, { useCallback } from "react";
import { Routes, Route, Navigate } from "react-router-dom";
import HomePage from "./pages/HomePage.jsx";
import SignIn from "./components/Auth/SignIn.jsx";
import SignUp from "./components/Auth/SignUp.jsx";

function RequireAuth({ children }) {
  const token = localStorage.getItem("token");
  return token ? children : <Navigate to="/signin" replace />;
}

function PublicRoute({ children }) {
  const token = localStorage.getItem("token");
  return token ? <Navigate to="/" replace /> : children;
}

export default function App() {
  const logout = useCallback(() => {
    localStorage.removeItem("token");
    // optional: clear other session state
    window.location.href = "/signin";
  }, []);

  return (
    <Routes>
      <Route
        path="/signin"
        element={
          <PublicRoute>
            <SignIn />
          </PublicRoute>
        }
      />
      <Route
        path="/signup"
        element={
          <PublicRoute>
            <SignUp />
          </PublicRoute>
        }
      />
      <Route
        path="/"
        element={
          <RequireAuth>
            <HomePage logout={logout} />
          </RequireAuth>
        }
      />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}
