"use client";

import { useState } from "react";
import { Search, SlidersHorizontal, X } from "lucide-react";

interface FilterProps {
  onFilter: (filters: Record<string, string>) => void;
  makes: string[];
  bodyTypes: string[];
}

export default function SearchFilter({
  onFilter,
  makes,
  bodyTypes,
}: FilterProps) {
  const [showFilters, setShowFilters] = useState(false);
  const [filters, setFilters] = useState<Record<string, string>>({
    search: "",
    make: "",
    bodyType: "",
    fuelType: "",
    transmission: "",
    minPrice: "",
    maxPrice: "",
    category: "",
    condition: "",
  });

  const handleChange = (key: string, value: string) => {
    const updated = { ...filters, [key]: value };
    setFilters(updated);
    onFilter(updated);
  };

  const clearFilters = () => {
    const cleared: Record<string, string> = {};
    Object.keys(filters).forEach((k) => (cleared[k] = ""));
    setFilters(cleared);
    onFilter(cleared);
  };

  const activeCount = Object.values(filters).filter((v) => v).length;

  return (
    <div className="bg-white rounded-2xl shadow-lg p-6 border border-gray-100">
      {/* Search bar */}
      <div className="flex gap-3">
        <div className="flex-1 relative">
          <Search
            className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
            size={20}
          />
          <input
            type="text"
            placeholder="Search vehicles by name, make, or model..."
            className="input-field pl-12"
            value={filters.search}
            onChange={(e) => handleChange("search", e.target.value)}
          />
        </div>
        <button
          onClick={() => setShowFilters(!showFilters)}
          className={`flex items-center gap-2 px-5 py-3 rounded-lg font-medium transition-all ${
            showFilters
              ? "bg-primary-600 text-white"
              : "bg-gray-100 text-gray-700 hover:bg-gray-200"
          }`}
        >
          <SlidersHorizontal size={18} />
          Filters
          {activeCount > 0 && (
            <span className="bg-accent-500 text-white text-xs w-5 h-5 rounded-full flex items-center justify-center">
              {activeCount}
            </span>
          )}
        </button>
      </div>

      {/* Filter panel */}
      {showFilters && (
        <div className="mt-4 pt-4 border-t border-gray-100">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <select
              className="input-field"
              value={filters.make}
              onChange={(e) => handleChange("make", e.target.value)}
            >
              <option value="">All Makes</option>
              {makes.map((m) => (
                <option key={m} value={m}>
                  {m}
                </option>
              ))}
            </select>

            <select
              className="input-field"
              value={filters.bodyType}
              onChange={(e) => handleChange("bodyType", e.target.value)}
            >
              <option value="">All Body Types</option>
              {bodyTypes.map((b) => (
                <option key={b} value={b}>
                  {b}
                </option>
              ))}
            </select>

            <select
              className="input-field"
              value={filters.fuelType}
              onChange={(e) => handleChange("fuelType", e.target.value)}
            >
              <option value="">All Fuel Types</option>
              <option value="Petrol">Petrol</option>
              <option value="Diesel">Diesel</option>
              <option value="Hybrid">Hybrid</option>
              <option value="Electric">Electric</option>
              <option value="CNG">CNG</option>
            </select>

            <select
              className="input-field"
              value={filters.transmission}
              onChange={(e) => handleChange("transmission", e.target.value)}
            >
              <option value="">All Transmissions</option>
              <option value="Automatic">Automatic</option>
              <option value="Manual">Manual</option>
              <option value="CVT">CVT</option>
              <option value="AGS">AGS</option>
            </select>

            <select
              className="input-field"
              value={filters.category}
              onChange={(e) => handleChange("category", e.target.value)}
            >
              <option value="">All Categories</option>
              <option value="local">Local</option>
              <option value="import">Imported</option>
              <option value="export">For Export</option>
            </select>

            <select
              className="input-field"
              value={filters.condition}
              onChange={(e) => handleChange("condition", e.target.value)}
            >
              <option value="">All Conditions</option>
              <option value="New">New</option>
              <option value="Used">Used</option>
              <option value="Certified Pre-Owned">Certified Pre-Owned</option>
            </select>

            <input
              type="number"
              placeholder="Min Price (PKR)"
              className="input-field"
              value={filters.minPrice}
              onChange={(e) => handleChange("minPrice", e.target.value)}
            />

            <input
              type="number"
              placeholder="Max Price (PKR)"
              className="input-field"
              value={filters.maxPrice}
              onChange={(e) => handleChange("maxPrice", e.target.value)}
            />
          </div>

          <div className="mt-4 flex justify-end">
            <button
              onClick={clearFilters}
              className="flex items-center gap-1 text-sm text-gray-500 hover:text-red-500 transition-colors"
            >
              <X size={14} />
              Clear All Filters
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
