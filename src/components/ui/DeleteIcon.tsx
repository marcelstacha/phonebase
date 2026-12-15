import { TrashIcon } from "@heroicons/react/24/outline";
import CartProps from "../../interfaces/CartProps";
import FavoritesProps from "../../interfaces/FavoritesProps";

interface DeleteIconProps {
   item: CartProps | FavoritesProps;
   style?: string;
   buttonStyle?: string;
   handleDelete?: (itemId: number) => void;
}

export default function DeleteIcon({ handleDelete, item, style, buttonStyle = "" }: DeleteIconProps) {
   const id = item.prod_id;

   return (
      <>
         <button type="button" onClick={() => handleDelete?.(id)} className={`p-0 ${buttonStyle}`} aria-label="Entfernen">
            <TrashIcon
               className={`p-0 lg:pb-2 lg:pt-1 stroke-red-500 will-change-transform group-hover/delete:stroke-red-700 group-hover/delete:scale-110 transition  ${style}`}
            />
         </button>
      </>
   );
}
