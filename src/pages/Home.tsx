import { AnimatePresence, motion } from "motion/react";
import { NavLink } from "react-router-dom";
import BestPhones from "../components/home/BestPhones";
import Brands from "../components/home/Brands";
import ShuffledGrid from "../components/home/ShuffledGrid";
import Splash from "../components/home/Splash";
import Heading from "../components/layout/Heading";
import usePageTitle from "../hooks/usePageTitle";
import { useProductsStore } from "../store/useProductsStore";

export default function Home() {
   usePageTitle("");
   const phones = useProductsStore((state) => state.phones);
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
               <hr className="block bg-gray-200 my-5 lg:my-8 h-[2px] md:h-[3px]" />
               <BestPhones phones={phones} />
               <hr className="block bg-gray-200 my-5 lg:my-8 h-[2px] md:h-[3px]" />
               <Brands />
            </motion.div>
         </AnimatePresence>
      </>
   );
}
