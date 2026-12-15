import Heading from "../components/layout/Heading";
import RedirectButton from "../components/ui/RedirectButton";
import usePageTitle from "../hooks/usePageTitle";

export default function NotFound() {
   usePageTitle("Seite nicht gefunden");
   return (
      <>
         <Heading>Seite nicht gefunden</Heading>
         <div className="flex flex-col items-center bg-white py-8 border border-gray-900 rounded-lg">
            <RedirectButton clickPath={""} text={["Diese Seite existiert nicht.", "Zur Startseite"]} />
         </div>
      </>
   );
}
