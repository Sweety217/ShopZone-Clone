function ProductCard({ product }) {
  const { title, thumbnail, category, price, rating,description, discountPercentage } =
    product;

  const oldPrice = (price / (1 - discountPercentage / 100)).toFixed(2);

  return (
    <>
    <div className="group flex flex-col overflow-hidden rounded-2xl border border-neutral-800 bg-neutral-900 transition duration-300 hover:-translate-y-1 hover:border-amber-500/50 hover:shadow-xl hover:shadow-amber-500/10 sm:rounded-3xl">
      <div className="relative flex aspect-square items-center justify-center bg-neutral-300 p-3 sm:p-5">
        <img
          src={thumbnail}
          alt={title}
          className="h-full w-full object-contain transition duration-300 group-hover:scale-105"
        />

        <span className="absolute left-2 top-2 rounded-full bg-amber-500 px-2 py-0.5 text-[10px] font-bold text-neutral-950 sm:left-3 sm:top-3 sm:px-3 sm:py-1 sm:text-xs">
          -{Math.round(discountPercentage)}%
        </span>

        <span className="absolute right-2 top-2 rounded-full bg-neutral-950/80 px-2 py-0.5 text-[10px] font-semibold text-amber-400 backdrop-blur sm:right-3 sm:top-3 sm:px-2.5 sm:py-1 sm:text-xs">
          ★ {rating}
        </span>
      </div>

      <div className="flex flex-1 flex-col p-3 sm:p-5">
        <p className="text-[10px] font-semibold uppercase tracking-widest text-amber-400 sm:text-xs">
          {category}
        </p>

        <h3 className="mt-1 line-clamp-1 text-sm font-bold text-white sm:mt-2 sm:text-base">
          {title}
        </h3>
    <p className="line-clamp-2 text-base text-white/55">{description}</p>
        <div className="mt-auto flex flex-col gap-3 pt-4 sm:flex-row sm:items-end sm:justify-between sm:pt-5">
          <div>
            <p className="text-lg font-extrabold text-white sm:text-xl">${price}</p>
            <p className="text-xs text-neutral-500 line-through">${oldPrice}</p>
          </div>

          <button className="w-full rounded-full bg-amber-500 px-4 py-2 text-xs font-bold text-neutral-950 transition hover:bg-amber-400 sm:w-auto sm:px-5 sm:py-2.5">
            Add to Cart
          </button>
        </div>
      </div>
    </div>
    </>
  );
}

export default ProductCard;