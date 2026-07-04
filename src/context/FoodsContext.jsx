import { createContext, useContext } from "react";
import useFetch from "../hooks/useFetch";


const FoodsContext = createContext();

export function FoodsProvider({ children }) {
  const { isLoading, data: iraniFoods } = useFetch("/foods?category=iraniFoods");

  return (
    <FoodsContext.Provider value={{ isLoading, iraniFoods }}>
      {children}
    </FoodsContext.Provider>
  );
}

export const useFoods = () => {
  return useContext(FoodsContext);
};
