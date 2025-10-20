"use client";
import React from "react";
import * as XLSX from "xlsx";
import jsPDF from "jspdf";
import "jspdf-autotable";
import { useSelector } from "react-redux";

export default function ExportButtons() {
  const rows = useSelector((s) => s.data.rows);

  const handleExportExcel = () => {
    const worksheet = XLSX.utils.json_to_sheet(rows);
    const workbook = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(workbook, worksheet, "Table Data");
    XLSX.writeFile(workbook, "table-data.xlsx");
  };

  const handleExportPDF = () => {
    const doc = new jsPDF();
    doc.text("Table Data", 14, 10);
    doc.autoTable({
      startY: 20,
      head: [["ID", "Name", "Email", "Sales", "Date"]],
      body: rows.map((r) => [r.id, r.name, r.email, r.sales, r.date]),
    });
    doc.save("table-data.pdf");
  };

  return (
    <div className="flex gap-3">
      <button
        onClick={handleExportExcel}
        className="bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-lg text-sm font-medium"
      >
        Export Excel
      </button>
      <button
        onClick={handleExportPDF}
        className="bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2 rounded-lg text-sm font-medium"
      >
        Export PDF
      </button>
    </div>
  );
}
