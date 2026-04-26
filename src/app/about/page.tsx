import Image from "next/image";
import {
  Target,
  Eye,
  Heart,
  Award,
  Globe,
  Users,
  Car,
  TrendingUp,
} from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

export default function AboutPage() {
  return (
    <>
      <Header />
      <main className="min-h-screen">
        {/* Hero */}
        <section className="gradient-bg text-white py-20">
          <div className="max-w-7xl mx-auto px-4">
            <h1 className="text-4xl md:text-5xl font-bold">
              About 4P&apos;s Car Dealer
            </h1>
            <p className="text-primary-200 mt-4 text-xl max-w-3xl leading-relaxed">
              A name synonymous with trust, quality, and excellence in
              Pakistan&apos;s automotive industry. We are your one-stop
              destination for importing, exporting, buying, and selling quality
              vehicles.
            </p>
          </div>
        </section>

        {/* Story */}
        <section className="py-20">
          <div className="max-w-7xl mx-auto px-4">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <div>
                <h2 className="section-title">Our Story</h2>
                <div className="mt-6 space-y-4 text-gray-700 leading-relaxed">
                  <p>
                    4P&apos;s Car Dealer was established with a simple yet
                    powerful vision: to revolutionize the car trading experience
                    in Pakistan. Founded by passionate automotive enthusiasts, we
                    started our journey with a small showroom and a big dream.
                  </p>
                  <p>
                    Over the years, we have grown into one of the most trusted
                    names in the industry, serving thousands of satisfied
                    customers across Pakistan and internationally. Our expertise
                    spans across car imports from Japan, UAE, and the UK, as well
                    as exports to various countries worldwide.
                  </p>
                  <p>
                    What sets us apart is our unwavering commitment to
                    transparency, quality, and customer satisfaction. Every
                    vehicle that passes through our showroom undergoes rigorous
                    inspection, and we provide complete documentation including
                    auction sheets for imported vehicles.
                  </p>
                </div>
              </div>
              <div className="relative h-[400px] rounded-2xl overflow-hidden shadow-xl">
                <Image
                  src="/images/placeholder-car.svg"
                  alt="4P's Car Dealer Showroom"
                  fill
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-primary-900/60 to-transparent" />
                <div className="absolute bottom-6 left-6">
                  <p className="text-white text-2xl font-bold">
                    10+ Years of Excellence
                  </p>
                  <p className="text-primary-200">Serving Pakistan Since Day One</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Values */}
        <section className="py-20 bg-gray-50">
          <div className="max-w-7xl mx-auto px-4">
            <div className="text-center mb-12">
              <h2 className="section-title">Our Core Values</h2>
              <p className="section-subtitle mx-auto">
                The principles that guide everything we do
              </p>
            </div>
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
              {[
                {
                  icon: Target,
                  title: "Transparency",
                  desc: "Complete honesty in pricing, vehicle history, and all business dealings.",
                  color: "bg-blue-500",
                },
                {
                  icon: Eye,
                  title: "Quality",
                  desc: "Rigorous inspection standards ensure every vehicle meets our high benchmarks.",
                  color: "bg-green-500",
                },
                {
                  icon: Heart,
                  title: "Customer First",
                  desc: "Your satisfaction is our top priority. We go the extra mile for every customer.",
                  color: "bg-red-500",
                },
                {
                  icon: Award,
                  title: "Integrity",
                  desc: "Fair dealing and ethical business practices are the foundation of our success.",
                  color: "bg-purple-500",
                },
              ].map((value) => (
                <div
                  key={value.title}
                  className="card p-8 text-center hover:-translate-y-2"
                >
                  <div
                    className={`w-16 h-16 ${value.color} rounded-2xl flex items-center justify-center mx-auto`}
                  >
                    <value.icon className="text-white" size={28} />
                  </div>
                  <h3 className="font-bold text-lg text-primary-900 mt-5">
                    {value.title}
                  </h3>
                  <p className="text-gray-600 text-sm mt-2">{value.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Stats */}
        <section className="py-20 gradient-bg text-white">
          <div className="max-w-7xl mx-auto px-4">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
              {[
                { icon: Car, value: "500+", label: "Vehicles Sold" },
                { icon: Users, value: "1000+", label: "Happy Customers" },
                { icon: Globe, value: "15+", label: "Countries" },
                { icon: TrendingUp, value: "10+", label: "Years Experience" },
              ].map((stat) => (
                <div key={stat.label}>
                  <stat.icon
                    className="mx-auto text-accent-400 mb-3"
                    size={36}
                  />
                  <p className="text-4xl font-bold">{stat.value}</p>
                  <p className="text-primary-300 mt-1">{stat.label}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* The 4 P's */}
        <section className="py-20">
          <div className="max-w-7xl mx-auto px-4">
            <div className="text-center mb-12">
              <h2 className="section-title">The 4 P&apos;s</h2>
              <p className="section-subtitle mx-auto">
                The four pillars that define our business
              </p>
            </div>
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
              {[
                {
                  letter: "P",
                  word: "Premium",
                  desc: "Only premium quality vehicles make it to our inventory.",
                },
                {
                  letter: "P",
                  word: "Professional",
                  desc: "Professional service from inquiry to delivery and beyond.",
                },
                {
                  letter: "P",
                  word: "Price",
                  desc: "Best market prices with complete transparency.",
                },
                {
                  letter: "P",
                  word: "People",
                  desc: "Our people are our greatest asset - experienced and dedicated.",
                },
              ].map((p, i) => (
                <div
                  key={i}
                  className="text-center group"
                >
                  <div className="w-24 h-24 gradient-bg rounded-3xl flex items-center justify-center mx-auto shadow-xl group-hover:scale-110 transition-transform">
                    <span className="text-4xl font-bold text-accent-400">
                      {p.letter}
                    </span>
                  </div>
                  <h3 className="font-bold text-xl text-primary-900 mt-4">
                    {p.word}
                  </h3>
                  <p className="text-gray-600 text-sm mt-2">{p.desc}</p>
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
