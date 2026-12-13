import { User } from "@supabase/supabase-js";
import { supabase } from "../supabaseClient";

const name = "local-cart";

export function getLocalArray(): number[] {
   const local = localStorage.getItem(name);
   if (local && local !== undefined) {
      try {
         return JSON.parse(local);
      } catch (error) {
         console.error(error);
         return [];
      }
   } else {
      return [];
   }
}

export function clearLocalIDs() {
   localStorage.setItem(name, "[]");
}

export function setLocalStorage(id: number) {
   const currentArray = getLocalArray();
   if (!currentArray.includes(id)) {
      const newArray = [...currentArray, id];
      localStorage.setItem(name, JSON.stringify(newArray));
      window.dispatchEvent(new Event("ls-updated"));
   }
}

export function removeFromLocal(id: number) {
   const currentArray = getLocalArray();
   if (currentArray.includes(id)) {
      const newArray = currentArray.filter((item) => item !== id);
      localStorage.setItem(name, JSON.stringify(newArray));
   }
}

export async function syncDBCart(user: User) {
   const currentArray = getLocalArray();
   if (currentArray.length === 0) {
      return;
   }

   const rows = currentArray.map((id) => ({ user_id: user.id, prod_id: id }));

   const { error } = await supabase.from("cart").upsert(rows, { onConflict: "user_id, prod_id", ignoreDuplicates: true });

   if (error) {
      console.error(error.message);
   } else {
      clearLocalIDs();
   }
}
