// import React, { useEffect, useState } from 'react';
// import api from '../services/api';

// export default function Navbar({ onCategorySelect, onAllProducts, onSearch }) {
//   const [categories, setCategories] = useState([]);
//   const [q, setQ] = useState('');

//   useEffect(() => {
//     api.get('/categories').then(res => setCategories(res.data)).catch(console.error);
//   }, []);

//   return (
//     <nav className="navbar navbar-expand-lg bg-light mb-3">
//       <div className="container-fluid">
//         <span className="navbar-brand">E-Shop</span>
//         <div className="collapse navbar-collapse">
//           <ul className="navbar-nav me-auto mb-2 mb-lg-0">
//             <li className="nav-item">
//               <button className="nav-link btn btn-link" onClick={() => { onAllProducts(); setQ(''); }}>
//                 All Products
//               </button>
//             </li>
//           </ul>
//           <form
//             className="d-flex"
//             onSubmit={e => {
//               e.preventDefault();
//               onSearch(q);
//             }}
//           >
//             <input
//               className="form-control me-2"
//               type="search"
//               placeholder="Search"
//               value={q}
//               onChange={e => setQ(e.target.value)}
//             />
//             <button className="btn btn-outline-success" type="submit">
//               Search
//             </button>
//           </form>
//           <button className="btn btn-outline-danger ms-2" onClick={() => {
//             sessionStorage.removeItem('token');
//             window.location.href = '/signin';
//           }}>
//             Logout
//           </button>
//         </div>
//       </div>
//     </nav>
//   );
// }

import React, { useEffect, useState, useMemo } from 'react';
import api from '../services/api';
import debounce from 'lodash/debounce';

export default function Navbar({ onCategorySelect, onAllProducts, onSearch, onLogout }) {
  const [categories, setCategories] = useState([]);
  const [q, setQ] = useState('');

  useEffect(() => {
    api
      .get('/categories', { params: { page: 0, size: 10 } })
      .then(res => {
        // expecting paginated response with content array
        setCategories(res.data.content || []);
      })
      .catch(console.error);
  }, []);

  // debounce the search callback so it doesn't fire on every keystroke
  const debouncedSearch = useMemo(
    () =>
      debounce(value => {
        onSearch(value);
      }, 300),
    [onSearch]
  );

  const handleInputChange = e => {
    const value = e.target.value;
    setQ(value);
    debouncedSearch(value);
  };

  const handleLogout = () => {
    // clear token/location and call optional callback
    localStorage.removeItem('token');
    if (onLogout) {
      onLogout();
    } else {
      window.location.href = '/signin';
    }
  };

  return (
    <nav className="navbar navbar-expand-lg bg-light mb-3">
      <div className="container-fluid">
        <span className="navbar-brand">welcome to my E-commerce site </span>

        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navContent"
          aria-controls="navContent"
          aria-expanded="false"
          aria-label="Toggle navigation"
        >
          <span className="navbar-toggler-icon" />
        </button>

        <div className="collapse navbar-collapse" id="navContent">
          <ul className="navbar-nav me-auto mb-2 mb-lg-0">
            <li className="nav-item">
              <button
                className="nav-link btn btn-link"
                onClick={() => {
                  setQ('');
                  onAllProducts();
                }}
              >
                All Products
              </button>
            </li>

            {categories.map(cat => (
              <li className="nav-item" key={cat.id}>
                <button
                  className="nav-link btn btn-link"
                  onClick={() => {
                    setQ('');
                    onCategorySelect(cat.id);
                  }}
                >
                  {cat.name}
                </button>
              </li>
            ))}
          </ul>

          <form
            className="d-flex"
            onSubmit={e => {
              e.preventDefault();
            }}
          >
            <input
              className="form-control me-2"
              type="search"
              placeholder="Search products..."
              aria-label="Search"
              value={q}
              onChange={handleInputChange}
            />
            <button className="btn btn-outline-success" type="submit">
              Search
            </button>
          </form>

          <button className="btn btn-outline-danger ms-2" onClick={handleLogout}>
            Logout
          </button>
        </div>
      </div>
    </nav>
  );
}
