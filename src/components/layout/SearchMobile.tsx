import { MagnifyingGlassIcon, XCircleIcon } from "@heroicons/react/24/outline";
import { motion } from "motion/react";
import { ChangeEvent, FormEvent, useEffect, useRef, useState } from "react";
import { NavLink, useLocation, useNavigate } from "react-router-dom";
import useDebounce from "../../hooks/useDebounce";
import PhoneProps from "../../interfaces/PhoneProps";
import { useProductsStore } from "../../store/useProductsStore";

export default function SearchMobile() {
   const [query, setQuery] = useState("");
   const [results, setResults] = useState<PhoneProps[]>([]);
   const [canOpen, setCanOpen] = useState(false);
   const [animateHide, setAnimateHide] = useState(false);

   const phones = useProductsStore((state) => state.phones);

   const debouncedQuery = useDebounce(query);
   const location = useLocation();
   const isSearching = debouncedQuery.length >= 2;

   const navigate = useNavigate();
   const wrapperRef = useRef<HTMLDivElement>(null);
   const inputRef = useRef<HTMLInputElement>(null);
   const closeTimeoutRef = useRef<number | undefined>(undefined);

   useEffect(() => {
      if (isSearching) {
         setResults(
            phones.filter((item) => item.name.toLowerCase().includes(debouncedQuery) || item.brand.toLowerCase().includes(debouncedQuery))
         );
      }
      // eslint-disable-next-line react-hooks/exhaustive-deps
   }, [debouncedQuery]);

   useEffect(() => {
      handleClose();
   }, [location]);

   function handleBlur(e: React.FocusEvent<HTMLDivElement>) {
      if (!wrapperRef.current?.contains(e.relatedTarget)) {
         handleClose();
      }
   }

   function onChangeHandler(e: ChangeEvent<HTMLInputElement>) {
      const value = e.target.value;
      setQuery(value.toLowerCase());
   }

   function handleOpen() {
      window.clearTimeout(closeTimeoutRef.current);

      setAnimateHide(false);
      setCanOpen(true);

      if (inputRef.current) {
         inputRef.current.style.opacity = "1";
         inputRef.current.focus();
      }
   }

   function handleClose() {
      setAnimateHide(true);
      window.clearTimeout(closeTimeoutRef.current);
      closeTimeoutRef.current = window.setTimeout(() => {
         setCanOpen(false);
      }, 200);
   }

   function touchSearchItemHandler() {
      setQuery("");
      handleClose();
   }

   function handleDeleteIcon(e: React.MouseEvent<SVGSVGElement> | React.TouchEvent<SVGSVGElement>) {
      e.stopPropagation();
      setQuery("");
   }

   function handleSubmit(e: FormEvent<HTMLFormElement>) {
      e.preventDefault();
      const trimmed = query.trim();
      if (!trimmed) return;

      navigate(`/phonegrid?q=${encodeURIComponent(trimmed)}`);
      setQuery("");
      inputRef.current?.blur();
   }

   function handleToggle() {
      if (canOpen && !animateHide) {
         inputRef.current?.blur();
         handleClose();
      } else {
         handleOpen();
      }
   }

   return (
      <>
         <div ref={wrapperRef} onBlur={handleBlur} className="lg:hidden">
            <button
               type="button"
               className="group flex items-center p-0 sm:px-2"
               onMouseDown={(e) => e.preventDefault()}
               onClick={handleToggle}
               aria-label="Suche"
               aria-expanded={canOpen && !animateHide}
            >
               <MagnifyingGlassIcon className="w-5 sm:w-6 h-5 sm:h-6 text-gray-900 group-hover:text-yellow-600" />
            </button>

            <div className="top-12 left-0 -z-10 absolute mx-[2.5%] w-[95%]">
               {canOpen && (
                  <>
                     <div onTouchStart={handleClose} className="sm:hidden top-0 left-0 z-20 fixed inset-0 bg-white w-full h-full" />

                     <div onTouchStart={handleClose} className="sm:hidden top-0 left-0 z-20 fixed inset-0 w-screen h-44" />
                  </>
               )}
               <form onSubmit={handleSubmit}>
                  <motion.input
                     ref={inputRef}
                     autoComplete="off"
                     initial={{ opacity: 0 }}
                     animate={{ opacity: canOpen && !animateHide ? 1 : 0 }}
                     transition={{ duration: 0.15 }}
                     className={`sm:hidden left-1/2 z-[60] absolute px-4 w-full border border-gray-900 -translate-x-1/2 transform ${canOpen && !animateHide ? "pointer-events-auto" : "pointer-events-none"}`}
                     name="search"
                     placeholder="Suche"
                     value={query}
                     onChange={(e) => onChangeHandler(e)}
                     onFocus={handleOpen}
                  ></motion.input>
               </form>
               {canOpen && !animateHide && query.length > 0 && (
                  <XCircleIcon
                     className="sm:hidden block top-1 right-[8px] z-[70] absolute w-7 h-7 text-gray-900 hover:text-red-600 transition-all cursor-pointer"
                     onTouchStart={(e) => handleDeleteIcon(e)}
                  />
               )}

               {isSearching && canOpen && (
                  <motion.div
                     initial={{ opacity: 0 }}
                     animate={{ opacity: animateHide ? 0 : 1 }}
                     transition={{ duration: 0.15 }}
                     className="sm:hidden top-6 left-1/2 z-50 absolute flex flex-col bg-white py-6 rounded-b-lg w-full h-min overflow-y-auto -translate-x-1/2"
                  >
                     {results.length > 0 ? (
                        <ul>
                           {results.map((result: PhoneProps) => (
                              <NavLink key={result.id} to={`/phonedetail/${result.id}`}>
                                 <li className="border-b-2" onClick={touchSearchItemHandler}>
                                    <span className="flex items-center m-auto p-0 py-1 w-64 text-sm">
                                       <img alt="" className="mr-2 size-9 object-contain" src={`${result.img}-1.jpg`} />
                                       <span className="p-0 font-bold">{result.brand}</span>
                                       <span className="font-medium">{result.name}</span>
                                    </span>
                                 </li>
                              </NavLink>
                           ))}
                        </ul>
                     ) : (
                        <span>Keine Suchergebnisse</span>
                     )}
                  </motion.div>
               )}
            </div>
         </div>
      </>
   );
}
