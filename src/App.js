import React, { useEffect, useState } from "react";
import { useDashboard } from "./DashboardContext";
import {
  LineChart, Line, BarChart, Bar,
  XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer
} from "recharts";

const chartData = [
  { name: "Jan", users: 400, revenue: 2400 },
  { name: "Feb", users: 300, revenue: 1398 },
  { name: "Mar", users: 200, revenue: 9800 },
  { name: "Apr", users: 278, revenue: 3908 },
  { name: "May", users: 189, revenue: 4800 },
  { name: "Jun", users: 239, revenue: 3800 },
  { name: "Jul", users: 349, revenue: 4300 },
  { name: "Aug", users: 400, revenue: 5200 },
  { name: "Sep", users: 300, revenue: 4100 },
  { name: "Oct", users: 450, revenue: 6100 },
  { name: "Nov", users: 500, revenue: 7000 },
  { name: "Dec", users: 600, revenue: 8000 },
];

function App() {
  const { darkMode, setDarkMode, users } = useDashboard();
  const [search, setSearch] = useState("");
  const [sortConfig, setSortConfig] = useState({ key: "id", direction: "ascending" });
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 5; // Show 5 users per page

  // Dark mode & body background
  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add("dark");
      document.body.style.backgroundColor = "#1F2937";
    } else {
      document.documentElement.classList.remove("dark");
      document.body.style.backgroundColor = "#368f6aff";
    }
  }, [darkMode]);

  // Filter users by search
  const filteredUsers = users.filter(
    (u) =>
      u.name.toLowerCase().includes(search.toLowerCase()) ||
      u.email.toLowerCase().includes(search.toLowerCase()) ||
      u.role.toLowerCase().includes(search.toLowerCase())
  );

  // Sort users
  const sortedUsers = [...filteredUsers].sort((a, b) => {
    if (!sortConfig.key) return 0;
    const valA = a[sortConfig.key];
    const valB = b[sortConfig.key];
    if (typeof valA === "string") {
      return sortConfig.direction === "ascending"
        ? valA.localeCompare(valB)
        : valB.localeCompare(valA);
    } else {
      return sortConfig.direction === "ascending"
        ? valA - valB
        : valB - valA;
    }
  });

  // Pagination
  const totalPages = Math.ceil(sortedUsers.length / itemsPerPage);
  const paginatedUsers = sortedUsers.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  // Handle column sort click
  const handleSort = (key) => {
    let direction = "ascending";
    if (sortConfig.key === key && sortConfig.direction === "ascending") {
      direction = "descending";
    }
    setSortConfig({ key, direction });
  };

  return (
    <div className={`min-h-screen ${darkMode ? "text-white" : "text-black"}`}>
      
      {/* Header */}
      <header className="flex justify-between items-center p-4 bg-blue-600 text-white">
        <h1 className="text-xl font-bold">Admin Dashboard 📊</h1>
        <button
          onClick={() => setDarkMode(!darkMode)}
          className="bg-gray-800 px-4 py-2 rounded"
        >
          {darkMode ? "Light Mode" : "Dark Mode"}
        </button>
      </header>

      {/* Main */}
      <main className="p-4 grid grid-cols-1 md:grid-cols-2 gap-4">

        {/* User List */}
        <div className="bg-white dark:bg-gray-800 p-4 rounded shadow overflow-x-auto">
          <h2 className="text-lg font-semibold mb-3">User List</h2>

          {/* Search Input */}
          <input
            type="text"
            placeholder="Search by name, email or role..."
            value={search}
            onChange={(e) => {
              setSearch(e.target.value);
              setCurrentPage(1); // reset to first page when searching
            }}
            className="mb-3 w-full px-4 py-2 border rounded focus:outline-none focus:ring-2 focus:ring-blue-500 dark:bg-gray-700 dark:border-gray-600 dark:text-white"
          />

          {/* Table */}
          <table className="w-full min-w-[500px] table-auto border border-gray-300 dark:border-gray-700">
            <thead className="bg-gray-200 dark:bg-gray-700">
              <tr>
                {["id", "name", "email", "role"].map((col) => (
                  <th
                    key={col}
                    onClick={() => handleSort(col)}
                    className="px-4 py-2 border-b border-gray-300 dark:border-gray-600 text-left cursor-pointer"
                  >
                    {col.toUpperCase()}{" "}
                    {sortConfig.key === col ? (sortConfig.direction === "ascending" ? "▲" : "▼") : ""}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {paginatedUsers.map((u, index) => (
                <tr
                  key={u.id}
                  className={index % 2 === 0 ? "bg-gray-50 dark:bg-gray-700" : ""}
                >
                  <td className="px-4 py-2 border-b border-gray-300 dark:border-gray-600">{u.id}</td>
                  <td className="px-4 py-2 border-b border-gray-300 dark:border-gray-600">{u.name}</td>
                  <td className="px-4 py-2 border-b border-gray-300 dark:border-gray-600">{u.email}</td>
                  <td className="px-4 py-2 border-b border-gray-300 dark:border-gray-600">{u.role}</td>
                </tr>
              ))}
            </tbody>
          </table>

          {/* Pagination Controls */}
          <div className="flex justify-center mt-3 gap-2">
            <button
              disabled={currentPage === 1}
              onClick={() => setCurrentPage((prev) => prev - 1)}
              className="px-3 py-1 rounded border border-gray-400 dark:border-gray-600 disabled:opacity-50"
            >
              Previous
            </button>
            {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
              <button
                key={page}
                onClick={() => setCurrentPage(page)}
                className={`px-3 py-1 rounded border border-gray-400 dark:border-gray-600 ${
                  currentPage === page ? "bg-blue-500 text-white" : ""
                }`}
              >
                {page}
              </button>
            ))}
            <button
              disabled={currentPage === totalPages}
              onClick={() => setCurrentPage((prev) => prev + 1)}
              className="px-3 py-1 rounded border border-gray-400 dark:border-gray-600 disabled:opacity-50"
            >
              Next
            </button>
          </div>
        </div>

        {/* Charts */}
        <div className="bg-white dark:bg-gray-800 p-4 rounded shadow">
          <h2 className="text-lg font-semibold mb-3">Analytics</h2>

          <ResponsiveContainer width="100%" height={200}>
            <LineChart data={chartData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="name" />
              <YAxis />
              <Tooltip />
              <Legend />
              <Line dataKey="users" stroke="#8884d8" />
            </LineChart>
          </ResponsiveContainer>

          <ResponsiveContainer width="100%" height={200}>
            <BarChart data={chartData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="name" />
              <YAxis />
              <Tooltip />
              <Legend />
              <Bar dataKey="revenue" fill="#82ca9d" />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </main>
    </div>
  );
}

export default App;
