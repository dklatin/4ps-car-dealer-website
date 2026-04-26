import Link from "next/link";
import Image from "next/image";
import { Calendar, Fuel, Gauge, Settings } from "lucide-react";
import { Vehicle } from "@/lib/types";

function formatPrice(price: number): string {
  if (price >= 10000000) {
    return `PKR ${(price / 10000000).toFixed(1)} Crore`;
  }
  if (price >= 100000) {
    return `PKR ${(price / 100000).toFixed(1)} Lac`;
  }
  return `PKR ${price.toLocaleString()}`;
}

export default function VehicleCard({ vehicle }: { vehicle: Vehicle }) {
  return (
    <Link href={`/vehicles/${vehicle.id}`} className="card group block">
      {/* Image */}
      <div className="relative h-52 bg-gray-100 overflow-hidden">
        <Image
          src={vehicle.images[0] || "/images/placeholder-car.svg"}
          alt={vehicle.title}
          fill
          className="object-cover group-hover:scale-110 transition-transform duration-500"
        />
        {/* Badges */}
        <div className="absolute top-3 left-3 flex gap-2">
          {vehicle.status === "sold" && (
            <span className="bg-red-500 text-white text-xs font-bold px-3 py-1 rounded-full">
              SOLD
            </span>
          )}
          {vehicle.status === "reserved" && (
            <span className="bg-yellow-500 text-white text-xs font-bold px-3 py-1 rounded-full">
              RESERVED
            </span>
          )}
          <span className="bg-primary-600/90 text-white text-xs font-semibold px-3 py-1 rounded-full capitalize">
            {vehicle.category}
          </span>
        </div>
        <div className="absolute top-3 right-3">
          <span className="bg-white/90 text-primary-800 text-xs font-semibold px-3 py-1 rounded-full">
            {vehicle.condition}
          </span>
        </div>
      </div>

      {/* Content */}
      <div className="p-5">
        <h3 className="font-bold text-lg text-primary-900 group-hover:text-primary-600 transition-colors line-clamp-1">
          {vehicle.title}
        </h3>
        <p className="text-accent-600 font-bold text-xl mt-1">
          {formatPrice(vehicle.price)}
        </p>

        {/* Specs */}
        <div className="grid grid-cols-2 gap-3 mt-4 text-sm text-gray-600">
          <div className="flex items-center gap-1.5">
            <Calendar size={14} className="text-primary-500" />
            <span>{vehicle.year}</span>
          </div>
          <div className="flex items-center gap-1.5">
            <Gauge size={14} className="text-primary-500" />
            <span>{vehicle.mileage.toLocaleString()} km</span>
          </div>
          <div className="flex items-center gap-1.5">
            <Fuel size={14} className="text-primary-500" />
            <span>{vehicle.fuelType}</span>
          </div>
          <div className="flex items-center gap-1.5">
            <Settings size={14} className="text-primary-500" />
            <span>{vehicle.transmission}</span>
          </div>
        </div>

        <div className="mt-4 pt-3 border-t border-gray-100 flex justify-between items-center">
          <span className="text-xs text-gray-500">{vehicle.location}</span>
          <span className="text-sm font-semibold text-primary-600 group-hover:text-accent-600 transition-colors">
            View Details &rarr;
          </span>
        </div>
      </div>
    </Link>
  );
}
