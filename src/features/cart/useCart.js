import useSWR from "swr"; 
import app from "../../services/axios"

const fetcher = (url) => app.get(url).then(({ data }) => data);

export const useCart = () => {
  const { mutate, data :cart = []} = useSWR("/cart", fetcher);

  const addToCart = async (item) => {
    await app.post("/cart", { ...item, quantity: 1 });
    mutate()
  };

  const updateQuantity = async ({ id, quantity }) => {
    await app.patch(`/cart/${id}`, { quantity });
      mutate()
  };

  const removeItem = async(id)=>{
    await app.delete(`/cart/${id}`);
    mutate()
  }
  const removeCart = async()=>{
    await app.delete("/cart")
    mutate()
  }

  return{cart,addToCart,updateQuantity,removeCart}
};
