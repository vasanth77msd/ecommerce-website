

// import React, { useState, useEffect } from "react";

// export default function ProductGrid({ product, onQuantityChange }) {
//   const [selectedQty, setSelectedQty] = useState(product.quantity || 1);

//   useEffect(() => {
//     setSelectedQty(product.quantity || 1);
//   }, [product.quantity]);

//   const changeQuantity = (newQty) => {
//     if (newQty < 1) return;
//     setSelectedQty(newQty);
//     if (onQuantityChange) {
//       onQuantityChange(product.id, newQty);
//     }
//   };

//   const handleInput = (e) => {
//     const val = parseInt(e.target.value, 10);
//     if (!isNaN(val) && val >= 1) {
//       changeQuantity(val);
//     }
//   };

//   return (
//     <div className="card mb-3">
//       <div className="row g-0">
//         <div className="col-md-4">
//           {product.imageUrl && (
//             <img
//               src={product.imageUrl}
//               className="img-fluid rounded-start"
//               alt={product.name}
//               style={{ objectFit: "cover", height: "100%" }}
//             />
//           )}
//         </div>
//         <div className="col-md-8">
//           <div className="card-body">
//             <h5 className="card-title">
//               {product.name} (ID: {product.id})
//             </h5>
//             <p className="card-text">{product.description}</p>
//             <p className="card-text">
//               <strong>Price:</strong> ₹{product.price}
//             </p>

//             <div className="d-flex align-items-center mb-2 gap-3">
//               <div>
//                 <label className="form-label d-block">Quantity:</label>
//                 <div className="input-group" style={{ maxWidth: 140 }}>
//                   <button
//                     type="button"
//                     className="btn btn-outline-secondary"
//                     aria-label="Decrease quantity"
//                     onClick={() => changeQuantity(selectedQty - 1)}
//                   >
//                     –
//                   </button>
//                   <input
//                     type="number"
//                     className="form-control text-center"
//                     value={selectedQty}
//                     min="1"
//                     onChange={handleInput}
//                     aria-label="Quantity"
//                   />
//                   <button
//                     type="button"
//                     className="btn btn-outline-secondary"
//                     aria-label="Increase quantity"
//                     onClick={() => changeQuantity(selectedQty + 1)}
//                   >
//                     +
//                   </button>
//                 </div>
//               </div>
//               <div className="align-self-end text-muted">
//                 In stock: {product.quantity}
//               </div>
//             </div>

//             <p className="card-text">
//               <small className="text-muted">
//                 Created: {new Date(product.createdAt).toLocaleDateString()}
//               </small>
//             </p>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// }



// src/components/ProductCard.jsx
import React, { useState, useEffect } from "react";

export default function ProductCard({ product, onQuantityChange }) {
  const [selectedQty, setSelectedQty] = useState(product.quantity || 1);

  useEffect(() => {
    setSelectedQty(product.quantity || 1);
  }, [product.quantity]);

  const changeQuantity = (newQty) => {
    if (newQty < 1) return;
    setSelectedQty(newQty);
    if (onQuantityChange) {
      onQuantityChange(product.id, newQty);
    }
  };

  const handleInput = (e) => {
    const val = parseInt(e.target.value, 10);
    if (!isNaN(val) && val >= 1) {
      changeQuantity(val);
    }
  };

  return (
    <div className="col">
      <div
        className="card h-100 position-relative overflow-hidden"
        style={{
          borderRadius: "1rem",
          transition: "transform .25s ease, box-shadow .25s ease",
          minHeight: "420px",
          display: "flex",
          flexDirection: "column",
          boxShadow: "0 8px 20px rgba(0,0,0,0.08)",
        }}
      >
        <div
          className="card-img-wrapper"
          style={{
            flex: "0 0 180px",
            overflow: "hidden",
            borderTopLeftRadius: "1rem",
            borderTopRightRadius: "1rem",
          }}
        >
          {product.imageUrl && (
            <img
              src={product.imageUrl}
              className="card-img-top"
              alt={product.name}
              style={{
                objectFit: "cover",
                width: "100%",
                height: "180px",
                transition: "transform .4s ease",
              }}
            />
          )}
        </div>

        <div className="card-body d-flex flex-column" style={{ padding: "1rem" }}>
          <h5
            className="card-title"
            style={{ fontWeight: 600, marginBottom: "0.4rem", flex: "0 0 auto" }}
          >
            {product.name}
          </h5>
          <p
            className="card-text text-truncate"
            style={{ fontSize: "0.9rem", flex: "1 1 auto", marginBottom: "0.5rem" }}
          >
            {product.description}
          </p>
          <div
            className="d-flex justify-content-between align-items-center mb-2"
            style={{ flex: "0 0 auto" }}
          >
            <div style={{ fontSize: "1.1rem", fontWeight: 700 }}>
              ₹{Number(product.price).toFixed(2)}
            </div>
            <div className="text-muted" style={{ fontSize: "0.8rem" }}>
              In stock: {product.quantity}
            </div>
          </div>

          <div
            className="d-flex align-items-center gap-2"
            style={{ flex: "0 0 auto", marginBottom: "0.5rem" }}
          >
            <div className="input-group" style={{ maxWidth: 140 }}>
              <button
                type="button"
                className="btn btn-outline-secondary"
                aria-label="Decrease quantity"
                onClick={() => changeQuantity(selectedQty - 1)}
                style={{ borderRadius: "0.375rem 0 0 0.375rem" }}
              >
                –
              </button>
              <input
                type="number"
                className="form-control text-center"
                value={selectedQty}
                min="1"
                onChange={handleInput}
                aria-label="Quantity"
                style={{
                  padding: "0.375rem",
                  borderLeft: "none",
                  borderRight: "none",
                  maxWidth: "60px",
                }}
              />
              <button
                type="button"
                className="btn btn-outline-secondary"
                aria-label="Increase quantity"
                onClick={() => changeQuantity(selectedQty + 1)}
                style={{ borderRadius: "0 0.375rem 0.375rem 0" }}
              >
                +
              </button>
            </div>
          </div>

          <div style={{ fontSize: "0.7rem", color: "#666", marginTop: "auto" }}>
            Created: {product.createdAt && new Date(product.createdAt).toLocaleDateString()}
          </div>
        </div>

        {/* Hover effects via inline style + wrapper class */}
        <style>{`
          .card:hover {
            transform: translateY(-6px) scale(1.02);
            box-shadow: 0 16px 35px rgba(0,0,0,0.15);
          }
          .card img {
            transform: scale(1);
          }
          .card:hover img {
            transform: scale(1.07);
          }
        `}</style>
      </div>
    </div>
  );
}
