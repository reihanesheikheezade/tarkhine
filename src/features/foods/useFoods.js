import useSWR from "swr";
import app from "../../services/axios";
import { fetcher } from "../../services/fetcher";

export const useFoods = () => {
  const { isLoading, mutate, data:foods = [] } = useSWR("/foods", fetcher);

  const toggleLikeApi = async (url, { arg }) => {
    const { isLiked, id } = arg;
    await app.patch(`/foods/${id}`, { isLiked });
    mutate();
  };

  return { isLoading, mutate, foods, toggleLikeApi };
};

export const useFood =(id)=>{
  const {data:food = {}, isLoading, mutate } = useSWR(`/foods/${id}`, fetcher);
  return {food , isLoading}

}