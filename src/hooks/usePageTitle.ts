import { useEffect } from "react";

export default function usePageTitle(title: string) {
   useEffect(() => {
      if (title.length === 0) {
         document.title = `PhoneBase`;
      } else {
         document.title = `PhoneBase - ${title}`;
      }
   }, [title]);
}
