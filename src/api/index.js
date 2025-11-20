import axios from 'axios';
import {setMovieList} from '../slice/movieSlice'
export const getMovies=()=> async dispatch =>{
    const url = "https://api.themoviedb.org/3/movie/popular?api_key=989edc9c657a157eed76b537d0eba030";
    try{
        const response = await axios.get(url);
        dispatch(setMovieList(response.data.results));

    }catch(err){
        return err;
    }
}