import { NavLink } from "react-router-dom";

function Footer() {
  return (
    <>
    <footer className="border-t border-neutral-800 bg-neutral-900 text-neutral-400">
      <div className="mx-auto grid max-w-7xl grid-cols-2 gap-x-6 gap-y-5 px-4 py-6 sm:py-12 sm:px-6 md:py-16 lg:grid-cols-4 lg:gap-10 lg:px-8">
        <div className="col-span-2 lg:col-span-1">
          <NavLink to="/" className="flex items-center gap-2">
            <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-indigo-600 text-lg font-bold text-neutral-950">
              S
            </span>
            <span className="text-xl font-bold tracking-tight text-white">
              Shop<span className="text-indigo-600">Zone</span>
            </span>
          </NavLink>
          <p className="mt-4 max-w-xs text-sm leading-relaxed">
            Your one-stop store for beauty, fragrances, furniture, groceries
            and more. Quality products at honest prices.
          </p>

          <div className="mt-6 flex gap-3">
            <a href="#" aria-label="Facebook" className="flex h-10 w-10 items-center justify-center rounded-full border border-neutral-800 text-sm font-bold transition hover:border-amber-500 hover:bg-amber-500 hover:text-neutral-950">f</a>
            <a href="#" aria-label="Instagram" className="flex h-10 w-10 items-center justify-center rounded-full border border-neutral-800 text-sm font-bold transition hover:border-amber-500 hover:bg-amber-500 hover:text-neutral-950">in</a>
            <a href="#" aria-label="Twitter" className="flex h-10 w-10 items-center justify-center rounded-full border border-neutral-800 text-sm font-bold transition hover:border-amber-500 hover:bg-amber-500 hover:text-neutral-950">X</a>
            <a href="#" aria-label="YouTube" className="flex h-10 w-10 items-center justify-center rounded-full border border-neutral-800 text-sm font-bold transition hover:border-amber-500 hover:bg-amber-500 hover:text-neutral-950">▶</a>
          </div>
        </div>

        <div>
          <h4 className="text-sm font-semibold uppercase tracking-widest text-white">Quick Links</h4>
          <ul className="mt-5 space-y-3 text-sm sm:text-base">
            <li><NavLink to="/" className="transition hover:text-amber-400">Home</NavLink></li>
            <li><NavLink to="/about" className="transition hover:text-amber-400">About</NavLink></li>
            <li><NavLink to="/products" className="transition hover:text-amber-400">Products</NavLink></li>
            <li><NavLink to="/services" className="transition hover:text-amber-400">Services</NavLink></li>
          </ul>
        </div>

        <div>
          <h4 className="text-sm font-semibold uppercase tracking-widest text-white">Categories</h4>
          <ul className="mt-5 space-y-3 text-sm sm:text-base">
            <li><NavLink to="/products" className="transition hover:text-amber-400">Beauty</NavLink></li>
            <li><NavLink to="/products" className="transition hover:text-amber-400">Fragrances</NavLink></li>
            <li><NavLink to="/products" className="transition hover:text-amber-400">Furniture</NavLink></li>
            <li><NavLink to="/products" className="transition hover:text-amber-400">Groceries</NavLink></li>
          </ul>
        </div>

        <div className="col-span-2 lg:col-span-1">
          <h4 className="text-sm font-semibold uppercase tracking-widest text-white">Contact Us</h4>
          <ul className="mt-5 space-y-3 text-sm sm:text-base">
            <li className="flex items-start gap-3">
              <span>📍</span>
              <span>Kolkata, West Bengal, India</span>
            </li>
            <li className="flex items-start gap-3">
              <span>📞</span>
              <span>+91 98765 43210</span>
            </li>
            <li className="flex items-start gap-3">
              <span>✉️</span>
              <span className="break-all">support@shopzone.com</span>
            </li>
          </ul>

          <div className="mt-6 flex max-w-sm overflow-hidden rounded-full border border-neutral-800 bg-neutral-900 focus-within:border-amber-500">
            <input
              type="email"
              placeholder="Your email"
              className="min-w-0 flex-1 bg-transparent px-5 py-2.5 text-sm text-white outline-none placeholder:text-neutral-600"
            />
            <button className="bg-amber-500 px-5 text-sm font-bold text-neutral-950 transition hover:bg-amber-400">
              Join
            </button>
          </div>
        </div>
      </div>

      <div className="border-t border-neutral-800">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-3 px-4 py-6 text-center text-xs sm:flex-row sm:px-6 sm:text-left lg:px-8">
          <p>© 2026 ShopZone. All rights reserved.</p>
          <div className="flex gap-6">
            <a href="#" className="transition hover:text-amber-400">Privacy Policy</a>
            <a href="#" className="transition hover:text-amber-400">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
    </>
  );
}

export default Footer;