import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  Calendar,
  Fuel,
  Gauge,
  Settings,
  MapPin,
  Phone,
  MessageCircle,
  Check,
  Car,
} from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ImageGallery from "@/components/ImageGallery";
import { getVehicleById, getVehicles } from "@/lib/data";

export const dynamic = "force-dynamic";

function formatPrice(price: number): string {
  if (price >= 10000000) {
    return `PKR ${(price / 10000000).toFixed(1)} Crore`;
  }
  if (price >= 100000) {
    return `PKR ${(price / 100000).toFixed(1)} Lac`;
  }
  return `PKR ${price.toLocaleString()}`;
}

export default async function VehicleDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const vehicle = getVehicleById(id);

  if (!vehicle) {
    notFound();
  }

  const allVehicles = getVehicles();
  const relatedVehicles = allVehicles
    .filter(
      (v) =>
        v.id !== vehicle.id &&
        v.status === "available" &&
        (v.make === vehicle.make || v.bodyType === vehicle.bodyType)
    )
    .slice(0, 3);

  const specs = [
    { icon: Calendar, label: "Year", value: vehicle.year.toString() },
    {
      icon: Gauge,
      label: "Mileage",
      value: `${vehicle.mileage.toLocaleString()} km`,
    },
    { icon: Fuel, label: "Fuel Type", value: vehicle.fuelType },
    { icon: Settings, label: "Transmission", value: vehicle.transmission },
    { icon: Car, label: "Engine", value: vehicle.engineCapacity },
    { icon: MapPin, label: "Location", value: vehicle.location },
  ];

  return (
    <>
      <Header />
      <main className="min-h-screen bg-gray-50">
        {/* Breadcrumb */}
        <div className="bg-white border-b">
          <div className="max-w-7xl mx-auto px-4 py-4">
            <Link
              href="/vehicles"
              className="flex items-center gap-2 text-primary-600 hover:text-primary-700 font-medium text-sm"
            >
              <ArrowLeft size={16} />
              Back to Vehicles
            </Link>
          </div>
        </div>

        <div className="max-w-7xl mx-auto px-4 py-8">
          <div className="grid lg:grid-cols-5 gap-8">
            {/* Gallery - 3 cols */}
            <div className="lg:col-span-3">
              <ImageGallery images={vehicle.images} />
            </div>

            {/* Info - 2 cols */}
            <div className="lg:col-span-2 space-y-6">
              {/* Title & Price */}
              <div>
                <div className="flex gap-2 mb-2">
                  <span className="bg-primary-100 text-primary-700 text-xs font-semibold px-3 py-1 rounded-full capitalize">
                    {vehicle.category}
                  </span>
                  <span className="bg-gray-100 text-gray-700 text-xs font-semibold px-3 py-1 rounded-full">
                    {vehicle.condition}
                  </span>
                  {vehicle.status === "sold" && (
                    <span className="bg-red-100 text-red-700 text-xs font-semibold px-3 py-1 rounded-full">
                      SOLD
                    </span>
                  )}
                </div>
                <h1 className="text-2xl md:text-3xl font-bold text-primary-900">
                  {vehicle.title}
                </h1>
                <p className="text-3xl font-bold text-accent-600 mt-3">
                  {formatPrice(vehicle.price)}
                </p>
              </div>

              {/* Specs Grid */}
              <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
                <h3 className="font-semibold text-primary-900 mb-4">
                  Vehicle Specifications
                </h3>
                <div className="grid grid-cols-2 gap-4">
                  {specs.map((spec) => (
                    <div key={spec.label} className="flex items-center gap-3">
                      <div className="w-10 h-10 bg-primary-50 rounded-lg flex items-center justify-center">
                        <spec.icon size={18} className="text-primary-600" />
                      </div>
                      <div>
                        <p className="text-xs text-gray-500">{spec.label}</p>
                        <p className="text-sm font-semibold text-primary-900">
                          {spec.value}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Color */}
              <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
                <div className="flex justify-between">
                  <div>
                    <p className="text-xs text-gray-500">Color</p>
                    <p className="font-semibold text-primary-900">
                      {vehicle.color}
                    </p>
                  </div>
                  <div>
                    <p className="text-xs text-gray-500">Body Type</p>
                    <p className="font-semibold text-primary-900">
                      {vehicle.bodyType}
                    </p>
                  </div>
                </div>
              </div>

              {/* Contact */}
              {vehicle.status === "available" && (
                <div className="space-y-3">
                  <a
                    href="tel:+923000000000"
                    className="btn-primary w-full flex items-center justify-center gap-2"
                  >
                    <Phone size={18} />
                    Call Now
                  </a>
                  <a
                    href="https://wa.me/923000000000"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full flex items-center justify-center gap-2 bg-green-500 text-white px-6 py-3 rounded-lg font-semibold hover:bg-green-600 transition-all shadow-lg"
                  >
                    <MessageCircle size={18} />
                    WhatsApp Us
                  </a>
                </div>
              )}
            </div>
          </div>

          {/* Description & Features */}
          <div className="grid lg:grid-cols-5 gap-8 mt-8">
            <div className="lg:col-span-3">
              <div className="bg-white rounded-2xl p-8 shadow-sm border border-gray-100">
                <h3 className="font-bold text-xl text-primary-900 mb-4">
                  Description
                </h3>
                <p className="text-gray-700 leading-relaxed whitespace-pre-line">
                  {vehicle.description}
                </p>
              </div>
            </div>
            <div className="lg:col-span-2">
              <div className="bg-white rounded-2xl p-8 shadow-sm border border-gray-100">
                <h3 className="font-bold text-xl text-primary-900 mb-4">
                  Features
                </h3>
                <ul className="space-y-3">
                  {vehicle.features.map((feature) => (
                    <li key={feature} className="flex items-center gap-3">
                      <div className="w-6 h-6 bg-green-100 rounded-full flex items-center justify-center flex-shrink-0">
                        <Check size={14} className="text-green-600" />
                      </div>
                      <span className="text-gray-700 text-sm">{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          {/* Related Vehicles */}
          {relatedVehicles.length > 0 && (
            <div className="mt-16">
              <h2 className="section-title mb-8">Similar Vehicles</h2>
              <div className="grid md:grid-cols-3 gap-8">
                {relatedVehicles.map((v) => (
                  <Link key={v.id} href={`/vehicles/${v.id}`} className="card group block">
                    <div className="relative h-48 bg-gray-100 overflow-hidden">
                      <img
                        src={v.images[0] || "/images/placeholder-car.svg"}
                        alt={v.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                    </div>
                    <div className="p-5">
                      <h3 className="font-bold text-primary-900 group-hover:text-primary-600 transition-colors">
                        {v.title}
                      </h3>
                      <p className="text-accent-600 font-bold mt-1">
                        {formatPrice(v.price)}
                      </p>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          )}
        </div>
      </main>
      <Footer />
    </>
  );
}
