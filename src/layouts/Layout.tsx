import { Outlet } from "react-router-dom";
import Footer from "../components/layout/Footer";
import TopBanner from "../components/layout/TopBanner";
import Loading from "../components/ui/Loading";
import { useAuthStore } from "../store/useAuthStore";

export default function Layout() {
   const isAuthLoading = useAuthStore((state) => state.isAuthLoading);

   return (
      <>
         <div className="flex flex-col px-2 md:px-4">
            <TopBanner />
            <main className="flex-grow">{isAuthLoading ? <Loading /> : <Outlet />}</main>
            <Footer />
         </div>
      </>
   );
}
