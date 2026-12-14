import { useNavigate } from "react-router-dom";
import { useProductsStore } from "../../store/useProductsStore";
import SubHeading from "../layout/SubHeading";

export default function Brands() {
   const phones = useProductsStore((state) => state.phones);
   const brands = new Set<string>();

   for (const phone of phones) {
      brands.add(phone.brand);
   }

   const brandsArray = [...brands].sort();

   const navigate = useNavigate();

   function handleClick(brand: string) {
      navigate(`/phonegrid?q=${encodeURIComponent(brand)}`);
      window.scrollTo(0, 0);
   }

   return (
      <>
         <SubHeading>Hersteller</SubHeading>
         <div className="gap-2 grid grid-cols-2 sm:grid-cols-3">
            {brandsArray.map((brand) => {
               return (
                  <div
                     key={brand}
                     onClick={() => handleClick(brand)}
                     className="bg-accent md:bg-white md:hover:bg-accent py-4 lg:py-6 border border-gray-600 rounded-xl text-[1.05rem] leading-4 transition duration-100 cursor-pointer"
                  >
                     {brand}
                  </div>
               );
            })}
         </div>
      </>
   );
}
