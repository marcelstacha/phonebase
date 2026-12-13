import { useEffect } from "react";
import { useNavigate } from "react-router-dom";

import CartList from "../components/CartList";
import Heading from "../components/layout/Heading";
import QuantityDisplay from "../components/ui/QuantityDisplay";

import Loading from "../components/ui/Loading";
import RedirectButton from "../components/ui/RedirectButton";
import { useAuthStore } from "../store/useAuthStore";
import { useCartStore } from "../store/useCartStore";
import { formatPrice } from "../utils/utils";

export default function Cart() {
   const cart = useCartStore((state) => state.cart);
   const isLoading = useCartStore((state) => state.isLoading);
   const fetchCart = useCartStore((state) => state.fetchCart);
   const user = useAuthStore((state) => state.user);
   const userID = useAuthStore((state) => state.user?.id);

   const navigate = useNavigate();

   useEffect(() => {
      fetchCart();
   }, [fetchCart, userID]);

   function cartSum() {
      return cart.reduce((acc, row) => acc + row.price, 0);
   }

   function handleClick() {
      if (user) {
         navigate("/checkout");
      } else {
         navigate("/user");
      }
   }

   return (
      <>
         <Heading>Warenkorb</Heading>
         <div className="flex flex-col justify-center items-center bg-white p-0 py-4 sm:py-6 md:py-8 border border-gray-900 rounded-lg min-h-20 text-sm lg:text-lg text-nowrap">
            {isLoading && user && cart.length === 0 ? (
               <Loading />
            ) : cart.length > 0 ? (
               <>
                  <QuantityDisplay isCart={true} filtered={cart} user={user} />
                  <CartList cart={cart} />

                  <div className="flex flex-row justify-center gap-2 mt-4 md:mt-6 w-full text-base sm:text-base md:text-xl">
                     <span>Zwischensumme:</span>
                     <span className="font-bold underline price">{formatPrice(cartSum())}</span>
                  </div>

                  <button onClick={handleClick} className="hover:bg-accent mt-3 md:mt-6 mb-2 big-button">
                     Zur Kasse
                  </button>
               </>
            ) : (
               <RedirectButton clickPath={"phonegrid"} text={["Es befinden sich keine Produkte im Warenkorb.", "Produkte finden"]} />
            )}
         </div>
      </>
   );
}
