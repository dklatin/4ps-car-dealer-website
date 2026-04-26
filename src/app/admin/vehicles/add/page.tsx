"use client";

import { useState, FormEvent, ChangeEvent } from "react";
import { useRouter } from "next/navigation";
import { Save, Upload, X, Camera } from "lucide-react";

export default function AddVehiclePage() {
  const router = useRouter();
  const [images, setImages] = useState<string[]>([]);
  const [saving, setSaving] = useState(false);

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
    const vehicle = {
      title: form.get("title") as string,
      make: form.get("make") as string,
      model: form.get("model") as string,
      year: Number(form.get("year")),
      price: Number(form.get("price")),
      currency: "PKR",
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
      const res = await fetch("/api/vehicles", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(vehicle),
      });
      if (res.ok) {
        router.push("/admin/vehicles");
      }
    } catch {
      alert("Failed to add vehicle. Please try again.");
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="p-8">
      <h1 className="text-3xl font-bold text-primary-900 mb-2">
        Add New Vehicle
      </h1>
      <p className="text-gray-600 mb-8">
        Fill in the details to add a new vehicle to your inventory
      </p>

      <form
        onSubmit={handleSubmit}
        className="bg-white rounded-2xl shadow-lg p-8 border border-gray-100 max-w-4xl"
      >
        {/* Basic Info */}
        <h2 className="text-lg font-bold text-primary-900 mb-4">
          Basic Information
        </h2>
        <div className="grid md:grid-cols-2 gap-6 mb-8">
          <div className="md:col-span-2">
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Title *
            </label>
            <input
              type="text"
              name="title"
              required
              className="input-field"
              placeholder="e.g. 2024 Toyota Corolla Cross Hybrid"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Make *
            </label>
            <select name="make" required className="input-field">
              <option value="">Select Make</option>
              <option value="Toyota">Toyota</option>
              <option value="Honda">Honda</option>
              <option value="Suzuki">Suzuki</option>
              <option value="Hyundai">Hyundai</option>
              <option value="KIA">KIA</option>
              <option value="Changan">Changan</option>
              <option value="MG">MG</option>
              <option value="BMW">BMW</option>
              <option value="Mercedes">Mercedes</option>
              <option value="Audi">Audi</option>
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Model *
            </label>
            <input
              type="text"
              name="model"
              required
              className="input-field"
              placeholder="e.g. Corolla Cross"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Year *
            </label>
            <input
              type="number"
              name="year"
              required
              min="2000"
              max="2026"
              className="input-field"
              placeholder="2024"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Price (PKR) *
            </label>
            <input
              type="number"
              name="price"
              required
              className="input-field"
              placeholder="e.g. 8500000"
            />
          </div>
        </div>

        {/* Specifications */}
        <h2 className="text-lg font-bold text-primary-900 mb-4">
          Specifications
        </h2>
        <div className="grid md:grid-cols-2 gap-6 mb-8">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Mileage (km) *
            </label>
            <input
              type="number"
              name="mileage"
              required
              className="input-field"
              placeholder="e.g. 15000"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Engine Capacity *
            </label>
            <input
              type="text"
              name="engineCapacity"
              required
              className="input-field"
              placeholder="e.g. 1800cc"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Fuel Type *
            </label>
            <select name="fuelType" required className="input-field">
              <option value="">Select</option>
              <option value="Petrol">Petrol</option>
              <option value="Diesel">Diesel</option>
              <option value="Hybrid">Hybrid</option>
              <option value="Electric">Electric</option>
              <option value="CNG">CNG</option>
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Transmission *
            </label>
            <select name="transmission" required className="input-field">
              <option value="">Select</option>
              <option value="Automatic">Automatic</option>
              <option value="Manual">Manual</option>
              <option value="CVT">CVT</option>
              <option value="AGS">AGS</option>
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Color *
            </label>
            <input
              type="text"
              name="color"
              required
              className="input-field"
              placeholder="e.g. Pearl White"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Body Type *
            </label>
            <select name="bodyType" required className="input-field">
              <option value="">Select</option>
              <option value="Sedan">Sedan</option>
              <option value="SUV">SUV</option>
              <option value="Hatchback">Hatchback</option>
              <option value="Crossover">Crossover</option>
              <option value="Pickup">Pickup</option>
              <option value="Van">Van</option>
              <option value="Coupe">Coupe</option>
            </select>
          </div>
        </div>

        {/* Classification */}
        <h2 className="text-lg font-bold text-primary-900 mb-4">
          Classification
        </h2>
        <div className="grid md:grid-cols-3 gap-6 mb-8">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Condition *
            </label>
            <select name="condition" required className="input-field">
              <option value="">Select</option>
              <option value="New">New</option>
              <option value="Used">Used</option>
              <option value="Certified Pre-Owned">Certified Pre-Owned</option>
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Category *
            </label>
            <select name="category" required className="input-field">
              <option value="">Select</option>
              <option value="local">Local</option>
              <option value="import">Import</option>
              <option value="export">Export</option>
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Status *
            </label>
            <select name="status" required className="input-field">
              <option value="available">Available</option>
              <option value="reserved">Reserved</option>
              <option value="sold">Sold</option>
            </select>
          </div>
        </div>

        {/* Location & Description */}
        <h2 className="text-lg font-bold text-primary-900 mb-4">
          Details
        </h2>
        <div className="grid gap-6 mb-8">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Location *
            </label>
            <input
              type="text"
              name="location"
              required
              className="input-field"
              placeholder="e.g. Lahore"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Description *
            </label>
            <textarea
              name="description"
              required
              rows={4}
              className="input-field"
              placeholder="Detailed description of the vehicle..."
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Features (comma-separated)
            </label>
            <input
              type="text"
              name="features"
              className="input-field"
              placeholder="e.g. Sunroof, LED Headlights, Apple CarPlay, Cruise Control"
            />
          </div>
        </div>

        {/* Images */}
        <h2 className="text-lg font-bold text-primary-900 mb-4">
          Vehicle Photos
        </h2>
        <div className="mb-8">
          <div className="border-2 border-dashed border-gray-300 rounded-xl p-6 text-center hover:border-primary-500 transition-colors">
            <Camera className="mx-auto text-gray-400 mb-2" size={32} />
            <label className="btn-outline inline-flex items-center gap-2 cursor-pointer text-sm py-2">
              <Upload size={16} />
              Upload Photos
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
              Saving...
            </>
          ) : (
            <>
              <Save size={18} />
              Add Vehicle
            </>
          )}
        </button>
      </form>
    </div>
  );
}
