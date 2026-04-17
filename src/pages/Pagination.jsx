import React from "react";
import "./pagination.css";

function Pagination({ page, totalPages, onNext, onPrev, onPageChange }) {
  const getPageNumbers = () => {
    const pages = [];

    let start = Math.max(2, page - 1);
    let end = Math.min(totalPages - 1, page + 1);

    pages.push(1);

    if (start > 2) {
      pages.push("start-ellipsis");
    }

    for (let i = start; i <= end; i++) {
      pages.push(i);
    }

    if (end < totalPages - 1) {
      pages.push("end-ellipsis");
    }

    if (totalPages > 1) {
      pages.push(totalPages);
    }

    return pages;
  };

  return (
    <div className="pagination">
      <button
        className="page-btn nav-btn"
        onClick={onPrev}
        disabled={page === 1}
      >
        Prev
      </button>

      {getPageNumbers().map((num, index) => {
        if (num === "start-ellipsis" || num === "end-ellipsis") {
          return (
            <span key={index} className="dots">
              ...
            </span>
          );
        }

        return (
          <button
            key={num}
            className={`page-btn ${page === num ? "active" : ""}`}
            onClick={() => onPageChange(num)}
          >
            {num}
          </button>
        );
      })}

      <button
        className="page-btn nav-btn"
        onClick={onNext}
        disabled={page === totalPages}
      >
        Next
      </button>
    </div>
  );
}

export default Pagination;
