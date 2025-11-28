import React, { useState } from 'react';
import PropTypes from 'prop-types';
import './Pagination.css';

export default function Pagination({ currentPage, totalPages, onPrev, onNext, onPage }) {
  const [jump, setJump] = useState('');

  const handleFirst = () => onPage(1);
  const handleLast = () => onPage(totalPages);

  function handleJumpSubmit(e) {
    e.preventDefault();
    const num = Number(jump);
    if (!Number.isNaN(num)) {
      onPage(Math.max(1, Math.min(totalPages, num)));
      setJump('');
    }
  }

  return (
    <div className="pagination">
      <div className="pagination-group">
        <button onClick={handleFirst} disabled={currentPage === 1}>
          First
        </button>
        <button onClick={onPrev} disabled={currentPage <= 1}>
          Previous
        </button>
      </div>

      <div className="pagination-numbers">
        {Array.from({ length: totalPages }, (_, i) => (
          <button
            key={i}
            className={`page-btn ${currentPage === i + 1 ? 'active' : ''}`}
            onClick={() => onPage(i + 1)}
            aria-current={currentPage === i + 1 ? 'page' : undefined}
          >
            {i + 1}
          </button>
        ))}
      </div>

      <div className="pagination-group">
        <button onClick={onNext} disabled={currentPage >= totalPages}>
          Next
        </button>
        <button onClick={handleLast} disabled={currentPage === totalPages}>
          Last
        </button>
      </div>

      <div className="page-info">Page {currentPage} of {totalPages}</div>

      <form onSubmit={handleJumpSubmit} className="jump-to-page">
        <label htmlFor="jump">Go to page:</label>
        <input id="jump" value={jump} onChange={(e) => setJump(e.target.value)} placeholder="#" />
        <button type="submit">Go</button>
      </form>
    </div>
  );
}

Pagination.propTypes = {
  currentPage: PropTypes.number.isRequired,
  totalPages: PropTypes.number.isRequired,
  onPrev: PropTypes.func.isRequired,
  onNext: PropTypes.func.isRequired,
  onPage: PropTypes.func.isRequired,
};
