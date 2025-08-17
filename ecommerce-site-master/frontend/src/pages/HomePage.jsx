// // import React, { useEffect, useState } from 'react';
// // import Navbar from '../components/Navbar.jsx';
// // import ProductGrid from '../components/ProductGrid.jsx';
// // import Pagination from '../components/Pagination.jsx';
// // import api from '../services/api.js';

// // export default function HomePage({ logout }) {
// //   const [productsData, setProductsData] = useState({ content: [], totalPages: 0, number: 0 });
// //   const [categoriesData, setCategoriesData] = useState({ content: [], totalPages: 0, number: 0 });
// //   const [selectedCategory, setSelectedCategory] = useState(null);
// //   const [searchQuery, setSearchQuery] = useState('');
// //   const [view, setView] = useState('categories'); // 'categories' or 'products'

// //   const fetchProducts = (page = 0) => {
// //     let url = '/products';
// //     const params = { page, size: 3 };
// //     if (selectedCategory) {
// //       url = `/products/category/${selectedCategory}`;
// //     }
// //     if (searchQuery) {
// //       url = '/products';
// //       params.q = searchQuery;
// //     }
// //     api.get(url, { params })
// //       .then(res => {
// //         setProductsData(res.data);
// //         setView('products');
// //       })
// //       .catch(err => {
// //         if (err.response?.status === 401) logout();
// //       });
// //   };

// //   const fetchCategories = (page = 0) => {
// //     api.get('/categories', { params: { page, size: 3 } })
// //       .then(res => setCategoriesData(res.data))
// //       .catch(err => {
// //         if (err.response?.status === 401) logout();
// //       });
// //   };

// //   useEffect(() => {
// //     fetchCategories(0);
// //   }, []);

// //   useEffect(() => {
// //     if (searchQuery) {
// //       fetchProducts(0);
// //     }
// //   }, [searchQuery]);

// //   const handleProductPageChange = newPage => {
// //     fetchProducts(newPage);
// //   };

// //   const handleCategoryPageChange = newPage => {
// //     fetchCategories(newPage);
// //   };

// //   const handleCategoryClick = categoryId => {
// //     setSelectedCategory(categoryId);
// //     fetchProducts(0);
// //   };

// //   const handleBackToCategories = () => {
// //     setView('categories');
// //     setSelectedCategory(null);
// //     setProductsData({ content: [], totalPages: 0, number: 0 });
// //   };

// //   return (
// //     <div>
// //       <Navbar
// //         onAllProducts={() => {
// //           setSelectedCategory(null);
// //           setSearchQuery('');
// //           setView('products');
// //           fetchProducts(0);
// //         }}
// //         onSearch={q => {
// //           setSearchQuery(q);
// //           setSelectedCategory(null);
// //         }}
// //       />

// //       <div className="container">
// //         {view === 'categories' && (
// //           <div>
// //             <div className="row row-cols-1 row-cols-md-3 g-4">
// //               {categoriesData.content.map(category => (
// //                 <div key={category.id} className="col">
// //                   <div className="card h-100 text-center" onClick={() => handleCategoryClick(category.id)}>
// //                     <img src={category.imageUrl} className="card-img-top" alt={category.name} style={{height: '200px', objectFit: 'cover'}} />
// //                     <div className="card-body">
// //                       <h5 className="card-title">{category.name}</h5>
// //                     </div>
// //                   </div>
// //                 </div>
// //               ))}
// //             </div>
// //             <Pagination
// //               page={categoriesData.number}
// //               totalPages={categoriesData.totalPages}
// //               onPageChange={handleCategoryPageChange}
// //             />
// //           </div>
// //         )}

// //         {view === 'products' && (
// //           <div>
// //             {selectedCategory && <button className="btn btn-secondary mb-3" onClick={handleBackToCategories}>Back to Categories</button>}
// //             {productsData.content.length === 0 && <p>No products found.</p>}
// //             <div className="row row-cols-1 row-cols-md-3 g-4">
// //               {productsData.content.map(p => (
// //                 <ProductGrid key={p.id} product={p} />
// //               ))}
// //             </div>
// //             <Pagination
// //               page={productsData.number}
// //               totalPages={productsData.totalPages}
// //               onPageChange={handleProductPageChange}
// //             />
// //           </div>
// //         )}
// //       </div>
// //     </div>
// //   );
// // }


// import React, { useEffect, useState } from 'react';
// import Navbar from '../components/Navbar.jsx';
// import ProductGrid from '../components/ProductGrid.jsx';
// import Pagination from '../components/Pagination.jsx';
// import api from '../services/api.js';

// export default function HomePage({ logout }) {
//   const [productsData, setProductsData] = useState({ content: [], totalPages: 0, number: 0 });
//   const [categoriesData, setCategoriesData] = useState({ content: [], totalPages: 0, number: 0 });
//   const [selectedCategory, setSelectedCategory] = useState(null);
//   const [searchQuery, setSearchQuery] = useState('');
//   const [view, setView] = useState('categories'); // 'categories' or 'products'
//   const [loading, setLoading] = useState(false);

//   const fetchCategories = async (page = 0) => {
//     try {
//       setLoading(true);
//       const res = await api.get('/categories', { params: { page, size: 3 } });
//       setCategoriesData(res.data);
//       setView('categories');
//       setSelectedCategory(null);
//     } catch (err) {
//       if (err.response?.status === 401) logout();
//     } finally {
//       setLoading(false);
//     }
//   };

//   const fetchProducts = async (page = 0) => {
//     try {
//       setLoading(true);
//       let url;
//       const params = { page, size: 3 };

//       if (searchQuery) {
//         url = '/products';
//         params.q = searchQuery; // backend must support search to use this
//       } else if (selectedCategory) {
//         url = `/categories/${selectedCategory}/products`;
//       } else {
//         url = '/products';
//       }

//       const res = await api.get(url, { params });
//       setProductsData(res.data);
//       setView('products');
//     } catch (err) {
//       if (err.response?.status === 401) logout();
//     } finally {
//       setLoading(false);
//     }
//   };

//   // initial load
//   useEffect(() => {
//     fetchCategories(0);
//   }, []);

//   // when search query changes, reset category and fetch products
//   useEffect(() => {
//     if (searchQuery) {
//       setSelectedCategory(null);
//       fetchProducts(0);
//     }
//   }, [searchQuery]);

//   const handleCategoryClick = categoryId => {
//     setSearchQuery('');
//     setSelectedCategory(categoryId);
//     fetchProducts(0);
//   };

//   const handleAllProducts = () => {
//     setSearchQuery('');
//     setSelectedCategory(null);
//     fetchProducts(0);
//   };

//   const handleBackToCategories = () => {
//     fetchCategories(0);
//   };

//   const handleCategoryPageChange = newPage => {
//     if (view === 'categories') {
//       fetchCategories(newPage);
//     } else if (selectedCategory) {
//       fetchProducts(newPage);
//     }
//   };

//   const handleProductPageChange = newPage => {
//     fetchProducts(newPage);
//   };

//   return (
//     <div>
//       <Navbar
//         onAllProducts={handleAllProducts}
//         onSearch={q => {
//           setSearchQuery(q);
//         }}
//       />

//       <div className="container mt-4">
//         {loading && <div className="mb-3">Loading...</div>}

//         {view === 'categories' && (
//           <div>
//             <h2 className="mb-3">Categories</h2>
//             <div className="row row-cols-1 row-cols-md-3 g-4">
//               {categoriesData.content.map(category => (
//                 <div key={category.id} className="col">
//                   <div
//                     className="card h-100 text-center"
//                     onClick={() => handleCategoryClick(category.id)}
//                     style={{ cursor: 'pointer' }}
//                   >
//                     <img
//                       src={category.imageUrl}
//                       className="card-img-top"
//                       alt={category.name}
//                       style={{ height: '200px', objectFit: 'cover' }}
//                     />
//                     <div className="card-body">
//                       <h5 className="card-title">{category.name}</h5>
//                     </div>
//                   </div>
//                 </div>
//               ))}
//             </div>
//             <Pagination
//               page={categoriesData.number}
//               totalPages={categoriesData.totalPages}
//               onPageChange={handleCategoryPageChange}
//             />
//           </div>
//         )}

//         {view === 'products' && (
//           <div>
//             <div className="d-flex justify-content-between align-items-center mb-3">
//               <div>
//                 <button className="btn btn-secondary me-2" onClick={handleBackToCategories}>
//                   ← Back to Categories
//                 </button>
//                 {!selectedCategory && (
//                   <span className="text-muted">Viewing all products</span>
//                 )}
//                 {selectedCategory && (
//                   <span className="text-muted">Category ID: {selectedCategory}</span>
//                 )}
//               </div>
//             </div>

//             {productsData.content.length === 0 && !loading && <p>No products found.</p>}

//             <div className="product-grid-container">
//               <div className="row row-cols-1 g-4">
//                 {productsData.content.map(p => (
//                   <ProductGrid key={p.id} product={p} />
//                 ))}
//               </div>
//               <Pagination
//                 page={productsData.number}
//                 totalPages={productsData.totalPages}
//                 onPageChange={handleProductPageChange}
//               />
//             </div>
//           </div>
//         )}
//       </div>
//     </div>
//   );
// }

import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Navbar from '../components/Navbar.jsx';
import ProductGrid from '../components/ProductGrid.jsx';
import Pagination from '../components/Pagination.jsx';
import api from '../services/api.js';

export default function HomePage() {
  const navigate = useNavigate();
  const [productsData, setProductsData] = useState({ content: [], totalPages: 0, number: 0 });
  const [categoriesData, setCategoriesData] = useState({ content: [], totalPages: 0, number: 0 });
  const [suggestions, setSuggestions] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [view, setView] = useState('categories'); // 'categories' or 'products'
  const [loading, setLoading] = useState(false);

  const token = localStorage.getItem('token');
  const authHeaders = token ? { Authorization: `Bearer ${token}` } : {};

  const logout = () => {
    localStorage.removeItem('token');
    navigate('/signin');
  };

  const fetchCategories = async (page = 0) => {
    try {
      setLoading(true);
      const res = await api.get('/categories', {
        params: { page, size: 6 },
        headers: authHeaders,
      });
      setCategoriesData(res.data);
      setView('categories');
      setSelectedCategory(null);
    } catch (err) {
      if (err.response?.status === 401) logout();
    } finally {
      setLoading(false);
    }
  };

  const fetchProducts = async (page = 0, category = null, query = '') => {
    try {
      setLoading(true);
      let url;
      const params = { page, size: 6 };

      if (query) {
        url = '/products/search';
        params.keyword = query;
      } else if (category) {
        url = `/categories/${category}/products`;
      } else {
        url = '/products';
      }

      const res = await api.get(url, { params, headers: authHeaders });
      if (url.includes('/search')) {
        setProductsData({ content: res.data, totalPages: 1, number: 0 });
      } else {
        setProductsData(res.data);
      }
      setView('products');

      if ((!res.data.content || res.data.content.length === 0) && url !== '/products/search') {
        fetchSuggestions();
      } else if (res.data.length === 0 && url === '/products/search') {
        fetchSuggestions();
      }
    } catch (err) {
      if (err.response?.status === 401) logout();
    } finally {
      setLoading(false);
    }
  };

  const fetchSuggestions = async () => {
    try {
      const res = await api.get('/products', {
        params: { page: 0, size: 6 },
        headers: authHeaders,
      });
      setSuggestions(res.data.content || []);
    } catch (_) {
      // ignore
    }
  };

  useEffect(() => {
    fetchCategories(0);
  }, []);

  useEffect(() => {
    if (searchQuery.trim()) {
      setSelectedCategory(null);
      fetchProducts(0, null, searchQuery.trim());
    }
  }, [searchQuery]);

  const handleCategorySelect = categoryId => {
    setSearchQuery('');
    setSelectedCategory(categoryId);
    fetchProducts(0, categoryId, '');
  };

  const handleAllProducts = () => {
    setSearchQuery('');
    setSelectedCategory(null);
    fetchProducts(0, null, '');
  };

  const handleBackToCategories = () => {
    fetchCategories(0);
  };

  const handleCategoryPageChange = newPage => {
    if (view === 'categories') fetchCategories(newPage);
    else if (selectedCategory) fetchProducts(newPage, selectedCategory, '');
  };

  const handleProductPageChange = newPage => {
    if (searchQuery.trim()) fetchProducts(newPage, null, searchQuery.trim());
    else fetchProducts(newPage, selectedCategory, '');
  };

  return (
    <div>
      <Navbar
        onCategorySelect={handleCategorySelect}
        onAllProducts={handleAllProducts}
        onSearch={q => setSearchQuery(q)}
        onLogout={logout}
      />

      <div className="container mt-4">
        {loading && <div className="mb-3">Loading...</div>}

        {view === 'categories' && (
          <div>
            <h2 className="mb-3">Categories</h2>
            <div className="row row-cols-1 row-cols-md-3 g-4">
              {categoriesData.content.map(category => (
                <div key={category.id} className="col">
                  <div
                    className="card h-100 text-center"
                    onClick={() => handleCategorySelect(category.id)}
                    style={{ cursor: 'pointer' }}
                  >
                    <img
                      src={category.imageUrl}
                      className="card-img-top"
                      alt={category.name}
                      style={{ height: '200px', objectFit: 'cover' }}
                    />
                    <div className="card-body">
                      <h5 className="card-title">{category.name}</h5>
                    </div>
                  </div>
                </div>
              ))}
            </div>
            <Pagination
              page={categoriesData.number}
              totalPages={categoriesData.totalPages}
              onPageChange={handleCategoryPageChange}
            />
          </div>
        )}

        {view === 'products' && (
          <div>
            <div className="d-flex justify-content-between align-items-center mb-3">
              <div>
                <button className="btn btn-secondary me-2" onClick={handleBackToCategories}>
                  ← Back to Categories
                </button>
                {!selectedCategory && <span className="text-muted">Viewing all products</span>}
                {selectedCategory && <span className="text-muted">Category ID: {selectedCategory}</span>}
              </div>
              {searchQuery && <div>Searching for &ldquo;{searchQuery}&rdquo;</div>}
            </div>

            {(!productsData.content || productsData.content.length === 0) && !loading && (
              <div>
                <p>No products found.</p>
                {suggestions.length > 0 && (
                  <div>
                    <h5>Other suggestions for you</h5>
                    <div className="row row-cols-1 row-cols-md-3 g-4">
                      {suggestions.map(p => (
                        <div key={p.id} className="col">
                          <ProductGrid product={p} />
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            )}

            {productsData.content && productsData.content.length > 0 && (
              <>
                <div className="row row-cols-1 row-cols-md-3 g-4">
                  {productsData.content.map(p => (
                    <div key={p.id} className="col">
                      <ProductGrid product={p} />
                    </div>
                  ))}
                </div>
                <Pagination
                  page={productsData.number}
                  totalPages={productsData.totalPages}
                  onPageChange={handleProductPageChange}
                />
              </>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
