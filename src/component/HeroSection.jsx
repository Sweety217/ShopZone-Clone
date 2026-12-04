import { NavLink } from "react-router-dom";
import heroImg from "../../public/GroceryImg.jpg";

function HeroSection() {
  return (
    <>
    <section className="relative w-full overflow-hidden">
      <img
        src={heroImg}
        alt="Fresh groceries"
        className="absolute inset-0 h-full w-full object-cover"
      />

      <div className="absolute inset-0 bg-black/60 sm:bg-linear-to-r sm:from-black/75 sm:via-black/55 sm:to-black/10" />

      <div className="relative mx-auto flex min-h-120 max-w-7xl items-center px-4 pb-16 pt-16 sm:h-144 sm:px-6 sm:pb-20 lg:h-160 lg:px-8">
        <div className="max-w-xl">
          <span className="inline-flex items-center gap-2 rounded-full border border-amber-400/40 bg-amber-400/10 px-3 py-1.5 text-[10px] font-semibold uppercase tracking-widest text-amber-300 backdrop-blur sm:px-4 sm:text-xs">
            <span className="h-2 w-2 rounded-full bg-amber-400" />
            Fresh &amp; Organic
          </span>

          <h1 className="mt-5 text-3xl font-extrabold leading-tight text-white sm:mt-6 sm:text-5xl lg:text-6xl">
            Fresh groceries, delivered to your{" "}
            <span className="text-amber-400">doorstep.</span>
          </h1>

          <p className="mt-4 max-w-md text-sm text-neutral-200 sm:mt-5 sm:text-lg">
            Fruits, vegetables, meat and daily essentials. Handpicked fresh and
            delivered fast, at prices that fit your budget.
          </p>

          <div className="mt-7 flex flex-col gap-3 sm:mt-8 sm:flex-row sm:items-center sm:gap-4">
            <NavLink
              to="/products"
              className="rounded-full bg-amber-500 px-8 py-3.5 text-center text-sm font-bold text-neutral-950 shadow-lg shadow-amber-500/30 transition hover:-translate-y-0.5 hover:bg-amber-400"
            >
              Shop Now →
            </NavLink>
            <NavLink
              to="/about"
              className="rounded-full border border-white/40 bg-white/10 px-8 py-3.5 text-center text-sm font-semibold text-white backdrop-blur transition hover:bg-white hover:text-neutral-950"
            >
              Learn More
            </NavLink>
          </div>
        </div>
      </div>
    </section>
    </>
  );
}

export default HeroSection;