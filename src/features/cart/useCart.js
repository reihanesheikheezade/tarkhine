import useSWR from "swr";

import { SWR_KEYS } from "../../constants/swrKeys";
import { fetcher } from "../../services/fetcher";
import http from "../../services/axios";

export const useCart = () => {
  const { mutate, data: cart = [] } = useSWR(SWR_KEYS.CART, fetcher);
  const addToCart = async (item) => {
    await http.post("/cart", { ...item, quantity: 1 });
    mutate();
  };

  const removeCartItem = async (id) => {
    await http.delete(`/cart/${id}`);
    mutate();
  };

  const updateQuantity = async ({ id, quantity }) => {
    await http.patch(`/cart/${id}`, { quantity });
    mutate();
  };
  const removeCart = async () => {
    await http.delete("/cart");
    mutate();
  };

  return {
    cart,
    addToCart,
    removeCartItem,
    updateQuantity,
    removeCart,
  };
};

// import useSWR from "swr";
// import useSWRMutation from "swr/mutation";
// import {
//   addToCartFetcher,
//   getCartFetcher,
//   removeCartFetcher,
//   removeCartItemFetcher,
//   updateQuantityFetcher,
// } from "../../services/cartApi";

// export const useCart = () => {

//   const {
//     data: cart = [],
//     error,
//     isLoading,
//     mutate,
//   } = useSWR("/cart", getCartFetcher);

//   const { trigger: addToCart, isMutating: isAdding } = useSWRMutation(
//     "/cart",
//     addToCartFetcher,
//     { onSuccess: () => mutate() },
//   );

//   const { trigger: updateQuantity, isMutating: isUpdating } = useSWRMutation(
//     "/cart",
//     updateQuantityFetcher,
//     { onSuccess: () => mutate() },
//   );

//   const { trigger: removeCartItem, isMutating: isRemoving } = useSWRMutation(
//     "/cart",
//     removeCartItemFetcher,
//     { onSuccess: () => mutate() },
//   );

//   const { trigger: removeCart, isMutating: isClearing } = useSWRMutation(
//     "/cart",
//     removeCartFetcher,
//     { onSuccess: () => mutate() },
//   );

//   return {
//     cart,
//     error,
//     isLoading,
//     isAdding,
//     isUpdating,
//     isRemoving,
//     isClearing,
//     addToCart,
//     updateQuantity,
//     removeCartItem,
//     removeCart,
//   };

// };
