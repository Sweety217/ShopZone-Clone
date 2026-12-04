import { useContext } from "react";
import Cards from "../component/Cards";
import { ProductContext } from "../ProductData/ProductContext";

function Product() {
    const product = useContext(ProductContext);
    return(
        <>
<section className="relative overflow-hidden border-b border-neutral-800 bg-neutral-900">
  <div className="absolute left-1/2 top-0 h-60 w-lg -translate-x-1/2 rounded-full bg-amber-500/10 blur-3xl" />

  <div className="relative mx-auto max-w-7xl px-4 py-14 text-center sm:px-6 sm:py-20 lg:px-8">
    <span className="inline-flex items-center gap-2 rounded-full border border-amber-400/40 bg-amber-400/10 px-3 py-1.5 text-[10px] font-semibold uppercase tracking-widest text-amber-300 sm:px-4 sm:text-xs">
      <span className="h-2 w-2 rounded-full bg-amber-400" />
      Our Collection
    </span>

    <h1 className="mt-5 text-2xl sm:text-3xl font-extrabold text-white md:text-5xl lg:text-6xl">
      Explore all <span className="text-amber-400">products</span>
    </h1>

    <p className="mx-auto mt-4 max-w-xl text-base text-neutral-400 md:text-lg">
      Beauty, fragrances, furniture, groceries and more. Find everything you
      need at honest prices.
    </p>
  </div>
</section>
           <div className="p-5 sm:p-8 md:p-10 productCards gap-5 md:gap-7 bg-neutral-950">
             {
                product?.map((item)=>(
                    <Cards key={item.id} product={item} />
                ))
            }
           </div>
        </>
    )
}
export default Product;