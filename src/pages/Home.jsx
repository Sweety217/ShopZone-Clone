import { NavLink } from "react-router-dom";
import HeroSection from "../component/HeroSection";
import { useContext } from "react";
import Cards from "../component/Cards";
import { ProductContext } from "../ProductData/ProductContext";

function Home() {
      const product = useContext(ProductContext);
  return (
    <>
    <main className="bg-neutral-950 text-neutral-200">
    <HeroSection />

      <section className="mx-auto max-w-7xl px-4 py-8 sm:py-12 md:py-16 sm:px-6 lg:px-8">
        <h2 className="text-xl md:text-2xl font-bold text-white sm:text-3xl">
          Shop by category
        </h2>

        <div className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
          <div className="rounded-2xl bg-neutral-900 p-6 text-center ring-1 ring-neutral-800 transition hover:ring-amber-500">
            <p className="text-xl md:text-2xl lg:text-4xl">💄</p>
            <p className="mt-3 text-sm font-semibold text-white">Beauty</p>
          </div>
          <div className="rounded-2xl bg-neutral-900 p-6 text-center ring-1 ring-neutral-800 transition hover:ring-amber-500">
            <p className="text-xl md:text-2xl lg:text-4xl">🌸</p>
            <p className="mt-3 text-sm font-semibold text-white">Fragrances</p>
          </div>
          <div className="rounded-2xl bg-neutral-900 p-6 text-center ring-1 ring-neutral-800 transition hover:ring-amber-500">
            <p className="text-xl md:text-2xl lg:text-4xl">🛋️</p>
            <p className="mt-3 text-sm font-semibold text-white">Furniture</p>
          </div>
          <div className="rounded-2xl bg-neutral-900 p-6 text-center ring-1 ring-neutral-800 transition hover:ring-amber-500">
            <p className="text-xl md:text-2xl lg:text-4xl">🛒</p>
            <p className="mt-3 text-sm font-semibold text-white">Groceries</p>
          </div>
          <div className="rounded-2xl bg-neutral-900 p-6 text-center ring-1 ring-neutral-800 transition hover:ring-amber-500">
            <p className="text-xl md:text-2xl lg:text-4xl">💻</p>
            <p className="mt-3 text-sm font-semibold text-white">Laptops</p>
          </div>
          <div className="rounded-2xl bg-neutral-900 p-6 text-center ring-1 ring-neutral-800 transition hover:ring-amber-500">
            <p className="text-xl md:text-2xl lg:text-4xl">📱</p>
            <p className="mt-3 text-sm font-semibold text-white">Smartphones</p>
          </div>
        </div>
      </section>

      <section className="py-8 sm:py-10 px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          <h2 className="text-2xl font-bold text-white sm:text-3xl">
            Featured products
          </h2>
          <NavLink
            to="/products"
            className="text-base font-semibold text-amber-400 hover:underline"
          >
            See all →
          </NavLink>
        </div>

        <div className="p-5 md:p-10 productSlice gap-5 md:gap-7 bg-neutral-950">
        {
                product?.slice(0,4).map((item)=>(
                    <Cards key={item.id} product={item} />
                ))
            }
            </div>
      </section>
      <section className="mx-auto max-w-full sm:max-w-7xl px-4 pb-14 pt-8 sm:px-6 lg:px-8">
        <div className="rounded-3xl bg-amber-500 px-8 py-14 text-center">
          <h2 className="text-lg sm:text-xl md:text-3xl font-extrabold text-neutral-950 lg:text-4xl">
            Get 20% off your first order
          </h2>
          <p className="mt-3 text-neutral-900 text-base md:text-lg">
            Sign up today and enjoy exclusive deals.
          </p>
          <NavLink
            to="/products"
            className="mt-7 inline-block rounded-full bg-neutral-950 px-8 py-3 text-sm sm:text-base font-semibold text-white transition hover:bg-neutral-800"
          >
            Start Shopping
          </NavLink>
        </div>
      </section>
    </main>
    </>
  );
}

export default Home;