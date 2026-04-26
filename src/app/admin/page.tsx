import { Car, Inbox, DollarSign, TrendingUp } from "lucide-react";
import StatsCard from "@/components/StatsCard";
import Link from "next/link";
import { getVehicles, getSubmissions } from "@/lib/data";

export const dynamic = "force-dynamic";

export default function AdminDashboard() {
  const vehicles = getVehicles();
  const submissions = getSubmissions();

  const availableCount = vehicles.filter((v) => v.status === "available").length;
  const soldCount = vehicles.filter((v) => v.status === "sold").length;
  const pendingSubmissions = submissions.filter(
    (s) => s.status === "pending"
  ).length;
  const totalValue = vehicles
    .filter((v) => v.status === "available")
    .reduce((sum, v) => sum + v.price, 0);

  return (
    <div className="p-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-primary-900">Dashboard</h1>
        <p className="text-gray-600 mt-1">
          Welcome to 4P&apos;s Car Dealer Admin Panel
        </p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
        <StatsCard
          title="Available Vehicles"
          value={availableCount}
          subtitle="Currently in inventory"
          icon={Car}
          color="bg-blue-500"
        />
        <StatsCard
          title="Sold Vehicles"
          value={soldCount}
          subtitle="Successfully sold"
          icon={TrendingUp}
          color="bg-green-500"
        />
        <StatsCard
          title="Pending Submissions"
          value={pendingSubmissions}
          subtitle="Awaiting review"
          icon={Inbox}
          color="bg-orange-500"
        />
        <StatsCard
          title="Inventory Value"
          value={`${(totalValue / 10000000).toFixed(1)} Cr`}
          subtitle="Total available stock value"
          icon={DollarSign}
          color="bg-purple-500"
        />
      </div>

      {/* Quick Actions */}
      <div className="grid md:grid-cols-2 gap-6 mb-10">
        <div className="bg-white rounded-2xl shadow-lg p-6 border border-gray-100">
          <h2 className="text-xl font-bold text-primary-900 mb-4">
            Quick Actions
          </h2>
          <div className="space-y-3">
            <Link
              href="/admin/vehicles/add"
              className="block p-4 rounded-xl bg-primary-50 hover:bg-primary-100 transition-colors"
            >
              <p className="font-semibold text-primary-900">
                Add New Vehicle
              </p>
              <p className="text-sm text-gray-600">
                Add a new vehicle to your inventory
              </p>
            </Link>
            <Link
              href="/admin/submissions"
              className="block p-4 rounded-xl bg-orange-50 hover:bg-orange-100 transition-colors"
            >
              <p className="font-semibold text-primary-900">
                Review Submissions ({pendingSubmissions} pending)
              </p>
              <p className="text-sm text-gray-600">
                Review customer vehicle submissions
              </p>
            </Link>
            <Link
              href="/admin/vehicles"
              className="block p-4 rounded-xl bg-green-50 hover:bg-green-100 transition-colors"
            >
              <p className="font-semibold text-primary-900">
                Manage Vehicles
              </p>
              <p className="text-sm text-gray-600">
                Edit, update status, or remove vehicles
              </p>
            </Link>
          </div>
        </div>

        {/* Recent Vehicles */}
        <div className="bg-white rounded-2xl shadow-lg p-6 border border-gray-100">
          <h2 className="text-xl font-bold text-primary-900 mb-4">
            Recent Vehicles
          </h2>
          <div className="space-y-3">
            {vehicles.slice(0, 4).map((v) => (
              <div
                key={v.id}
                className="flex items-center justify-between p-3 rounded-lg bg-gray-50"
              >
                <div>
                  <p className="font-medium text-primary-900 text-sm">
                    {v.title}
                  </p>
                  <p className="text-xs text-gray-500">
                    {v.make} &middot; {v.year}
                  </p>
                </div>
                <span
                  className={`text-xs font-semibold px-2 py-1 rounded-full ${
                    v.status === "available"
                      ? "bg-green-100 text-green-700"
                      : v.status === "sold"
                      ? "bg-red-100 text-red-700"
                      : "bg-yellow-100 text-yellow-700"
                  }`}
                >
                  {v.status}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
