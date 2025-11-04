 import axios from "axios";

export const BASE_URL = "https://api.themoviedb.org/3";

 const API_KEY = "fa1f14fafbb2346577963b15ae3504fd";  
const ACCESS_TOKEN = "eyJhbGciOiJIUzI1NiJ9.eyJhdWQiOiJmYTFmMTRmYWZiYjIzNDY1Nzc5NjNiMTVhZTM1MDRmZCIsIm5iZiI6MTc2MDUyODcwNC4wNDQ5OTk4LCJzdWIiOiI2OGVmODk0MGYzNWZkZjMzMDlhZWRmOGEiLCJzY29wZXMiOlsiYXBpX3JlYWQiXSwidmVyc2lvbiI6MX0.1nwACOp56WSZUoJwmDjBLQTkaPB5Hov1uIr-QfEd7t4";

 const axiosInstance = axios.create({
  baseURL: BASE_URL,
  headers: {
    Authorization: `Bearer ${ACCESS_TOKEN}`,
  },
});

export const fetchPopularMoviesAPI = async () => {
  const res = await axiosInstance.get("/movie/popular?language=en-US&page=1");
  return res.data.results;
};

export const searchMoviesAPI = async (query) => {
  const res = await axiosInstance.get(`/search/movie?query=${query}&language=en-US&page=1`);
  return res.data.results;
};

export const fetchMovieDetailsAPI = async (id) => {
  const res = await axiosInstance.get(`/movie/${id}?language=en-US`);
  return res.data;
};
