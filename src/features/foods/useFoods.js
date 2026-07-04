import useSWR from "swr";
import app from "../../services/axios";

const fetcher = (url) => app.get(url).then(({ data }) => data);

export const useFoods = (categoryFood="") => {
  const {
    isLoading,
    mutate,
    data=[],
  } = useSWR(`/foods?category=${categoryFood}`, fetcher);

  const toggleLikeApi = async (url, { arg }) => {
    const {  isLiked ,id} = arg;
    await app.patch(`/foods/${id}`, { isLiked });
  };

  return { isLoading, mutate, data, toggleLikeApi };
};



