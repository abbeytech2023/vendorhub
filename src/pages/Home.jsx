import ProductsSection from "../components/ProductsSection";
import Footer from "../components/Footer";
import Features from "../components/Features";
import { useVendor } from "../hooks/useVendors";
import ProfileCompletionChecker from "../components/ProfileCompletion";
import { useUserProfileTable } from "../hooks/useUser";
import ServiceProviders from "./ServiceProvider";
import Hero from "../components/Hero";
import { Link } from "react-router-dom";
import RealEstateAgentList from "../components/RealEstateAgentList";

export default function Home() {
  const { data: user } = useUserProfileTable();
  const id = user?.slug;
  const { vendor } = useVendor(id);

  return (
    <main className="min-h-screen bg-slate-50">
      {vendor && (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 pt-4">
          <ProfileCompletionChecker vendor={vendor} />
        </div>
      )}

      {/* HERO */}
      <section className="relative">
        <Hero />
      </section>

      {/* INTRODUCTION */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 pt-14 pb-6">
        <span className="text-emerald-600 font-semibold text-sm uppercase tracking-wider">
          Explore VendorHub
        </span>

        <h2 className="text-2xl md:text-3xl font-bold text-slate-900 mt-2">
          Everything You Need, All in One Place
        </h2>

        <p className="text-slate-500 mt-3 max-w-2xl leading-relaxed">
          Discover properties, shop for products and connect with trusted
          businesses and professionals around you.
        </p>
      </section>

      {/* REAL ESTATE AGENTS */}
      <RealEstateAgentList />

      {/* PRODUCTS */}
      <section className="py-14">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="mb-6">
            <span className="text-emerald-600 font-semibold text-sm uppercase tracking-wider">
              Marketplace
            </span>

            <h2 className="text-2xl md:text-3xl font-bold text-slate-900 mt-2">
              Explore Products
            </h2>

            <p className="text-slate-500 mt-2">
              Discover products from businesses and vendors around you.
            </p>
          </div>

          <ProductsSection />
        </div>
      </section>

      {/* SERVICE PROVIDERS */}
      <section className="bg-white py-14">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="mb-8">
            <span className="text-emerald-600 font-semibold text-sm uppercase tracking-wider">
              Professional Services
            </span>

            <h2 className="text-2xl md:text-3xl font-bold text-slate-900 mt-2">
              Find Trusted Service Providers
            </h2>

            <p className="text-slate-500 mt-2 max-w-2xl">
              Connect with skilled professionals and businesses offering
              services around you.
            </p>
          </div>

          <ServiceProviders />
        </div>
      </section>

      {/* FEATURES */}
      <section className="py-14">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-10">
            <span className="text-emerald-600 font-semibold text-sm uppercase tracking-wider">
              Why VendorHub
            </span>

            <h2 className="text-2xl md:text-3xl font-bold text-slate-900 mt-2">
              A Smarter Way to Discover Businesses
            </h2>

            <p className="text-slate-500 mt-3 max-w-2xl mx-auto">
              We bring buyers, businesses, vendors and professionals together in
              one convenient marketplace.
            </p>
          </div>

          <Features />
        </div>
      </section>

      <Footer />
    </main>
  );
}
