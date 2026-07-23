import { useEffect, useRef } from "react";

export default function useOutsideClick(cb, exceptionId = []) {
  const ref = useRef(null);
 
  
  

  useEffect(() => {
    const handleOutsideClick = (e) => {
    
     const shouldIgnoreClick = Array.isArray(exceptionId)
  ? exceptionId.some((id) => e.target.closest(`#${id}`))
  : false;
      
      // if (shouldIgnoreClick) {
      //   console.log(33 ,"sort");
      // }
      // if (dataId && e.target.closest(`[data-id="${dataId}"]`)) return;
      // اگر داخل مودال کلیک شده → هیچ کاری نکن
      // if (ref.current && !ref.current.contains(e.target)) {
      //   cb();
      //   console.log(44);
      // }

      if (
        ref.current &&
        !ref.current.contains(e.target) &&
        !shouldIgnoreClick
      ) {
        cb();
       
        
      }
    };
    document.addEventListener("mousedown", handleOutsideClick);
    return () => document.removeEventListener("mousedown", handleOutsideClick);
  }, [ref, cb]);
  return ref;
}
