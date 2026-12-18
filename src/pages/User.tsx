import { FormEvent, useEffect, useRef, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import Heading from "../components/layout/Heading";
import OrderList from "../components/OrderList";
import usePageTitle from "../hooks/usePageTitle";
import { useAuthStore } from "../store/useAuthStore";
import { useOrdersStore } from "../store/useOrdersStore";

export default function User() {
   const navigate = useNavigate();
   usePageTitle("Profil");

   const orders = useOrdersStore((state) => state.orders);
   const fetchOrders = useOrdersStore((state) => state.fetchOrders);

   const login = useAuthStore((state) => state.login);
   const logout = useAuthStore((state) => state.logout);
   const error = useAuthStore((state) => state.error);
   const user = useAuthStore((state) => state.user);
   const userID = useAuthStore((state) => state.user?.id);

   const locationState = useLocation().state;

   const isFromCart = locationState?.from === "cart";

   useEffect(() => {
      fetchOrders();
   }, [fetchOrders, userID]);

   let orderNumberText = "";

   switch (orders.length) {
      case 0:
         orderNumberText = "Keine Bestellungen";
         break;
      case 1:
         orderNumberText = "1 Bestellung";
         break;
      default:
         orderNumberText = orders.length.toString() + " Bestellungen";
         break;
   }

   async function handleLogin(e: FormEvent<Element>) {
      await login(e);
      const loggedInUser = useAuthStore.getState().user;
      if (loggedInUser && isFromCart) {
         navigate("/checkout", { replace: true });
      }
   }

   const scrollToTop = () => {
      window.scrollTo({ top: 0, behavior: "smooth" });
   };

   const [borderColor, setBorderColor] = useState("border-gray-900");
   const prevUser = useRef(user);

   useEffect(() => {
      const prev = prevUser.current;
      prevUser.current = user;

      if (prev === null && user !== null) {
         setBorderColor("border-accent");
         const timeout = setTimeout(() => setBorderColor("border-gray-900"), 2500);
         return () => clearTimeout(timeout);
      } else if (prev !== null && user === null) {
         setBorderColor("border-red-600");
         const timeout = setTimeout(() => setBorderColor("border-gray-900"), 2500);
         return () => clearTimeout(timeout);
      }
   }, [user]);

   return (
      <>
         <Heading>Profil</Heading>
         <div
            className={`flex flex-col justify-center m-auto p-6 sm:p-8 lg:p-10 text-sm sm:text-base lg:text-lg text-nowrap bg-white border ${borderColor} rounded-lg transition-colors duration-1000`}
         >
            {user ? (
               <>
                  <div>Nutzer</div>
                  <div>{user.email}</div>
                  <div className="font-semibold text-[#277e17]">Angemeldet</div>
                  <hr className="my-4" />
                  <div>Nutzer ID:</div>
                  <div className="text-[0.6rem] sm:text-[0.84rem]">{user.id}</div>
                  <button className="hover:bg-red-600 border border-gray-900 hover:text-white text-sm sm:text-base big-button" onClick={logout}>
                     Ausloggen
                  </button>
                  <hr className="mt-8 mb-6" />
                  <h2 className="mb-3">{orderNumberText}</h2>
                  <OrderList />
                  <button className="xl:hidden block border border-gray-900 text-sm sm:text-base big-button" onClick={scrollToTop}>
                     Nach oben
                  </button>
               </>
            ) : (
               <div className="flex flex-col justify-center">
                  {error && <div className="flex justify-center mb-8 font-semibold text-red-500">Falsche Login-Daten</div>}
                  <form className="flex flex-col gap-4 hover:bg-opacity-50 m-auto" onSubmit={handleLogin}>
                     <input name="email" type="email" placeholder="E-Mail" />
                     <input className="" name="password" type="password" placeholder="Passwort" />
                     <button className="big-button" type="submit">
                        Login
                     </button>
                  </form>
               </div>
            )}
         </div>
      </>
   );
}
