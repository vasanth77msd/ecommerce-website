// frontend/src/components/Pagination.jsx
import React from 'react';

export default function Pagination({ page, totalPages, onPageChange }) {
  return (
    <nav>
      <ul className="pagination">
        <li className={`page-item ${page === 0 ? 'disabled' : ''}`}>
          <button className="page-link" onClick={() => onPageChange(page - 1)}>
            Previous
          </button>
        </li>
        {Array.from({ length: totalPages }).map((_, idx) => (
          <li key={idx} className={`page-item ${page === idx ? 'active' : ''}`}>
            <button className="page-link" onClick={() => onPageChange(idx)}>
              {idx + 1}
            </button>
          </li>
        ))}
        <li className={`page-item ${page + 1 >= totalPages ? 'disabled' : ''}`}>
          <button className="page-link" onClick={() => onPageChange(page + 1)}>
            Next
          </button>
        </li>
      </ul>
    </nav>
  );
}
