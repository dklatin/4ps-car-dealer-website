"use client";

import { useState, FormEvent, ChangeEvent } from "react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import {
  Upload,
  CheckCircle,
  Camera,
  X,
} from "lucide-react";

export default function SellYourCarPage() {
  const [images, setImages] = useState<string[]>([]);
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);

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
    setSubmitting(true);

    const formData = new FormData(e.currentTarget);
    const submission = {
      customerName: formData.get("customerName") as string,
      phone: formData.get("phone") as string,
      email: formData.get("email") as string,
      vehicleMake: formData.get("vehicleMake") as string,
      vehicleModel: formData.get("vehicleModel") as string,
      vehicleYear: Number(formData.get("vehicleYear")),
      askingPrice: Number(formData.get("askingPrice")),
      mileage: Number(formData.get("mileage")),
      fuelType: formData.get("fuelType") as string,
      transmission: formData.get("transmission") as string,
      color: formData.get("color") as string,
      condition: formData.get("condition") as string,
      city: formData.get("city") as string,
      description: formData.get("description") as string,
      images: images,
    };

    try {
      const res = await fetch("/api/submissions", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(submission),
      });
      if (res.ok) {
        setSubmitted(true);
      }
    } catch {
      alert("Something went wrong. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  if (submitted) {
    return (
      <>
        <Header />
        <main className="min-h-screen bg-gray-50 flex items-center justify-center">
          <div className="max-w-md text-center p-8">
            <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
              <CheckCircle className="text-green-600" size={40} />
            </div>
            <h1 className="text-3xl font-bold text-primary-900">
              Submission Received!
            </h1>
            <p className="text-gray-600 mt-4 leading-relaxed">
              Thank you for submitting your vehicle details. Our team will
              review your submission and contact you within 24 hours with our
              best offer.
            </p>
            <a href="/" className="btn-primary inline-block mt-8">
              Back to Home
            </a>
          </div>
        </main>
        <Footer />
      </>
    );
  }

  return (
    <>
      <Header />
      <main className="min-h-screen bg-gray-50">
        {/* Header */}
        <div className="gradient-bg text-white py-16">
          <div className="max-w-7xl mx-auto px-4">
            <h1 className="text-4xl font-bold">Sell Your Car</h1>
            <p className="text-primary-200 mt-2 text-lg">
              Fill in the details below and we&apos;ll get back to you with our
              best offer
            </p>
          </div>
        </div>

        <div className="max-w-4xl mx-auto px-4 py-12">
          <form
            onSubmit={handleSubmit}
            className="bg-white rounded-2xl shadow-lg p-8 border border-gray-100"
          >
            {/* Personal Info */}
            <h2 className="text-xl font-bold text-primary-900 mb-6">
              Your Information
            </h2>
            <div className="grid md:grid-cols-2 gap-6 mb-10">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Full Name *
                </label>
                <input
                  type="text"
                  name="customerName"
                  required
                  className="input-field"
                  placeholder="Enter your full name"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Phone Number *
                </label>
                <input
                  type="tel"
                  name="phone"
                  required
                  className="input-field"
                  placeholder="+92 300 0000000"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Email
                </label>
                <input
                  type="email"
                  name="email"
                  className="input-field"
                  placeholder="your@email.com"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  City *
                </label>
                <select name="city" required className="input-field">
                  <option value="">Select City</option>
                  <option value="Lahore">Lahore</option>
                  <option value="Karachi">Karachi</option>
                  <option value="Islamabad">Islamabad</option>
                  <option value="Rawalpindi">Rawalpindi</option>
                  <option value="Faisalabad">Faisalabad</option>
                  <option value="Multan">Multan</option>
                  <option value="Peshawar">Peshawar</option>
                  <option value="Quetta">Quetta</option>
                  <option value="Other">Other</option>
                </select>
              </div>
            </div>

            {/* Vehicle Info */}
            <h2 className="text-xl font-bold text-primary-900 mb-6">
              Vehicle Details
            </h2>
            <div className="grid md:grid-cols-2 gap-6 mb-10">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Make *
                </label>
                <select name="vehicleMake" required className="input-field">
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
                  <option value="Other">Other</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Model *
                </label>
                <input
                  type="text"
                  name="vehicleModel"
                  required
                  className="input-field"
                  placeholder="e.g. Corolla, Civic, Alto"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Year *
                </label>
                <input
                  type="number"
                  name="vehicleYear"
                  required
                  min="2000"
                  max="2025"
                  className="input-field"
                  placeholder="2023"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Asking Price (PKR) *
                </label>
                <input
                  type="number"
                  name="askingPrice"
                  required
                  className="input-field"
                  placeholder="e.g. 5000000"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Mileage (km) *
                </label>
                <input
                  type="number"
                  name="mileage"
                  required
                  className="input-field"
                  placeholder="e.g. 25000"
                />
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
                  placeholder="e.g. White, Black, Silver"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Fuel Type *
                </label>
                <select name="fuelType" required className="input-field">
                  <option value="">Select Fuel Type</option>
                  <option value="Petrol">Petrol</option>
                  <option value="Diesel">Diesel</option>
                  <option value="Hybrid">Hybrid</option>
                  <option value="CNG">CNG</option>
                  <option value="Electric">Electric</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Transmission *
                </label>
                <select name="transmission" required className="input-field">
                  <option value="">Select Transmission</option>
                  <option value="Manual">Manual</option>
                  <option value="Automatic">Automatic</option>
                  <option value="CVT">CVT</option>
                  <option value="AGS">AGS</option>
                </select>
              </div>
              <div className="md:col-span-2">
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Condition *
                </label>
                <select name="condition" required className="input-field">
                  <option value="">Select Condition</option>
                  <option value="Excellent">Excellent - No issues at all</option>
                  <option value="Good">Good - Minor wear and tear</option>
                  <option value="Fair">Fair - Some repairs needed</option>
                  <option value="Needs Work">
                    Needs Work - Major repairs needed
                  </option>
                </select>
              </div>
              <div className="md:col-span-2">
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Description
                </label>
                <textarea
                  name="description"
                  rows={4}
                  className="input-field"
                  placeholder="Tell us more about your vehicle - any modifications, accident history, maintenance records, etc."
                />
              </div>
            </div>

            {/* Image Upload */}
            <h2 className="text-xl font-bold text-primary-900 mb-6">
              Vehicle Photos
            </h2>
            <div className="mb-10">
              <div className="border-2 border-dashed border-gray-300 rounded-xl p-8 text-center hover:border-primary-500 transition-colors">
                <Camera className="mx-auto text-gray-400 mb-3" size={40} />
                <p className="text-gray-600 font-medium">
                  Upload photos of your vehicle
                </p>
                <p className="text-sm text-gray-400 mt-1">
                  Include exterior, interior, engine, and any damage photos
                </p>
                <label className="btn-primary inline-flex items-center gap-2 mt-4 cursor-pointer">
                  <Upload size={18} />
                  Choose Files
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
                <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 gap-3 mt-4">
                  {images.map((img, i) => (
                    <div key={i} className="relative group">
                      <img
                        src={img}
                        alt={`Upload ${i + 1}`}
                        className="w-full h-24 object-cover rounded-lg"
                      />
                      <button
                        type="button"
                        onClick={() => removeImage(i)}
                        className="absolute top-1 right-1 bg-red-500 text-white rounded-full p-1 opacity-0 group-hover:opacity-100 transition-opacity"
                      >
                        <X size={12} />
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Submit */}
            <button
              type="submit"
              disabled={submitting}
              className="btn-accent w-full flex items-center justify-center gap-2 text-lg disabled:opacity-60"
            >
              {submitting ? (
                <>
                  <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                  Submitting...
                </>
              ) : (
                <>
                  <CheckCircle size={20} />
                  Submit Vehicle for Review
                </>
              )}
            </button>
          </form>
        </div>
      </main>
      <Footer />
    </>
  );
}
