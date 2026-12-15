import { NavLink } from "react-router-dom";

export default function RedirectButton({ clickPath, text }: { clickPath: string; text: string[] }) {
   return (
      <>
         <div className="flex flex-col justify-center gap-3 px-4">
            <span className="text-wrap">{text[0]}</span>
            <NavLink to={`/${clickPath}`} className="flex justify-center items-center rounded-lg big-button press">
               {text[1]}
            </NavLink>
         </div>
      </>
   );
}
