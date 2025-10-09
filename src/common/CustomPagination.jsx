import React, { useEffect, useState } from "react";

const CustomPagination = ({ page, count, onChange }) => {
  const [totalPages, setTotalPages] = useState(count);

  useEffect(() => {
    if (count !== totalPages) {
      setTotalPages(count);
    }
  }, [count, totalPages]);  // count veya totalPages değiştiğinde çalışacak

  const pages = Array.from({ length: totalPages }, (_, i) => i + 1);

  return (
    <div className="flex justify-center pt-8">
      <ul className="flex items-center">
        {/* Prev */}
        <li className="mx-1">
          <button
            onClick={() => onChange(page - 1)}  // `event` burada gereksizdir, sadece `value` yeterli
            disabled={page === 1}
            className="flex h-9 min-w-[36px] items-center justify-center rounded-md bg-body-color bg-opacity-[15%] px-4 text-sm text-body-color transition hover:bg-primary hover:bg-opacity-100 hover:text-white disabled:opacity-50"
          >
            Prev
          </button>
        </li>

        {/* Sayfa Numaraları */}
        {pages.map((p) => (
          <li key={p} className="mx-1">
            <button
              onClick={() => onChange(p)}  // `event` burada gereksizdir, sadece `value` yeterli
              className={`flex h-9 min-w-[36px] items-center justify-center rounded-md px-4 text-sm transition
                ${page === p
                  ? "bg-primary text-white"
                  : "bg-body-color bg-opacity-[15%] text-body-color hover:bg-primary hover:bg-opacity-100 hover:text-white"
                }`}
            >
              {p}
            </button>
          </li>
        ))}

        {/* Next */}
        <li className="mx-1">
          <button
            onClick={() => onChange(page + 1)}  // `event` burada gereksizdir, sadece `value` yeterli
            disabled={page === totalPages}
            className="flex h-9 min-w-[36px] items-center justify-center rounded-md bg-body-color bg-opacity-[15%] px-4 text-sm text-body-color transition hover:bg-primary hover:bg-opacity-100 hover:text-white disabled:opacity-50"
          >
            Next
          </button>
        </li>
      </ul>
    </div>
  );
};

export default CustomPagination;
