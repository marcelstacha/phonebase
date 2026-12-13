import { create } from "zustand";
import CartProps from "../interfaces/CartProps";
import { supabase } from "../supabaseClient";
import { getLocalArray, removeFromLocal, setLocalStorage, syncDBCart } from "../utils/localStorageHelper";
import { useAuthStore } from "./useAuthStore";

interface CartState {
   cart: CartProps[];
   isLoading: boolean;
   error: string;

   addToCart: (id: number) => Promise<void>;
   removeFromCart: (id: number) => Promise<void>;
   fetchCart: () => Promise<void>;
   clearCart: () => Promise<void>;
   isItemInCart: (id: number) => boolean;
}

export const useCartStore = create<CartState>()(function (set, get) {
   return {
      cart: [] as CartProps[],
      isLoading: false,
      error: "",

      async fetchCart() {
         const user = useAuthStore.getState().user;
         const local = getLocalArray();

         set({ isLoading: true, error: "" });

         if (!user) {
            if (local.length === 0) {
               set({ cart: [], isLoading: false });
               return;
            } else {
               const { data, error } = await supabase.from("product").select("*").in("id", local);
               if (data) {
                  const guestCart = data.map((item) => ({ ...item, prod_id: item.id }) as CartProps);
                  set({ cart: guestCart });
               }
               if (error) {
                  set({ error: error.message });
               }
            }
            set({ isLoading: false });
            return;
         }

         if (user) {
            if (local.length > 0) {
               await syncDBCart(user);
            }
            const { data, error } = await supabase
               .from("cart_view")
               .select("*")
               .eq("user_id", user.id)
               .order("brand", { ascending: true })
               .order("name", { ascending: true });
            if (data) {
               set({ cart: data });
            }
            if (error) {
               set({ error: error.message });
            }
         }
         set({ isLoading: false });
      },

      async addToCart(id: number) {
         const user = useAuthStore.getState().user;

         if (get().isItemInCart(id)) {
            return;
         }

         set({ isLoading: true });

         try {
            if (user) {
               const { error } = await supabase
                  .from("cart")
                  .upsert({ user_id: user.id.toString(), prod_id: id }, { onConflict: "user_id, prod_id", ignoreDuplicates: true });
               if (error && error.code !== "23505") {
                  console.error(error.message);
               } else {
                  await get().fetchCart();
               }
            } else {
               setLocalStorage(id);
               await get().fetchCart();
            }
         } finally {
            set({ isLoading: false });
         }
      },

      async removeFromCart(id: number) {
         const user = useAuthStore.getState().user;

         const isInCart = get().isItemInCart(id);

         if (!isInCart) {
            return;
         }

         const newCart = get().cart.filter((item) => item.prod_id !== id);
         set({ cart: newCart });

         if (!user) {
            removeFromLocal(id);
         } else {
            const { error } = await supabase.from("cart").delete().eq("prod_id", id).eq("user_id", user.id);
            if (error) {
               console.error(error.message);
               await get().fetchCart();
            }
         }
      },

      async clearCart() {
         const user = useAuthStore.getState().user;
         set({ cart: [] });

         if (user) {
            const { error } = await supabase.from("cart").delete().eq("user_id", user.id);
            if (error) {
               console.error(error.message);
               await get().fetchCart();
            }
         }
      },

      isItemInCart(id: number) {
         return get().cart.some((item) => item.prod_id === id);
      },
   };
});
