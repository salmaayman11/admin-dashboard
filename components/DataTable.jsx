"use client";
import React, { useEffect, useMemo } from "react";
import { useDispatch, useSelector } from "react-redux";
import { setRows, setFilter, setSort, setPage } from "@/store/slices/dataSlice";
import ExportButtons from "./ExportButtons";

const DataTable = () => {
  const dispatch = useDispatch();
  const { rows, filter, sort, page, pageSize } = useSelector(
    (state) => state.data
  );

  useEffect(() => {
    async function fetchData() {
      const res = await fetch("/data/data.json");
      const json = await res.json();
      dispatch(setRows(json));
    }
    fetchData();
  }, [dispatch]);

  const filteredRows = useMemo(() => {
    return rows.filter((row) =>
      Object.values(row).some((value) =>
        String(value).toLowerCase().includes(filter.toLowerCase())
      )
    );
  }, [rows, filter]);

  const sortedRows = useMemo(() => {
    const sorted = [...filteredRows].sort((a, b) => {
      const field = sort.field;
      const dir = sort.direction === "asc" ? 1 : -1;
      if (a[field] < b[field]) return -1 * dir;
      if (a[field] > b[field]) return 1 * dir;
      return 0;
    });
    return sorted;
  }, [filteredRows, sort]);

  const startIndex = (page - 1) * pageSize;
  const currentRows = sortedRows.slice(startIndex, startIndex + pageSize);
  const totalPages = Math.ceil(sortedRows.length / pageSize);

  const handleSort = (field) => dispatch(setSort({ field }));
  const handleFilter = (e) => dispatch(setFilter(e.target.value));
  const handlePageChange = (newPage) => dispatch(setPage(newPage));

  return (
    <div className="p-4 sm:p-6 bg-white shadow rounded-b-lg border w-full">
     
      <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-3 mb-6">
        <h2 className="text-xl sm:text-2xl font-semibold text-gray-900">
          User Data
        </h2>

        <div className="flex flex-col sm:flex-row gap-3 w-full sm:w-auto">
          <input
            type="text"
            value={filter}
            onChange={handleFilter}
            placeholder="Search..."
            className="border border-gray-300 rounded-lg px-3 py-2 text-sm w-full sm:w-48 text-gray-800 placeholder-gray-500 focus:ring-2 focus:ring-indigo-400 outline-none"
          />
          <ExportButtons />
        </div>
      </div>

      <div className="hidden sm:block overflow-x-auto">
        <table className="min-w-full border border-gray-300 rounded-lg text-sm sm:text-base">
          <thead className="bg-gray-100 text-gray-900 font-semibold">
            <tr>
              {["id", "name", "email", "sales", "date"].map((col) => (
                <th
                  key={col}
                  onClick={() => handleSort(col)}
                  className="px-3 sm:px-4 py-3 cursor-pointer text-left hover:text-indigo-600 transition select-none"
                >
                  {col.toUpperCase()}{" "}
                  {sort.field === col &&
                    (sort.direction === "asc" ? "▲" : "▼")}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="text-gray-800">
            {currentRows.length > 0 ? (
              currentRows.map((row) => (
                <tr
                  key={row.id}
                  className="border-t border-gray-200 hover:bg-gray-50"
                >
                  <td className="px-3 sm:px-4 py-3">{row.id}</td>
                  <td className="px-3 sm:px-4 py-3">{row.name}</td>
                  <td className="px-3 sm:px-4 py-3">{row.email}</td>
                  <td className="px-3 sm:px-4 py-3">{row.sales}</td>
                  <td className="px-3 sm:px-4 py-3">{row.date}</td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="5" className="text-center py-6 text-gray-600">
                  No data found.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      <div className="block sm:hidden space-y-4">
        {currentRows.length > 0 ? (
          currentRows.map((row) => (
            <div
              key={row.id}
              className="border border-gray-200 rounded-lg p-4 shadow-sm bg-gray-50"
            >
              <p className="text-gray-900 font-semibold">
                {row.name} <span className="text-gray-500 text-sm">#{row.id}</span>
              </p>
              <p className="text-gray-700 text-sm">{row.email}</p>
              <div className="flex justify-between text-sm text-gray-600 mt-2">
                <span>Sales: {row.sales}</span>
                <span>Date: {row.date}</span>
              </div>
            </div>
          ))
        ) : (
          <p className="text-center text-gray-600 py-4">No data found.</p>
        )}
      </div>

      <div className="flex flex-col sm:flex-row justify-center sm:justify-between items-center mt-6 gap-3 text-gray-800">
        <button
          onClick={() => handlePageChange(Math.max(1, page - 1))}
          disabled={page === 1}
          className="px-3 py-1 text-sm border border-gray-300 rounded-lg disabled:opacity-50 hover:bg-gray-100 transition"
        >
          Prev
        </button>
        <span className="text-sm font-medium">
          Page {page} of {totalPages}
        </span>
        <button
          onClick={() => handlePageChange(Math.min(totalPages, page + 1))}
          disabled={page === totalPages}
          className="px-3 py-1 text-sm border border-gray-300 rounded-lg disabled:opacity-50 hover:bg-gray-100 transition"
        >
          Next
        </button>
      </div>
    </div>
  );
};

export default DataTable;
