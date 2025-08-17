// // import React, { useState } from 'react';
// // import api from '../../services/api.js';

// // const pwdRegex = /^(?=.{8,10}$)(?=.*[A-Z])(?=.*[a-z])(?=.*\d)(?=.*\W).*$/;

// // export default function SignUp({ switchToSignIn }) {
// //   const [form, setForm] = useState({
// //     firstName: '',
// //     lastName: '',
// //     dob: '',
// //     email: '',
// //     password: '',
// //   });
// //   const [error, setError] = useState(null);
// //   const [suggested, setSuggested] = useState(null);
// //   const [success, setSuccess] = useState(null);

// //   const validatePassword = pwd => pwdRegex.test(pwd);

// //   const handleSubmit = async e => {
// //     e.preventDefault();
// //     setError(null);
// //     if (!validatePassword(form.password)) {
// //       setError('Password must be 8-10 chars, with uppercase, lowercase, digit, special.');
// //       return;
// //     }
// //     try {
// //       await api.post('/auth/signup', form);
// //       setSuccess('Signup successful. Redirecting to sign in...');
// //       setTimeout(() => switchToSignIn(), 1500);
// //     } catch (err) {
// //       const data = err.response?.data;
// //       if (data?.suggestedPassword) setSuggested(data.suggestedPassword);
// //       setError(data?.error || 'Signup failed');
// //     }
// //   };

// //   return (
// //     <div className="card p-4">
// //       <h3>Sign Up</h3>
// //       {error && (
// //         <div className="alert alert-danger">
// //           {error}
// //           {suggested && (
// //             <div className="mt-1">
// //               Suggested: <code>{suggested}</code>{' '}
// //               <button
// //                 className="btn btn-sm btn-secondary"
// //                 onClick={() => setForm(f => ({ ...f, password: suggested }))}
// //               >
// //                 Use it
// //               </button>
// //             </div>
// //           )}
// //         </div>
// //       )}
// //       {success && <div className="alert alert-success">{success}</div>}
// //       <form onSubmit={handleSubmit}>
// //         <div className="mb-2">
// //           <input
// //             required
// //             placeholder="First Name"
// //             className="form-control"
// //             value={form.firstName}
// //             onChange={e => setForm(f => ({ ...f, firstName: e.target.value }))}
// //           />
// //         </div>
// //         <div className="mb-2">
// //           <input
// //             required
// //             placeholder="Last Name"
// //             className="form-control"
// //             value={form.lastName}
// //             onChange={e => setForm(f => ({ ...f, lastName: e.target.value }))}
// //           />
// //         </div>
// //         <div className="mb-2">
// //           <input
// //             required
// //             type="date"
// //             className="form-control"
// //             value={form.dob}
// //             onChange={e => setForm(f => ({ ...f, dob: e.target.value }))}
// //           />
// //         </div>
// //         <div className="mb-2">
// //           <input
// //             required
// //             type="email"
// //             placeholder="Email"
// //             className="form-control"
// //             value={form.email}
// //             onChange={e => setForm(f => ({ ...f, email: e.target.value }))}
// //           />
// //         </div>
// //         <div className="mb-2">
// //           <input
// //             required
// //             type="password"
// //             placeholder="Password"
// //             className="form-control"
// //             value={form.password}
// //             onChange={e => setForm(f => ({ ...f, password: e.target.value }))}
// //           />
// //           <small className="form-text text-muted">
// //             8-10 chars, at least one uppercase, one lowercase, one digit, one special.
// //           </small>
// //         </div>
// //         <button className="btn btn-primary w-100" type="submit">
// //           Sign Up
// //         </button>
// //       </form>
// //       <div className="mt-2">
// //         Already have an account?{' '}
// //         <button className="btn btn-link p-0" onClick={switchToSignIn}>
// //           Sign In
// //         </button>
// //       </div>
// //     </div>
// //   );
// // }


// // src/components/Auth/SignUp.jsx
// import React, { useState } from "react";
// import { useNavigate } from "react-router-dom";
// import api from "../../services/api.js";

// const pwdRegex = /^(?=.{8,10}$)(?=.*[A-Z])(?=.*[a-z])(?=.*\d)(?=.*\W).*$/;

// export default function SignUp() {
//   const [form, setForm] = useState({
//     firstName: "",
//     lastName: "",
//     dob: "",
//     email: "",
//     password: "",
//   });
//   const [error, setError] = useState(null);
//   const [suggested, setSuggested] = useState(null);
//   const [success, setSuccess] = useState(null);
//   const navigate = useNavigate();

//   const validatePassword = (pwd) => pwdRegex.test(pwd);

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     setError(null);
//     if (!validatePassword(form.password)) {
//       setError("Password must be 8-10 chars, with uppercase, lowercase, digit, special.");
//       return;
//     }
//     try {
//       await api.post("/auth/signup", form);
//       setSuccess("Signup successful. Redirecting to sign in...");
//       setTimeout(() => navigate("/signin"), 1500);
//     } catch (err) {
//       const data = err.response?.data;
//       if (data?.suggestedPassword) setSuggested(data.suggestedPassword);
//       setError(data?.error || "Signup failed");
//     }
//   };

//   return (
//     <div
//       className="container d-flex justify-content-center align-items-center"
//       style={{ minHeight: "100vh" }}
//     >
//       <div className="card p-4 shadow" style={{ width: "100%", maxWidth: "500px" }}>
//         <h3 className="mb-3 text-center">Sign Up</h3>

//         {error && (
//           <div className="alert alert-danger">
//             {error}
//             {suggested && (
//               <div className="mt-1">
//                 Suggested: <code>{suggested}</code>{" "}
//                 <button
//                   type="button"
//                   className="btn btn-sm btn-secondary"
//                   onClick={() => setForm((f) => ({ ...f, password: suggested }))}
//                 >
//                   Use it
//                 </button>
//               </div>
//             )}
//           </div>
//         )}
//         {success && <div className="alert alert-success">{success}</div>}

//         <form onSubmit={handleSubmit}>
//           <div className="mb-2">
//             <input
//               required
//               placeholder="First Name"
//               className="form-control"
//               value={form.firstName}
//               onChange={(e) => setForm((f) => ({ ...f, firstName: e.target.value }))}
//             />
//           </div>
//           <div className="mb-2">
//             <input
//               required
//               placeholder="Last Name"
//               className="form-control"
//               value={form.lastName}
//               onChange={(e) => setForm((f) => ({ ...f, lastName: e.target.value }))}
//             />
//           </div>
//           <div className="mb-2">
//             <input
//               required
//               type="date"
//               className="form-control"
//               value={form.dob}
//               onChange={(e) => setForm((f) => ({ ...f, dob: e.target.value }))}
//             />
//           </div>
//           <div className="mb-2">
//             <input
//               required
//               type="email"
//               placeholder="Email"
//               className="form-control"
//               value={form.email}
//               onChange={(e) => setForm((f) => ({ ...f, email: e.target.value }))}
//             />
//           </div>
//           <div className="mb-2">
//             <input
//               required
//               type="password"
//               placeholder="Password"
//               className="form-control"
//               value={form.password}
//               onChange={(e) => setForm((f) => ({ ...f, password: e.target.value }))}
//             />
//             <small className="form-text text-muted">
//               8-10 chars, at least one uppercase, one lowercase, one digit, one special.
//             </small>
//           </div>
//           <button type="submit" className="btn btn-primary w-100">
//             Sign Up
//           </button>
//         </form>

//         <div className="mt-3 text-center">
//           Already have an account?{" "}
//           <button
//             type="button"
//             className="btn btn-link p-0"
//             onClick={() => navigate("/signin")}
//           >
//             Sign In
//           </button>
//         </div>
//       </div>
//     </div>
//   );
// }


// src/components/Auth/SignUp.jsx
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../../services/api.js";

const pwdRegex = /^(?=.{8,10}$)(?=.*[A-Z])(?=.*[a-z])(?=.*\d)(?=.*\W).*$/;

export default function SignUp() {
  const [form, setForm] = useState({
    firstName: "",
    lastName: "",
    dob: "",
    email: "",
    password: "",
    confirmPassword: "",
  });
  const [error, setError] = useState(null);
  const [suggested, setSuggested] = useState(null);
  const [success, setSuccess] = useState(null);
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const navigate = useNavigate();

  const validatePassword = (pwd) => pwdRegex.test(pwd);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(null);

    if (!validatePassword(form.password)) {
      setError("Password must be 8-10 chars, with uppercase, lowercase, digit, special.");
      return;
    }
    if (form.password !== form.confirmPassword) {
      setError("Passwords do not match.");
      return;
    }

    try {
      await api.post("/auth/signup", form);
      setSuccess("Signup successful. Redirecting to sign in...");
      setTimeout(() => navigate("/signin"), 1500);
    } catch (err) {
      const data = err.response?.data;
      if (data?.suggestedPassword) setSuggested(data.suggestedPassword);
      setError(data?.error || "Signup failed");
    }
  };

  return (
    <div
      className="container d-flex justify-content-center align-items-center"
      style={{ minHeight: "100vh" }}
    >
      <div className="card p-4 shadow" style={{ width: "100%", maxWidth: "500px" }}>
        <h3 className="mb-3 text-center">Sign Up</h3>

        {error && (
          <div className="alert alert-danger">
            {error}
            {suggested && (
              <div className="mt-1">
                Suggested: <code>{suggested}</code>{" "}
                <button
                  type="button"
                  className="btn btn-sm btn-secondary"
                  onClick={() => setForm((f) => ({ ...f, password: suggested, confirmPassword: suggested }))}
                >
                  Use it
                </button>
              </div>
            )}
          </div>
        )}
        {success && <div className="alert alert-success">{success}</div>}

        <form onSubmit={handleSubmit}>
          <div className="mb-2">
            <input
              required
              placeholder="First Name"
              className="form-control"
              value={form.firstName}
              onChange={(e) => setForm((f) => ({ ...f, firstName: e.target.value }))}
            />
          </div>
          <div className="mb-2">
            <input
              required
              placeholder="Last Name"
              className="form-control"
              value={form.lastName}
              onChange={(e) => setForm((f) => ({ ...f, lastName: e.target.value }))}
            />
          </div>
          <div className="mb-2">
            <input
              required
              type="date"
              className="form-control"
              value={form.dob}
              onChange={(e) => setForm((f) => ({ ...f, dob: e.target.value }))}
            />
          </div>
          <div className="mb-2">
            <input
              required
              type="email"
              placeholder="Email"
              className="form-control"
              value={form.email}
              onChange={(e) => setForm((f) => ({ ...f, email: e.target.value }))}
            />
          </div>

          {/* Password */}
          <div className="mb-2 position-relative">
            <input
              required
              type={showPassword ? "text" : "password"}
              placeholder="Password"
              className="form-control"
              value={form.password}
              onChange={(e) => setForm((f) => ({ ...f, password: e.target.value }))}
            />
            <small className="form-text text-muted">
              8-10 chars, at least one uppercase, one lowercase, one digit, one special.
            </small>
            <button
              type="button"
              className="btn btn-sm btn-outline-secondary position-absolute end-0 top-0 mt-1 me-1"
              onClick={() => setShowPassword((prev) => !prev)}
            >
              {showPassword ? "Hide" : "Show"}
            </button>
          </div>

          {/* Confirm Password */}
          <div className="mb-2 position-relative">
            <input
              required
              type={showConfirmPassword ? "text" : "password"}
              placeholder="Confirm Password"
              className="form-control"
              value={form.confirmPassword}
              onChange={(e) => setForm((f) => ({ ...f, confirmPassword: e.target.value }))}
            />
            <button
              type="button"
              className="btn btn-sm btn-outline-secondary position-absolute end-0 top-0 mt-1 me-1"
              onClick={() => setShowConfirmPassword((prev) => !prev)}
            >
              {showConfirmPassword ? "Hide" : "Show"}
            </button>
          </div>

          <button type="submit" className="btn btn-primary w-100">
            Sign Up
          </button>
        </form>

        <div className="mt-3 text-center">
          Already have an account?{" "}
          <button
            type="button"
            className="btn btn-link p-0"
            onClick={() => navigate("/signin")}
          >
            Sign In
          </button>
        </div>
      </div>
    </div>
  );
}


