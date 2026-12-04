import { NavLink } from "react-router-dom";

function Service() {
  return (
    <>
    <main className="bg-neutral-950 text-neutral-300">
      <section className="border-b border-neutral-800 px-4 py-16 text-center sm:py-24">
        <h1 className="text-2xl md:text-4xl font-extrabold text-white lg:text-5xl">
          Our <span className="text-amber-400">Services</span>
        </h1>
        <p className="mx-auto mt-4 text-sm sm:text-base md:text-lg max-w-xl text-neutral-400">
          We make your shopping smooth, safe and stress free.
        </p>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          <div className="rounded-3xl border border-neutral-800 bg-neutral-900 p-7 transition hover:border-amber-500/50">
            <p className="text-xl sm:text-2xl md:text-3xl lg:text-4xl">🚚</p>
            <h3 className="mt-4 text-base md:text-lg font-bold text-white">Fast Delivery</h3>
            <p className="mt-2 text-sm text-neutral-400">
              Quick delivery to your door. Free on orders over $50.
            </p>
          </div>
          <div className="rounded-3xl border border-neutral-800 bg-neutral-900 p-7 transition hover:border-amber-500/50">
            <p className="text-xl sm:text-2xl md:text-3xl lg:text-4xl">🔒</p>
            <h3 className="mt-4 text-base md:text-lg font-bold text-white">Secure Payment</h3>
            <p className="mt-2 text-sm text-neutral-400">
              Your payment details are always protected.
            </p>
          </div>
          <div className="rounded-3xl border border-neutral-800 bg-neutral-900 p-7 transition hover:border-amber-500/50">
            <p className="text-xl sm:text-2xl md:text-3xl lg:text-4xl">↩️</p>
            <h3 className="mt-4 text-base md:text-lg font-bold text-white">Easy Returns</h3>
            <p className="mt-2 text-sm text-neutral-400">
              Changed your mind? Return within the policy period.
            </p>
          </div>
          <div className="rounded-3xl border border-neutral-800 bg-neutral-900 p-7 transition hover:border-amber-500/50">
            <p className="text-xl sm:text-2xl md:text-3xl lg:text-4xl">🛡️</p>
            <h3 className="mt-4 text-base md:text-lg font-bold text-white">Warranty</h3>
            <p className="mt-2 text-sm text-neutral-400">
              Warranty coverage on selected products.
            </p>
          </div>
          <div className="rounded-3xl border border-neutral-800 bg-neutral-900 p-7 transition hover:border-amber-500/50">
            <p className="text-xl sm:text-2xl md:text-3xl lg:text-4xl">📦</p>
            <h3 className="mt-4 text-base md:text-lg font-bold text-white">Bulk Orders</h3>
            <p className="mt-2 text-sm text-neutral-400">
              Buy more for your shop or business.
            </p>
          </div>
          <div className="rounded-3xl border border-neutral-800 bg-neutral-900 p-7 transition hover:border-amber-500/50">
            <p className="text-xl sm:text-2xl md:text-3xl lg:text-4xl">🎧</p>
            <h3 className="mt-4 text-base md:text-lg font-bold text-white">24/7 Support</h3>
            <p className="mt-2 text-sm text-neutral-400">
              We are here any time you need help.
            </p>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 pb-16 sm:px-6 lg:px-8">
        <div className="rounded-3xl bg-amber-500 px-6 py-12 text-center">
          <h2 className="text-xl sm:text-2xl font-extrabold text-neutral-950 md:text-3xl">
            Need help choosing?
          </h2>
          <NavLink
            to="/products"
            className="mt-6 inline-block rounded-full bg-neutral-950 px-8 py-3 text-sm font-semibold text-white transition hover:bg-neutral-800"
          >
            Browse Products
          </NavLink>
        </div>
      </section>
    </main>
    </>
  );
}

export default Service;