import axios from 'axios';

// Base da URL:https://api.themoviedb.org/3/
// URL DA API: // https://api.themoviedb.org/3/movie/now_playing?api_key=1a9a5f6b0f649fc8eb8d8615442ddc53&language=pt-BR


const api = axios.create({
    baseURL: 'https://api.themoviedb.org/3/'
})


export default api;