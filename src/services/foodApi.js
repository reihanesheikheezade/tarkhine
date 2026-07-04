import app from "./axios";

export const rateProduct = async (url ,{arg})=>{
  const {id , rating}= arg;
  return app.patch(`/iraniFoods/${id}`, {rating})
}