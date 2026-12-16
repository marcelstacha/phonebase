import { motion } from "motion/react";
import { useEffect, useState } from "react";
import { NavLink } from "react-router-dom";

import PhoneProps from "../../interfaces/PhoneProps";
import { useProductsStore } from "../../store/useProductsStore";
import placeholder from "/placeholder.svg";

export default function ShuffledGrid() {
   const [shuffled, setShuffled] = useState<(PhoneProps & { isFront: boolean })[]>([]);

   const phones = useProductsStore((state) => state.phones);

   const phoneCountStartpage = 24;
   const phoneCountStartpageMobile = 15;

   const placeholderIndices = Array.from({ length: phoneCountStartpage }, (_, i) => i);

   useEffect(() => {
      const indices = Array.from({ length: phones.length }, (_, i) => i);

      const arr: (PhoneProps & {
         isFront: boolean;
      })[] = [];

      if (phones && phones.length > 0 && shuffled.length === 0) {
         for (let i = 0; i < Math.min(phoneCountStartpage, phones.length); i++) {
            const index = Math.floor(Math.random() * indices.length);
            arr.push({
               ...phones[indices[index]],
               isFront: Math.random() > 0.5,
            });
            indices.splice(index, 1);
         }
         setShuffled(arr);
      }
   }, [phones, shuffled.length]);

   return (
      <>
         <NavLink to={"/phonegrid"} className="group block z-50 relative">
            <div className="relative justify-items-center gap-1 grid grid-cols-5 sm:grid-cols-8 2xl:grid-cols-8">
               {shuffled.length === 0
                  ? placeholderIndices.map((index) => (
                       <motion.div
                          key={index}
                          initial={{ opacity: 1 }}
                          animate={{ opacity: 1 }}
                          exit={{ opacity: 0 }}
                          transition={{ duration: 0.5 }}
                       >
                          <img
                             className="sm:m-3 max-w-fit h-14 sm:h-16 md:h-20 lg:h-20 xl:h-32 object-contain"
                             src={placeholder}
                             alt="Platzhalter"
                          />
                       </motion.div>
                    ))
                  : shuffled.map((phone, index) => (
                       <motion.div
                          key={phone.id}
                          initial={{ opacity: 0 }}
                          animate={{ opacity: 1 }}
                          exit={{ opacity: 0 }}
                          transition={{ duration: 0.5 }}
                          className={index >= phoneCountStartpageMobile ? "hidden sm:block" : ""}
                       >
                          <img
                             alt={`${phone.brand} ${phone.name}`}
                             className="sm:m-3 max-w-fit h-12 sm:h-16 md:h-20 lg:h-20 xl:h-32 object-contain"
                             src={`${phone.img}-${phone.isFront ? 2 : 1}.jpg`}
                          ></img>
                       </motion.div>
                    ))}
            </div>{" "}
            <motion.div className="opacity-95" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.15, duration: 1.75 }}>
               <div className="absolute inset-0 flex justify-center items-center">
                  {" "}
                  <span className="p-0 font-bold [-webkit-text-stroke:6px_rgba(0,0,0,1)] sm:[-webkit-text-stroke:8px_rgba(0,0,0,1)] md:[-webkit-text-stroke:10px_rgba(0,0,0,1)] lg:[-webkit-text-stroke:13px_rgba(0,0,0,1)] 2xl:[-webkit-text-stroke:14px_rgba(0,0,0,1)] 2xl:text-[4.2rem] xl:[-webkit-text-stroke:12px_rgba(0,0,0,1)] text-2xl sm:text-4xl md:text-5xl lg:text-6xl transition duration-300">
                     Alle Produkte
                  </span>
               </div>
               <div className="absolute inset-0 flex justify-center items-center">
                  {" "}
                  <span className="p-0 font-bold text-white 2xl:text-[4.2rem] group-hover:text-accent text-2xl sm:text-4xl md:text-5xl lg:text-6xl transition duration-300">
                     Alle Produkte
                  </span>
               </div>
            </motion.div>
         </NavLink>
      </>
   );
}
