"use client";

import { useState, useEffect } from "react";
import { Eye, Check, X, Clock } from "lucide-react";
import { CustomerSubmission } from "@/lib/types";

function formatPrice(price: number): string {
  if (price >= 10000000) return `PKR ${(price / 10000000).toFixed(1)} Cr`;
  if (price >= 100000) return `PKR ${(price / 100000).toFixed(1)} Lac`;
  return `PKR ${price.toLocaleString()}`;
}

export default function AdminSubmissionsPage() {
  const [submissions, setSubmissions] = useState<CustomerSubmission[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedSubmission, setSelectedSubmission] =
    useState<CustomerSubmission | null>(null);

  const fetchSubmissions = () => {
    fetch("/api/submissions")
      .then((res) => res.json())
      .then((data) => {
        setSubmissions(data);
        setLoading(false);
      });
  };

  useEffect(() => {
    fetchSubmissions();
  }, []);

  const handleStatusUpdate = async (
    id: string,
    status: CustomerSubmission["status"]
  ) => {
    await fetch("/api/submissions", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id, status }),
    });
    fetchSubmissions();
    if (selectedSubmission?.id === id) {
      setSelectedSubmission((prev) => (prev ? { ...prev, status } : null));
    }
  };

  const statusColors: Record<string, string> = {
    pending: "bg-yellow-100 text-yellow-700",
    reviewed: "bg-blue-100 text-blue-700",
    accepted: "bg-green-100 text-green-700",
    rejected: "bg-red-100 text-red-700",
  };

  return (
    <div className="p-8">
      <h1 className="text-3xl font-bold text-primary-900 mb-2">
        Customer Submissions
      </h1>
      <p className="text-gray-600 mb-8">
        Review vehicles submitted by customers for selling
      </p>

      {loading ? (
        <div className="animate-pulse space-y-4">
          {[1, 2, 3].map((i) => (
            <div key={i} className="h-20 bg-gray-200 rounded-xl" />
          ))}
        </div>
      ) : submissions.length === 0 ? (
        <div className="text-center py-20 bg-white rounded-2xl shadow-lg">
          <Clock size={48} className="mx-auto text-gray-300 mb-4" />
          <p className="text-xl text-gray-500">No submissions yet</p>
          <p className="text-gray-400 mt-1">
            Customer submissions will appear here
          </p>
        </div>
      ) : (
        <div className="grid lg:grid-cols-3 gap-8">
          {/* Submissions List */}
          <div className="lg:col-span-2">
            <div className="bg-white rounded-2xl shadow-lg overflow-hidden border border-gray-100">
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="bg-gray-50 border-b border-gray-200">
                      <th className="text-left px-6 py-4 text-sm font-semibold text-gray-600">
                        Customer
                      </th>
                      <th className="text-left px-6 py-4 text-sm font-semibold text-gray-600">
                        Vehicle
                      </th>
                      <th className="text-left px-6 py-4 text-sm font-semibold text-gray-600">
                        Price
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
                    {submissions.map((sub) => (
                      <tr
                        key={sub.id}
                        className={`border-b border-gray-100 hover:bg-gray-50 transition-colors cursor-pointer ${
                          selectedSubmission?.id === sub.id ? "bg-primary-50" : ""
                        }`}
                        onClick={() => setSelectedSubmission(sub)}
                      >
                        <td className="px-6 py-4">
                          <p className="font-medium text-primary-900 text-sm">
                            {sub.customerName}
                          </p>
                          <p className="text-xs text-gray-500">{sub.phone}</p>
                        </td>
                        <td className="px-6 py-4">
                          <p className="text-sm text-primary-900">
                            {sub.vehicleMake} {sub.vehicleModel}
                          </p>
                          <p className="text-xs text-gray-500">
                            {sub.vehicleYear}
                          </p>
                        </td>
                        <td className="px-6 py-4">
                          <span className="font-semibold text-accent-600 text-sm">
                            {formatPrice(sub.askingPrice)}
                          </span>
                        </td>
                        <td className="px-6 py-4">
                          <span
                            className={`text-xs font-semibold px-3 py-1 rounded-full ${
                              statusColors[sub.status]
                            }`}
                          >
                            {sub.status}
                          </span>
                        </td>
                        <td className="px-6 py-4 text-right">
                          <button
                            onClick={(e) => {
                              e.stopPropagation();
                              setSelectedSubmission(sub);
                            }}
                            className="p-2 rounded-lg bg-gray-100 hover:bg-gray-200 transition-colors"
                          >
                            <Eye size={16} className="text-gray-600" />
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>

          {/* Detail Panel */}
          <div>
            {selectedSubmission ? (
              <div className="bg-white rounded-2xl shadow-lg p-6 border border-gray-100 sticky top-8">
                <h3 className="font-bold text-lg text-primary-900 mb-4">
                  Submission Details
                </h3>
                <div className="space-y-3 text-sm">
                  <div>
                    <p className="text-gray-500">Customer</p>
                    <p className="font-medium">
                      {selectedSubmission.customerName}
                    </p>
                  </div>
                  <div>
                    <p className="text-gray-500">Phone</p>
                    <p className="font-medium">{selectedSubmission.phone}</p>
                  </div>
                  <div>
                    <p className="text-gray-500">Email</p>
                    <p className="font-medium">
                      {selectedSubmission.email || "Not provided"}
                    </p>
                  </div>
                  <div>
                    <p className="text-gray-500">Vehicle</p>
                    <p className="font-medium">
                      {selectedSubmission.vehicleYear}{" "}
                      {selectedSubmission.vehicleMake}{" "}
                      {selectedSubmission.vehicleModel}
                    </p>
                  </div>
                  <div>
                    <p className="text-gray-500">Asking Price</p>
                    <p className="font-bold text-accent-600">
                      {formatPrice(selectedSubmission.askingPrice)}
                    </p>
                  </div>
                  <div>
                    <p className="text-gray-500">Mileage</p>
                    <p className="font-medium">
                      {selectedSubmission.mileage.toLocaleString()} km
                    </p>
                  </div>
                  <div>
                    <p className="text-gray-500">Details</p>
                    <p className="font-medium">
                      {selectedSubmission.fuelType} &middot;{" "}
                      {selectedSubmission.transmission} &middot;{" "}
                      {selectedSubmission.color}
                    </p>
                  </div>
                  <div>
                    <p className="text-gray-500">City</p>
                    <p className="font-medium">{selectedSubmission.city}</p>
                  </div>
                  {selectedSubmission.description && (
                    <div>
                      <p className="text-gray-500">Description</p>
                      <p className="font-medium text-xs leading-relaxed">
                        {selectedSubmission.description}
                      </p>
                    </div>
                  )}
                  <div>
                    <p className="text-gray-500">Submitted</p>
                    <p className="font-medium">
                      {new Date(
                        selectedSubmission.createdAt
                      ).toLocaleDateString()}
                    </p>
                  </div>
                </div>

                {/* Images */}
                {selectedSubmission.images.length > 0 && (
                  <div className="mt-4">
                    <p className="text-gray-500 text-sm mb-2">Photos</p>
                    <div className="grid grid-cols-3 gap-2">
                      {selectedSubmission.images.map((img, i) => (
                        <img
                          key={i}
                          src={img}
                          alt={`Submission photo ${i + 1}`}
                          className="w-full h-16 object-cover rounded-lg"
                        />
                      ))}
                    </div>
                  </div>
                )}

                {/* Actions */}
                <div className="mt-6 space-y-2">
                  <button
                    onClick={() =>
                      handleStatusUpdate(selectedSubmission.id, "accepted")
                    }
                    className="w-full flex items-center justify-center gap-2 bg-green-500 text-white py-2.5 rounded-lg font-semibold hover:bg-green-600 transition-colors text-sm"
                  >
                    <Check size={16} />
                    Accept
                  </button>
                  <button
                    onClick={() =>
                      handleStatusUpdate(selectedSubmission.id, "reviewed")
                    }
                    className="w-full flex items-center justify-center gap-2 bg-blue-500 text-white py-2.5 rounded-lg font-semibold hover:bg-blue-600 transition-colors text-sm"
                  >
                    <Eye size={16} />
                    Mark Reviewed
                  </button>
                  <button
                    onClick={() =>
                      handleStatusUpdate(selectedSubmission.id, "rejected")
                    }
                    className="w-full flex items-center justify-center gap-2 bg-red-500 text-white py-2.5 rounded-lg font-semibold hover:bg-red-600 transition-colors text-sm"
                  >
                    <X size={16} />
                    Reject
                  </button>
                </div>
              </div>
            ) : (
              <div className="bg-white rounded-2xl shadow-lg p-8 border border-gray-100 text-center">
                <Eye size={32} className="mx-auto text-gray-300 mb-3" />
                <p className="text-gray-500">
                  Click on a submission to view details
                </p>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
