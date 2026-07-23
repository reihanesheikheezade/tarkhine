import http from "./axios";

export const fetcher = (url) => http.get(url).then(({ data }) => data);


