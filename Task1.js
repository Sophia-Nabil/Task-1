import React from 'react';

// Mock Data representing a project dashboard or product
list
const ITEMS_DATA = [
{ id: 1, name: "Alpha Analytics Dashboard", category:
"Management", status: "Active" },
{ id: 2, name: "Beta Mobile Payment Gateway", category:
"Finance", status: "Pending" },
{ id: 3, name: "Gamma Cloud Storage Sync", category:
"Infrastructure", status: "Active" },
{ id: 4, name: "Delta AI Image Generator", category:
"Design", status: "Archived" },
{ id: 5, name: "Epsilon CRM Integrator", category:
"Management", status: "Active" },
];

{
    // ture code 
    import React, { useState, useMemo, useCallback } from "react"; 

// Mock Data
const ITEMS_DATA = [
  {
    id: 1,
    name: "Alpha Analytics Dashboard",
    category: "Management",
    status: "Active",
  },
  {
    id: 2,
    name: "Beta Mobile Payment Gateway",
    category: "Finance",
    status: "Pending",
  },
  {
    id: 3,
    name: "Gamma Cloud Storage Sync",
    category: "Infrastructure",
    status: "Active",
  },
  {
    id: 4,
    name: "Delta AI Image Generator",
    category: "Design",
    status: "Archived",
  },
  {
    id: 5,
    name: "Epsilon CRM Integrator",
    category: "Management",
    status: "Active",
  },
];

export default function ItemDashboard() { 
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");

  const categories = [
    "All",
    ...new Set(ITEMS_DATA.map((item) => item.category)),
  ];

  // Optimized filtering
  const filteredItems = useMemo(() => {
    return ITEMS_DATA.filter((item) => {
      const matchesSearch = item.name
        .toLowerCase()
        .includes(search.toLowerCase());

      const matchesCategory =
        category === "All" || item.category === category;

      return matchesSearch && matchesCategory;
    });
  }, [search, category]);

  const handleSearch = useCallback((e) => {
    setSearch(e.target.value);
  }, []);

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-3xl font-bold mb-6">
          Project Repository Dashboard
        </h2>

        {/* Filters */}
        <div className="flex flex-col md:flex-row gap-4 mb-8">
          <input
            type="text"
            placeholder="Search projects..."
            value={search}
            onChange={handleSearch}
            className="flex-1 p-3 border rounded-xl shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
          />

          <select
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            className="p-3 border rounded-xl shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            {categories.map((cat) => (
              <option key={cat}>{cat}</option>
            ))}
          </select>
        </div>

        {/* Responsive Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredItems.map((item) => (
            <div
              key={item.id}
              className="bg-white rounded-2xl shadow-md p-5 hover:shadow-lg transition"
            >
              <h3 className="text-xl font-semibold mb-3">{item.name}</h3>

              <p className="mb-2">
                <strong>Category:</strong> {item.category}
              </p>

              <p>
                <strong>Status:</strong>{" "}
                <span
                  className={`font-medium ${
                    item.status === "Active"
                      ? "text-green-600"
                      : item.status === "Pending"
                      ? "text-yellow-600"
                      : "text-red-500"
                  }`}
                >
                  {item.status}
                </span>
              </p>
            </div>
          ))}
        </div>

        {/* Empty State */}
        {filteredItems.length === 0 && (
          <p className="text-center mt-10 text-gray-500">
            No matching projects found.
          </p>
        )}
      </div>
    </div>
  );
}
}