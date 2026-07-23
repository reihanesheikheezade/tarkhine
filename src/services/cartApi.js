import app from "./axios";

export const getCartFetcher = (url) => app.get(url).then(({ data }) => data);

export const addToCartFetcher = (url, { arg }) =>
  app.post(url, { ...arg, quantity: 1 }).then(({ data }) => data);

export const updateQuantityFetcher = (url, { arg }) =>
  app
    .patch(`/cart/${arg.id}`, { quantity: arg.quantity })
    .then(({ data }) => data);

export const removeCartItemFetcher = (url, { arg }) =>
  app.delete(`/cart/${arg}`).then(({ data }) => data);

export const removeCartFetcher = (url) =>
  app.delete("/cart").then(({ data }) => data);
