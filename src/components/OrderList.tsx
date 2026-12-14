import { useOrdersStore } from "../store/useOrdersStore";
import OrderSingle from "./OrderSingle";

export default function OrderList() {
   const orders = useOrdersStore((state) => state.orders);

   return (
      <div className="relative flex flex-col justify-center m-auto w-full lg:w-[45rem] h-[24rem] sm:h-[32rem] lg:h-[45rem]">
         <div className="pb-14 h-full overflow-y-auto [scrollbar-gutter:stable_both-edges]">
            {orders.map((item) => (
               <OrderSingle key={item[0].order_id} item={item} />
            ))}
         </div>
         <div className="bottom-0 left-0 absolute bg-gradient-to-t from-white via-white to-transparent w-full h-20 pointer-events-none"></div>
      </div>
   );
}
