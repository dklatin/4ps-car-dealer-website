import Link from "next/link";
import Image from "next/image";
import {
  Car,
  Globe,
  Shield,
  Handshake,
  ArrowRight,
  Star,
  Users,
  TrendingUp,
  Truck,
} from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import VehicleCard from "@/components/VehicleCard";
import { getVehicles } from "@/lib/data";

export const dynamic = "force-dynamic";

export default function HomePage() {
  const vehicles = getVehicles();
  const featuredVehicles = vehicles
    .filter((v) => v.status === "available")
    .slice(0, 3);

  return (
    <>
      <Header />
      <main>
        {/* Hero Section */}
        <section className="relative gradient-bg text-white overflow-hidden">
          <div className="absolute inset-0 opacity-10">
            <div className="absolute top-20 left-10 w-72 h-72 bg-accent-500 rounded-full blur-3xl" />
            <div className="absolute bottom-10 right-20 w-96 h-96 bg-primary-400 rounded-full blur-3xl" />
          </div>
          <div className="max-w-7xl mx-auto px-4 py-24 md:py-32 relative">
            <div className="max-w-3xl">
              <div className="inline-flex items-center gap-2 bg-accent-500/20 text-accent-300 px-4 py-2 rounded-full text-sm font-medium mb-6">
                <Star size={16} />
                Pakistan&apos;s Premier Car Dealer
              </div>
              <h1 className="text-4xl md:text-6xl font-bold leading-tight">
                Your Trusted Partner in
                <span className="text-accent-400 block mt-2">
                  Car Trading
                </span>
              </h1>
              <p className="text-xl text-primary-200 mt-6 leading-relaxed max-w-2xl">
                Import, Export, Buy &amp; Sell quality vehicles with confidence.
                4P&apos;s Car Dealer brings you the finest selection of local and
                imported cars in Pakistan.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 mt-10">
                <Link
                  href="/vehicles"
                  className="btn-accent flex items-center justify-center gap-2 text-lg"
                >
                  Browse Vehicles
                  <ArrowRight size={20} />
                </Link>
                <Link
                  href="/sell-your-car"
                  className="btn-outline border-white text-white hover:bg-white hover:text-primary-900 flex items-center justify-center gap-2 text-lg"
                >
                  Sell Your Car
                </Link>
              </div>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-16">
              {[
                { icon: Car, value: "500+", label: "Cars Sold" },
                { icon: Users, value: "1000+", label: "Happy Customers" },
                { icon: Globe, value: "15+", label: "Countries Served" },
                { icon: TrendingUp, value: "10+", label: "Years Experience" },
              ].map((stat) => (
                <div
                  key={stat.label}
                  className="bg-white/10 backdrop-blur-sm rounded-xl p-5 text-center"
                >
                  <stat.icon
                    className="mx-auto text-accent-400 mb-2"
                    size={28}
                  />
                  <p className="text-2xl font-bold">{stat.value}</p>
                  <p className="text-sm text-primary-300">{stat.label}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Services */}
        <section className="py-20 bg-gray-50">
          <div className="max-w-7xl mx-auto px-4">
            <div className="text-center">
              <h2 className="section-title">Our Services</h2>
              <p className="section-subtitle mx-auto">
                Comprehensive automotive solutions for all your needs
              </p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mt-12">
              {[
                {
                  icon: Globe,
                  title: "Car Import",
                  desc: "Import quality vehicles from Japan, UAE, UK and more with complete documentation.",
                  color: "bg-blue-500",
                },
                {
                  icon: Truck,
                  title: "Car Export",
                  desc: "Export vehicles worldwide with hassle-free shipping and customs clearance.",
                  color: "bg-green-500",
                },
                {
                  icon: Handshake,
                  title: "Buy & Sell",
                  desc: "Buy or sell local vehicles with transparent pricing and verified history.",
                  color: "bg-purple-500",
                },
                {
                  icon: Shield,
                  title: "Inspection & Docs",
                  desc: "Complete vehicle inspection, documentation, and ownership transfer services.",
                  color: "bg-accent-500",
                },
              ].map((service) => (
                <div
                  key={service.title}
                  className="card p-8 text-center group hover:-translate-y-2"
                >
                  <div
                    className={`w-16 h-16 ${service.color} rounded-2xl flex items-center justify-center mx-auto shadow-lg group-hover:scale-110 transition-transform`}
                  >
                    <service.icon className="text-white" size={28} />
                  </div>
                  <h3 className="font-bold text-lg text-primary-900 mt-5">
                    {service.title}
                  </h3>
                  <p className="text-gray-600 text-sm mt-2 leading-relaxed">
                    {service.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Featured Vehicles */}
        <section className="py-20">
          <div className="max-w-7xl mx-auto px-4">
            <div className="flex justify-between items-end">
              <div>
                <h2 className="section-title">Featured Vehicles</h2>
                <p className="section-subtitle">
                  Hand-picked selection of quality vehicles
                </p>
              </div>
              <Link
                href="/vehicles"
                className="hidden sm:flex items-center gap-2 text-primary-600 font-semibold hover:text-accent-600 transition-colors"
              >
                View All <ArrowRight size={18} />
              </Link>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mt-10">
              {featuredVehicles.map((vehicle) => (
                <VehicleCard key={vehicle.id} vehicle={vehicle} />
              ))}
            </div>

            <div className="mt-8 text-center sm:hidden">
              <Link href="/vehicles" className="btn-primary">
                View All Vehicles
              </Link>
            </div>
          </div>
        </section>

        {/* CTA - Sell Your Car */}
        <section className="py-20 gradient-bg text-white relative overflow-hidden">
          <div className="absolute inset-0 opacity-10">
            <div className="absolute -top-20 -right-20 w-80 h-80 bg-accent-500 rounded-full blur-3xl" />
          </div>
          <div className="max-w-4xl mx-auto px-4 text-center relative">
            <h2 className="text-3xl md:text-5xl font-bold">
              Want to Sell Your Car?
            </h2>
            <p className="text-xl text-primary-200 mt-4 max-w-2xl mx-auto">
              Upload your vehicle details and photos. We&apos;ll review and get
              back to you with the best offer. Quick, easy, and hassle-free!
            </p>
            <Link
              href="/sell-your-car"
              className="btn-accent inline-flex items-center gap-2 mt-8 text-lg"
            >
              Submit Your Vehicle
              <ArrowRight size={20} />
            </Link>
          </div>
        </section>

        {/* Why Choose Us */}
        <section className="py-20 bg-gray-50">
          <div className="max-w-7xl mx-auto px-4">
            <div className="text-center">
              <h2 className="section-title">Why Choose 4P&apos;s?</h2>
              <p className="section-subtitle mx-auto">
                We go above and beyond for every customer
              </p>
            </div>
            <div className="grid md:grid-cols-3 gap-8 mt-12">
              {[
                {
                  title: "Verified Vehicles",
                  desc: "Every vehicle goes through a thorough inspection. Complete documentation and auction sheets provided for imported cars.",
                  image: "/images/placeholder-car.svg",
                },
                {
                  title: "Best Market Prices",
                  desc: "Competitive pricing with transparent breakdown. No hidden charges. Get the best value whether you're buying or selling.",
                  image: "/images/placeholder-car.svg",
                },
                {
                  title: "End-to-End Service",
                  desc: "From sourcing to delivery, we handle everything including customs, registration, insurance, and financing assistance.",
                  image: "/images/placeholder-car.svg",
                },
              ].map((item) => (
                <div key={item.title} className="card overflow-hidden group">
                  <div className="relative h-48 bg-gray-100">
                    <Image
                      src={item.image}
                      alt={item.title}
                      fill
                      className="object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                  </div>
                  <div className="p-6">
                    <h3 className="font-bold text-lg text-primary-900">
                      {item.title}
                    </h3>
                    <p className="text-gray-600 text-sm mt-2 leading-relaxed">
                      {item.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
