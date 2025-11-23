import axios from 'axios';
import {setLanguage, setMovieList} from '../slice/movieSlice'
const url = "https://api.themoviedb.org/3/movie/popular?api_key=989edc9c657a157eed76b537d0eba030";
export const getMovies=()=> async dispatch =>{
    try{
        const response = await axios.get(url);
        dispatch(setMovieList(response.data.results));

    }catch(err){
        return err;
    }
}
export const getAllgerne = () => async dispatch =>{
    try{
        const {data} = await axios.get(url);
        const languages = data.results.map(item => item.original_language);

    // remove duplicate languages
    const uniqueLanguages = [...new Set(languages)];

    dispatch(setLanguage(uniqueLanguages));
    }catch(err){
        return err;
    }
}