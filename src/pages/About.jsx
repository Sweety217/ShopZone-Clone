import { NavLink } from "react-router-dom";

function About() {
  return (
    <>
    <main className="bg-neutral-950 text-neutral-300">
      <section className="border-b border-neutral-800 px-4 py-16 text-center sm:py-24">
        <h1 className="text-2xl md:text-4xl font-extrabold text-white lg:text-5xl">
          About <span className="text-amber-400">Us</span>
        </h1>
        <p className="mx-auto text-sm sm:text-base md:text-lg mt-4 max-w-xl text-neutral-400">
          Beauty, fragrances, furniture, groceries and more, all in one simple
          store.
        </p>
      </section>

      <section className="mx-auto grid max-w-7xl items-center gap-10 px-4 py-16 sm:px-6 lg:grid-cols-2 lg:gap-16 lg:px-8">
        <div className="flex aspect-video items-center justify-center rounded-3xl bg-amber-50 p-6">
          <img
            src="https://cdn.dummyjson.com/product-images/furniture/annibale-colombo-sofa/1.webp"
            alt="Our products"
            className="h-full w-full object-cover"
          />
        </div>

        <div>
          <p className="text-xs font-semibold uppercase tracking-widest text-amber-400">
            Our story
          </p>
          <h2 className="mt-3 text-xl sm:text-2xl md:text-3xl font-extrabold text-white">
            One store for everything you need
          </h2>
          <p className="mt-4 leading-relaxed text-neutral-400 text-sm sm:text-base md:text-lg">
            We started with a simple idea: shopping should be easy and honest.
            We pick every product with care and deliver it fresh, safe and on
            time.
          </p>
        </div>
      </section>

      <section className="border-y border-neutral-800 bg-neutral-900/40">
        <div className="mx-auto grid max-w-7xl gap-5 px-4 py-16 sm:px-6 md:grid-cols-3 lg:px-8">
          <div className="rounded-3xl border border-neutral-800 bg-neutral-900 p-7">
            <p className="text-xl sm:text-2xl md:text-3xl">⭐</p>
            <h3 className="mt-4 text-base md:text-lg font-bold text-white">Quality first</h3>
            <p className="mt-2 text-sm text-neutral-400">
              Only the best products reach your home.
            </p>
          </div>
          <div className="rounded-3xl border border-neutral-800 bg-neutral-900 p-7">
            <p className="text-xl sm:text-2xl md:text-3xl">🤝</p>
            <h3 className="mt-4 text-base md:text-lg font-bold text-white">Honest pricing</h3>
            <p className="mt-2 text-sm text-neutral-400">
              Clear prices and real discounts.
            </p>
          </div>
          <div className="rounded-3xl border border-neutral-800 bg-neutral-900 p-7">
            <p className="text-xl sm:text-2xl md:text-3xl">💬</p>
            <h3 className="mt-4 text-base md:text-lg font-bold text-white">Customer care</h3>
            <p className="mt-2 text-sm text-neutral-400">
              Our team is always ready to help.
            </p>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="rounded-3xl bg-amber-500 px-6 py-12 text-center">
          <h2 className="text-xl sm:text-2xl font-extrabold text-neutral-950 md:text-3xl">
            Ready to start shopping?
          </h2>
          <NavLink
            to="/products"
            className="mt-6 inline-block rounded-full bg-neutral-950 px-8 py-3 text-sm font-semibold text-white transition hover:bg-neutral-800"
          >
            Shop Now
          </NavLink>
        </div>
      </section>
    </main>
    </>
  );
}

export default About;