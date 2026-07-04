import { useRef } from "react";
import useSWRMutation from "swr/mutation";
import { rateProduct } from "../services/foodApi";

export const useDebouncedRating = (products, mutate) => {
  const timerRef = useRef(null);
  const lastRatingRef = useRef(null);

  const { trigger, isMutating } = useSWRMutation("/iraniFoods", rateProduct);

  const rate = (product, value) => {
   
    
    // 1.
    const optimisticProducts = products.map((p) =>
      p.id == product.id ? { ...p, rating: value } : p
    );

    // 2.
    mutate((optimisticProducts,{
      revalidate:false,
      rollbackOnError:true,
    }))

    // 3. 
    lastRatingRef.current ={
      id: product.id ,
      rating:value,
    }

    // 4.
    clearTimeout(timerRef.current);
    timerRef.current = setTimeout(async() => {
      await trigger(lastRatingRef.current);
      mutate()
    }, 1000);

  };

  return {rate, isMutating}
};
