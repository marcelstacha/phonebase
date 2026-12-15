import { NavLink } from "react-router-dom";
import { useProductsStore } from "../../store/useProductsStore";
import SubHeading from "../layout/SubHeading";

export default function Brands() {
   const phones = useProductsStore((state) => state.phones);
   const brands = new Set<string>();

   for (const phone of phones) {
      brands.add(phone.brand);
   }

   const brandsArray = [...brands].sort();

   return (
      <>
         <SubHeading>Hersteller</SubHeading>
         <div className="gap-2 grid grid-cols-2 sm:grid-cols-3">
            {brandsArray.map((brand) => {
               return (
                  <NavLink
                     key={brand}
                     onClick={() => window.scrollTo(0, 0)}
                     className="bg-accent md:bg-white hover:bg-accent py-4 lg:py-6 2xl:py-8 xl:py-7 border border-gray-900 rounded-xl text-[1.05rem] lg:text-[1.15rem] 2xl:text-[1.35rem] xl:text-[1.25rem] leading-4 active:scale-[0.96] has-[button:active]:scale-100 transition-all duration-100 cursor-pointer will-change-transform"
                     to={`/phonegrid?q=${encodeURIComponent(brand)}`}
                  >
                     {brand}
                  </NavLink>
               );
            })}
         </div>
      </>
   );
}
