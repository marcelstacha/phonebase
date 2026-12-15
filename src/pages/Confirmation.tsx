import { CheckBadgeIcon, UserCircleIcon } from "@heroicons/react/24/outline";
import { AnimatePresence, motion } from "motion/react";
import { NavLink } from "react-router-dom";
import Heading from "../components/layout/Heading";
import usePageTitle from "../hooks/usePageTitle";

export default function Confirmation() {
   usePageTitle("Bestellung abgeschlossen");
   return (
      <>
         <AnimatePresence>
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 1.5 }}>
               <div className="mt-16 md:mt-36">
                  <Heading>Vielen Dank für Ihren Einkauf!</Heading>
               </div>
               <CheckBadgeIcon className="stroke-green-500 m-auto my-8 md:my-16 w-24" />
               <NavLink
                  to="/user"
                  className="group flex flex-row justify-center items-center gap-2 bg-transparent bg-white hover:bg-accent m-auto px-4 py-4 border border-gray-900 rounded-lg w-fit sm:w-64 text-lg active:scale-[0.96] transition"
               >
                  <span>Bestellungen</span>
                  <span>
                     <UserCircleIcon className="stroke-primary group-hover:stroke-gray-900 w-7 h-7" />
                  </span>
               </NavLink>
            </motion.div>
         </AnimatePresence>
      </>
   );
}
