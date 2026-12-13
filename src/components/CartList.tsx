import { AnimatePresence, motion } from "motion/react";
import CartProps from "../interfaces/CartProps";
import CartRow from "./CartRow";

export default function CartList({ cart }: { cart: CartProps[] }) {
   return (
      <>
         <AnimatePresence>
            <div className="m-auto w-full min-[380px]:w-[95%] xl:w-[1175px]">
               <table className="bg-white mt-1 w-full text-xs sm:text-sm md:text-lg">
                  <thead className="text-xs sm:text-sm">
                     <tr>
                        <th>Bild</th>
                        <th>Name</th>
                        <th>Preis</th>
                        <th></th>
                     </tr>
                  </thead>

                  <motion.tbody initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.4 }}>
                     {cart
                        .slice()
                        .sort((a, b) =>
                           a.brand === b.brand ? a.name.localeCompare(b.name, "de", { numeric: true }) : a.brand.localeCompare(b.brand)
                        )
                        .map((item: CartProps) => (
                           <CartRow key={item.prod_id} item={item} />
                        ))}
                  </motion.tbody>
               </table>
            </div>
         </AnimatePresence>
      </>
   );
}
