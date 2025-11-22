import {
  Card,
  CardActions,
  CardContent,
  CardMedia,
  Typography,
} from "@mui/material";
import { useSelector } from "react-redux";
import FavoriteIcon from "@mui/icons-material/Favorite";
import IconButton from "@mui/material/IconButton";
import StarIcon from "@mui/icons-material/Star";
import { getMovieByName } from "../utils/SearchMovieName";
export default function MovieCard() {
  const { movieList, searchMovie } = useSelector((state) => state.movie);
  const searchMoviev = getMovieByName( movieList, searchMovie );
  return (
    <div
      style={{
        display: "flex",
        flexDirection: "row",
        flexWrap: "wrap",
        justifyContent: "space-evenly", // Optional → cards go to next row
        gap: "10px", // space between cards
      }}
    >
      {searchMoviev?.length > 0 &&
        searchMoviev.map((movie) => (
          <Card
            key={movie.id}
            sx={{
              width: 300,
              display: "flex",
              flexDirection: "column",
            }}
          >
            <CardMedia
              sx={{ height: 400 }}
              image={`https://image.tmdb.org/t/p/w500${movie.poster_path}`}
            />

            <CardContent sx={{ flexGrow: 1 }}>
              <Typography variant="h5">{movie.title}</Typography>
              <Typography
                variant="body2"
                sx={{
                  display: "-webkit-box",
                  WebkitLineClamp: 3,
                  WebkitBoxOrient: "vertical",
                  overflowX: "hidden",
                  overflowY: "scroll",
                }}
              >
                {movie.overview}
              </Typography>
            </CardContent>
            <CardActions>
              <IconButton aria-label="add to favorites">
                <FavoriteIcon />
              </IconButton>
              <Typography>Language : {movie.original_language}</Typography>
              <div
                style={{ display: "flex", alignItems: "center", gap: "5px" }}
              >
                <StarIcon style={{ color: "gold" }} />
                <Typography>{movie.vote_average}</Typography>
              </div>
            </CardActions>
          </Card>
        ))}
    </div>
  );
}
