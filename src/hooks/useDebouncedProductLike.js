import { useRef } from "react";
import useSWRMutation from "swr/mutation";
import { useFoods } from "../features/foods/useFoods";

export const useDebouncedProductLike = (categoryFood) => {
  
  const { toggleLikeApi, mutate: getFoods } = useFoods(categoryFood);
   const { trigger } = useSWRMutation("/foods", toggleLikeApi);
  const timerRef = useRef(null);
  const lastActionRef = useRef(null);

  const toggleLike = async (product) => {
   
    // optimistic update on products
    getFoods(
      (current) =>
        current.map((p) =>
          p.id == product.id ? { ...p, isLiked: !p.isLiked } : p
        ),
      false
    );

    // ذخیره اخرین تصمیم
    lastActionRef.current = {
      id: product.id,
      isLiked: !product.isLiked,
    };

    // debounce
    if (timerRef.current) clearTimeout(timerRef.current);
    timerRef.current = setTimeout(async () => {
      await trigger(lastActionRef.current);
      getFoods();
    }, 1000);
  };

  return { toggleLike };
};
