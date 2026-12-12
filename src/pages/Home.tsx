import { AnimatePresence, motion } from "motion/react";
import { useEffect } from "react";
import { NavLink } from "react-router-dom";
import BestPhones from "../components/home/BestPhones";
import Brands from "../components/home/Brands";
import ShuffledGrid from "../components/home/ShuffledGrid";
import Splash from "../components/home/Splash";
import Heading from "../components/layout/Heading";
import { useProductsStore } from "../store/useProductsStore";

export default function Home() {
   const phones = useProductsStore((state) => state.phones);
   const fetchProducts = useProductsStore((state) => state.fetchProducts);

   useEffect(() => {
      fetchProducts();
   }, [fetchProducts]);

   return (
      <>
         <Heading>Willkommen!</Heading>
         <AnimatePresence>
            <motion.div
               initial={{ opacity: 0 }}
               animate={{ opacity: 1 }}
               exit={{ opacity: 0 }}
               transition={{ duration: 0.2 }}
               className="flex flex-col justify-center bg-white p-2 lg:p-10 border border-gray-900 rounded-xl text-sm lg:text-lg text-nowrap"
            >
               <NavLink to="/phonegrid">
                  <Splash />
               </NavLink>
               <ShuffledGrid />
               <hr className="bg-gray-200 my-8 md:h-[3px] blockh-[2px]" />
               <BestPhones phones={phones} />
               <hr className="bg-gray-200 my-8 md:h-[3px] blockh-[2px]" />
               <Brands />
            </motion.div>
         </AnimatePresence>
      </>
   );
}
