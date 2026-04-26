"use client";

import { useState, useEffect, FormEvent, ChangeEvent, use } from "react";
import { useRouter } from "next/navigation";
import { Save, Upload, X, Camera, ArrowLeft } from "lucide-react";
import Link from "next/link";
import { Vehicle } from "@/lib/types";

export default function EditVehiclePage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = use(params);
  const router = useRouter();
  const [vehicle, setVehicle] = useState<Vehicle | null>(null);
  const [images, setImages] = useState<string[]>([]);
  const [saving, setSaving] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch(`/api/vehicles/${id}`)
      .then((res) => res.json())
      .then((data) => {
        setVehicle(data);
        setImages(data.images || []);
        setLoading(false);
      });
  }, [id]);

  const handleImageUpload = (e: ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files) return;
    Array.from(files).forEach((file) => {
      const reader = new FileReader();
      reader.onload = () => {
        setImages((prev) => [...prev, reader.result as string]);
      };
      reader.readAsDataURL(file);
    });
  };

  const removeImage = (index: number) => {
    setImages((prev) => prev.filter((_, i) => i !== index));
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSaving(true);

    const form = new FormData(e.currentTarget);
    const featuresInput = form.get("features") as string;
    const updates = {
      title: form.get("title") as string,
      make: form.get("make") as string,
      model: form.get("model") as string,
      year: Number(form.get("year")),
      price: Number(form.get("price")),
      mileage: Number(form.get("mileage")),
      fuelType: form.get("fuelType") as string,
      transmission: form.get("transmission") as string,
      engineCapacity: form.get("engineCapacity") as string,
      color: form.get("color") as string,
      bodyType: form.get("bodyType") as string,
      condition: form.get("condition") as string,
      location: form.get("location") as string,
      description: form.get("description") as string,
      features: featuresInput
        .split(",")
        .map((f) => f.trim())
        .filter(Boolean),
      images: images.length > 0 ? images : ["/images/placeholder-car.svg"],
      status: form.get("status") as string,
      category: form.get("category") as string,
    };

    try {
      const res = await fetch(`/api/vehicles/${id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(updates),
      });
      if (res.ok) {
        router.push("/admin/vehicles");
      }
    } catch {
      alert("Failed to update vehicle.");
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <div className="p-8">
        <div className="animate-pulse space-y-4 max-w-4xl">
          <div className="h-8 bg-gray-200 rounded w-1/3" />
          <div className="h-96 bg-gray-200 rounded-2xl" />
        </div>
      </div>
    );
  }

  if (!vehicle) {
    return (
      <div className="p-8 text-center">
        <p className="text-xl text-gray-500">Vehicle not found</p>
      </div>
    );
  }

  return (
    <div className="p-8">
      <Link
        href="/admin/vehicles"
        className="flex items-center gap-2 text-primary-600 hover:text-primary-700 font-medium text-sm mb-6"
      >
        <ArrowLeft size={16} />
        Back to Vehicles
      </Link>

      <h1 className="text-3xl font-bold text-primary-900 mb-2">
        Edit Vehicle
      </h1>
      <p className="text-gray-600 mb-8">{vehicle.title}</p>

      <form
        onSubmit={handleSubmit}
        className="bg-white rounded-2xl shadow-lg p-8 border border-gray-100 max-w-4xl"
      >
        <div className="grid md:grid-cols-2 gap-6 mb-8">
          <div className="md:col-span-2">
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Title
            </label>
            <input
              type="text"
              name="title"
              required
              defaultValue={vehicle.title}
              className="input-field"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Make
            </label>
            <input
              type="text"
              name="make"
              required
              defaultValue={vehicle.make}
              className="input-field"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Model
            </label>
            <input
              type="text"
              name="model"
              required
              defaultValue={vehicle.model}
              className="input-field"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Year
            </label>
            <input
              type="number"
              name="year"
              required
              defaultValue={vehicle.year}
              className="input-field"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Price (PKR)
            </label>
            <input
              type="number"
              name="price"
              required
              defaultValue={vehicle.price}
              className="input-field"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Mileage (km)
            </label>
            <input
              type="number"
              name="mileage"
              required
              defaultValue={vehicle.mileage}
              className="input-field"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Engine Capacity
            </label>
            <input
              type="text"
              name="engineCapacity"
              required
              defaultValue={vehicle.engineCapacity}
              className="input-field"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Fuel Type
            </label>
            <select
              name="fuelType"
              required
              defaultValue={vehicle.fuelType}
              className="input-field"
            >
              <option value="Petrol">Petrol</option>
              <option value="Diesel">Diesel</option>
              <option value="Hybrid">Hybrid</option>
              <option value="Electric">Electric</option>
              <option value="CNG">CNG</option>
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Transmission
            </label>
            <select
              name="transmission"
              required
              defaultValue={vehicle.transmission}
              className="input-field"
            >
              <option value="Automatic">Automatic</option>
              <option value="Manual">Manual</option>
              <option value="CVT">CVT</option>
              <option value="AGS">AGS</option>
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Color
            </label>
            <input
              type="text"
              name="color"
              required
              defaultValue={vehicle.color}
              className="input-field"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Body Type
            </label>
            <select
              name="bodyType"
              required
              defaultValue={vehicle.bodyType}
              className="input-field"
            >
              <option value="Sedan">Sedan</option>
              <option value="SUV">SUV</option>
              <option value="Hatchback">Hatchback</option>
              <option value="Crossover">Crossover</option>
              <option value="Pickup">Pickup</option>
              <option value="Van">Van</option>
              <option value="Coupe">Coupe</option>
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Condition
            </label>
            <select
              name="condition"
              required
              defaultValue={vehicle.condition}
              className="input-field"
            >
              <option value="New">New</option>
              <option value="Used">Used</option>
              <option value="Certified Pre-Owned">Certified Pre-Owned</option>
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Category
            </label>
            <select
              name="category"
              required
              defaultValue={vehicle.category}
              className="input-field"
            >
              <option value="local">Local</option>
              <option value="import">Import</option>
              <option value="export">Export</option>
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Status
            </label>
            <select
              name="status"
              required
              defaultValue={vehicle.status}
              className="input-field"
            >
              <option value="available">Available</option>
              <option value="reserved">Reserved</option>
              <option value="sold">Sold</option>
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Location
            </label>
            <input
              type="text"
              name="location"
              required
              defaultValue={vehicle.location}
              className="input-field"
            />
          </div>
          <div className="md:col-span-2">
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Description
            </label>
            <textarea
              name="description"
              required
              rows={4}
              defaultValue={vehicle.description}
              className="input-field"
            />
          </div>
          <div className="md:col-span-2">
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Features (comma-separated)
            </label>
            <input
              type="text"
              name="features"
              defaultValue={vehicle.features.join(", ")}
              className="input-field"
            />
          </div>
        </div>

        {/* Images */}
        <div className="mb-8">
          <h2 className="text-lg font-bold text-primary-900 mb-4">Photos</h2>
          <div className="border-2 border-dashed border-gray-300 rounded-xl p-4 text-center">
            <label className="btn-outline inline-flex items-center gap-2 cursor-pointer text-sm py-2">
              <Camera size={16} />
              <Upload size={16} />
              Add Photos
              <input
                type="file"
                multiple
                accept="image/*"
                className="hidden"
                onChange={handleImageUpload}
              />
            </label>
          </div>
          {images.length > 0 && (
            <div className="grid grid-cols-4 md:grid-cols-6 gap-3 mt-4">
              {images.map((img, i) => (
                <div key={i} className="relative group">
                  <img
                    src={img}
                    alt={`Photo ${i + 1}`}
                    className="w-full h-20 object-cover rounded-lg"
                  />
                  <button
                    type="button"
                    onClick={() => removeImage(i)}
                    className="absolute top-1 right-1 bg-red-500 text-white rounded-full p-1 opacity-0 group-hover:opacity-100 transition-opacity"
                  >
                    <X size={10} />
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>

        <button
          type="submit"
          disabled={saving}
          className="btn-primary flex items-center gap-2 disabled:opacity-60"
        >
          {saving ? (
            <>
              <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
              Updating...
            </>
          ) : (
            <>
              <Save size={18} />
              Update Vehicle
            </>
          )}
        </button>
      </form>
    </div>
  );
}
