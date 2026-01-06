import axios from "axios";

const UNSPLASH_KEY = import.meta.env.VITE_UNSPLASH_KEY;
const TENOR_KEY = import.meta.env.VITE_TENOR_KEY;
const PEXELS_KEY = import.meta.env.VITE_PEXELS_KEY;

export function fetchPhotos(query){
    const response = axios.get(`https://api.unsplash.com/search/photos?query=${query}&client_id=${UNSPLASH_KEY}`)
    return response;
}