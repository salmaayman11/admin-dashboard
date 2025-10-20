"use client";
import React from "react";
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid,
} from "recharts";
import { useSelector } from "react-redux";

export default function SalesOverviewChart() {
  const rows = useSelector((state) => state.data.rows);

  const chartData =
    rows.length > 0
      ? Object.entries(
          rows.reduce((acc, item) => {
            acc[item.date] = (acc[item.date] || 0) + item.sales;
            return acc;
          }, {})
        ).map(([date, sales]) => ({ date, sales }))
      : [{ date: "No data", sales: 0 }];

  return (
    <div className="bg-white rounded-t-xl shadow-md w-full p-4 sm:p-6 md:p-8">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-4 gap-2 sm:gap-0">
        <h3 className="text-base sm:text-lg md:text-xl font-semibold text-gray-800 text-center sm:text-left">
          Sales Overview
        </h3>
      </div>

      <div className="h-56 sm:h-64 md:h-80 w-full">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart
            data={chartData}
            margin={{ top: 10, right: 20, left: -10, bottom: 0 }}
          >
            <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
            <XAxis
              dataKey="date"
              tick={{ fontSize: 11, fill: "#6b7280" }}
              interval="preserveStartEnd"
            />
            <YAxis tick={{ fontSize: 11, fill: "#6b7280" }} />
            <Tooltip
              contentStyle={{
                backgroundColor: "white",
                border: "1px solid #e5e7eb",
                borderRadius: "8px",
                padding: "8px",
              }}
              labelStyle={{ color: "#111827", fontWeight: "500" }}
            />
            <Area
              type="monotone"
              dataKey="sales"
              stroke="#4f46e5"
              strokeWidth={2}
              fill="#c7d2fe"
              fillOpacity={0.4}
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
