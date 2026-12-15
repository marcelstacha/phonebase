import { useState } from "react";
import OrdersProps from "../interfaces/OrdersProps";
import { SHIPPING_COST } from "../utils/constants";
import { formatDate, formatPrice } from "../utils/utils";
import OrderRow from "./OrderRow";

interface OrderSingleProps {
   item: OrdersProps[];
}

export default function OrderSingle({ item }: OrderSingleProps) {
   const [isOpen, setIsOpen] = useState(false);

   const sum = item.reduce((acc, order) => acc + order.price, 0);

   function handleOpen() {
      setIsOpen((prev) => !prev);
   }

   const firstRow = item[0];
   const dateString = formatDate(firstRow.created_at);

   return (
      <>
         <div
            className="order-grouped bg-white hover:bg-gray-100 mb-4 p-2 md:p-4 md:px-6 rounded-lg text-xs md:text-sm leading-[1.1] cursor-pointer"
            onClick={handleOpen}
         >
            <button type="button" className="flex justify-center gap-1 my-1 p-0 w-full" aria-expanded={isOpen}>
               <span>
                  <b>#{firstRow.order_id}</b>
               </span>
               <span>({dateString})</span>
            </button>

            {isOpen && (
               <>
                  <hr className="bg-gray-600 hover:bg-gray-900 mb-4 h-[2px]" />

                  {item.map((order) => (
                     <OrderRow order={order} key={order.id} />
                  ))}

                  <div className="flex flex-row justify-end gap-2 mt-2 text-[0.65rem] sm:text-base md:text-lg lg:text-lg">
                     <span>Versand:</span>
                     <span className="font-bold price">+ {formatPrice(SHIPPING_COST)}</span>
                  </div>
                  <hr className="bg-gray-600 hover:bg-gray-900 my-2 h-[2px]" />
                  <div className="flex flex-row justify-end gap-2 md:mt-4 mr-1 text-[0.65rem] sm:text-base md:text-lg lg:text-xl">
                     <div>Gesamt:</div>
                     <div className="font-bold underline price">{formatPrice(sum + SHIPPING_COST)}</div>
                  </div>
               </>
            )}
         </div>
      </>
   );
}
