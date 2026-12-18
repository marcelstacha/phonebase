import { AuthError, User } from "@supabase/supabase-js";
import { FormEvent } from "react";
import { create } from "zustand";
import { supabase } from "../supabaseClient";
import { clearLocalIDs } from "../utils/localStorageHelper";
import { useCartStore } from "./useCartStore";
import { useFavoritesStore } from "./useFavoritesStore";
import { useOrdersStore } from "./useOrdersStore";

type AuthState = {
   user: User | null;
   error: AuthError | undefined;
   isAuthLoading: boolean;
   fetchUser: () => Promise<void>;
   login: (e: FormEvent) => Promise<void>;
   logout: () => Promise<void>;
};

export const useAuthStore = create<AuthState>()(function (set) {
   return {
      user: null,
      error: undefined,
      isAuthLoading: true,

      async fetchUser() {
         set({ isAuthLoading: true });

         const { data, error } = await supabase.auth.getSession();

         if (data.session) {
            set({ user: data.session.user });
         }
         if (error) {
            console.error(error.message);
         }

         set({ isAuthLoading: false });
      },

      async login(e) {
         e.preventDefault();

         const form = e.target as HTMLFormElement;
         const email = form.email.value;
         const password = form.password.value;

         try {
            const { data, error } = await supabase.auth.signInWithPassword({
               email,
               password,
            });
            if (error) {
               set({ error: error });
            } else if (data) {
               set({ error: undefined, user: data.user });
            }
         } catch (e) {
            console.error(e as AuthError);
         } finally {
            form.reset();
         }
      },

      async logout() {
         await supabase.auth.signOut();
         set({ user: null });
         clearLocalIDs();
         useCartStore.setState({ cart: [] });
         useFavoritesStore.setState({ favorites: [], isLoading: true, loadedUserId: null });
         useOrdersStore.setState({ orders: [] });
      },
   };
});
