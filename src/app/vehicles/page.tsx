"use client";

import { useState, useEffect, useCallback } from "react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import VehicleCard from "@/components/VehicleCard";
import SearchFilter from "@/components/SearchFilter";
import { Vehicle } from "@/lib/types";

export default function VehiclesPage() {
  const [vehicles, setVehicles] = useState<Vehicle[]>([]);
  const [filtered, setFiltered] = useState<Vehicle[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("/api/vehicles")
      .then((res) => res.json())
      .then((data) => {
        setVehicles(data);
        setFiltered(data.filter((v: Vehicle) => v.status !== "sold"));
        setLoading(false);
      });
  }, []);

  const makes = [...new Set(vehicles.map((v) => v.make))];
  const bodyTypes = [...new Set(vehicles.map((v) => v.bodyType))];

  const handleFilter = useCallback(
    (filters: Record<string, string>) => {
      let result = vehicles;

      if (filters.search) {
        const q = filters.search.toLowerCase();
        result = result.filter(
          (v) =>
            v.title.toLowerCase().includes(q) ||
            v.make.toLowerCase().includes(q) ||
            v.model.toLowerCase().includes(q)
        );
      }
      if (filters.make) result = result.filter((v) => v.make === filters.make);
      if (filters.bodyType)
        result = result.filter((v) => v.bodyType === filters.bodyType);
      if (filters.fuelType)
        result = result.filter((v) => v.fuelType === filters.fuelType);
      if (filters.transmission)
        result = result.filter((v) => v.transmission === filters.transmission);
      if (filters.category)
        result = result.filter((v) => v.category === filters.category);
      if (filters.condition)
        result = result.filter((v) => v.condition === filters.condition);
      if (filters.minPrice)
        result = result.filter((v) => v.price >= Number(filters.minPrice));
      if (filters.maxPrice)
        result = result.filter((v) => v.price <= Number(filters.maxPrice));

      setFiltered(result);
    },
    [vehicles]
  );

  return (
    <>
      <Header />
      <main className="min-h-screen bg-gray-50">
        {/* Page header */}
        <div className="gradient-bg text-white py-16">
          <div className="max-w-7xl mx-auto px-4">
            <h1 className="text-4xl font-bold">Our Vehicles</h1>
            <p className="text-primary-200 mt-2 text-lg">
              Browse our complete collection of quality vehicles
            </p>
          </div>
        </div>

        <div className="max-w-7xl mx-auto px-4 -mt-8 relative z-10">
          <SearchFilter
            onFilter={handleFilter}
            makes={makes}
            bodyTypes={bodyTypes}
          />
        </div>

        <div className="max-w-7xl mx-auto px-4 py-12">
          {loading ? (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {[1, 2, 3, 4, 5, 6].map((i) => (
                <div key={i} className="card animate-pulse">
                  <div className="h-52 bg-gray-200" />
                  <div className="p-5 space-y-3">
                    <div className="h-5 bg-gray-200 rounded w-3/4" />
                    <div className="h-6 bg-gray-200 rounded w-1/2" />
                    <div className="grid grid-cols-2 gap-3">
                      <div className="h-4 bg-gray-200 rounded" />
                      <div className="h-4 bg-gray-200 rounded" />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          ) : filtered.length > 0 ? (
            <>
              <p className="text-gray-600 mb-6">
                Showing {filtered.length} vehicle
                {filtered.length !== 1 ? "s" : ""}
              </p>
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                {filtered.map((vehicle) => (
                  <VehicleCard key={vehicle.id} vehicle={vehicle} />
                ))}
              </div>
            </>
          ) : (
            <div className="text-center py-20">
              <p className="text-xl text-gray-500">
                No vehicles match your search criteria
              </p>
              <p className="text-gray-400 mt-2">
                Try adjusting your filters or search term
              </p>
            </div>
          )}
        </div>
      </main>
      <Footer />
    </>
  );
}
