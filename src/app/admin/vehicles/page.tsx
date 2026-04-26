"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { Plus, Edit, Trash2, Eye } from "lucide-react";
import { Vehicle } from "@/lib/types";

function formatPrice(price: number): string {
  if (price >= 10000000) return `PKR ${(price / 10000000).toFixed(1)} Cr`;
  if (price >= 100000) return `PKR ${(price / 100000).toFixed(1)} Lac`;
  return `PKR ${price.toLocaleString()}`;
}

export default function AdminVehiclesPage() {
  const [vehicles, setVehicles] = useState<Vehicle[]>([]);
  const [loading, setLoading] = useState(true);

  const fetchVehicles = () => {
    fetch("/api/vehicles")
      .then((res) => res.json())
      .then((data) => {
        setVehicles(data);
        setLoading(false);
      });
  };

  useEffect(() => {
    fetchVehicles();
  }, []);

  const handleDelete = async (id: string) => {
    if (!confirm("Are you sure you want to delete this vehicle?")) return;
    await fetch(`/api/vehicles/${id}`, { method: "DELETE" });
    fetchVehicles();
  };

  const handleStatusChange = async (id: string, status: string) => {
    await fetch(`/api/vehicles/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ status }),
    });
    fetchVehicles();
  };

  return (
    <div className="p-8">
      <div className="flex justify-between items-center mb-8">
        <div>
          <h1 className="text-3xl font-bold text-primary-900">
            Manage Vehicles
          </h1>
          <p className="text-gray-600 mt-1">
            {vehicles.length} vehicles in inventory
          </p>
        </div>
        <Link
          href="/admin/vehicles/add"
          className="btn-primary flex items-center gap-2"
        >
          <Plus size={18} />
          Add Vehicle
        </Link>
      </div>

      {loading ? (
        <div className="animate-pulse space-y-4">
          {[1, 2, 3].map((i) => (
            <div key={i} className="h-20 bg-gray-200 rounded-xl" />
          ))}
        </div>
      ) : (
        <div className="bg-white rounded-2xl shadow-lg overflow-hidden border border-gray-100">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="bg-gray-50 border-b border-gray-200">
                  <th className="text-left px-6 py-4 text-sm font-semibold text-gray-600">
                    Vehicle
                  </th>
                  <th className="text-left px-6 py-4 text-sm font-semibold text-gray-600">
                    Price
                  </th>
                  <th className="text-left px-6 py-4 text-sm font-semibold text-gray-600">
                    Category
                  </th>
                  <th className="text-left px-6 py-4 text-sm font-semibold text-gray-600">
                    Status
                  </th>
                  <th className="text-right px-6 py-4 text-sm font-semibold text-gray-600">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody>
                {vehicles.map((vehicle) => (
                  <tr
                    key={vehicle.id}
                    className="border-b border-gray-100 hover:bg-gray-50 transition-colors"
                  >
                    <td className="px-6 py-4">
                      <div>
                        <p className="font-semibold text-primary-900">
                          {vehicle.title}
                        </p>
                        <p className="text-sm text-gray-500">
                          {vehicle.year} &middot; {vehicle.mileage.toLocaleString()} km &middot;{" "}
                          {vehicle.fuelType}
                        </p>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <span className="font-semibold text-accent-600">
                        {formatPrice(vehicle.price)}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      <span className="capitalize text-sm bg-primary-50 text-primary-700 px-3 py-1 rounded-full">
                        {vehicle.category}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      <select
                        value={vehicle.status}
                        onChange={(e) =>
                          handleStatusChange(vehicle.id, e.target.value)
                        }
                        className={`text-xs font-semibold px-3 py-1.5 rounded-full border-0 cursor-pointer ${
                          vehicle.status === "available"
                            ? "bg-green-100 text-green-700"
                            : vehicle.status === "sold"
                            ? "bg-red-100 text-red-700"
                            : "bg-yellow-100 text-yellow-700"
                        }`}
                      >
                        <option value="available">Available</option>
                        <option value="sold">Sold</option>
                        <option value="reserved">Reserved</option>
                      </select>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex justify-end gap-2">
                        <Link
                          href={`/vehicles/${vehicle.id}`}
                          target="_blank"
                          className="p-2 rounded-lg bg-gray-100 hover:bg-gray-200 transition-colors"
                          title="View"
                        >
                          <Eye size={16} className="text-gray-600" />
                        </Link>
                        <Link
                          href={`/admin/vehicles/${vehicle.id}/edit`}
                          className="p-2 rounded-lg bg-primary-50 hover:bg-primary-100 transition-colors"
                          title="Edit"
                        >
                          <Edit size={16} className="text-primary-600" />
                        </Link>
                        <button
                          onClick={() => handleDelete(vehicle.id)}
                          className="p-2 rounded-lg bg-red-50 hover:bg-red-100 transition-colors"
                          title="Delete"
                        >
                          <Trash2 size={16} className="text-red-600" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}
