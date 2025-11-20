import Card from "@mui/material/Card";
import CardActions from "@mui/material/CardActions";
import CardContent from "@mui/material/CardContent";
import CardMedia from "@mui/material/CardMedia";
import Button from "@mui/material/Button";
import Typography from "@mui/material/Typography";
import { useSelector } from "react-redux";
import FavoriteIcon from '@mui/icons-material/Favorite';
import IconButton from '@mui/material/IconButton';


export default function MovieCard() {
  const movies = useSelector((state) => state.movie.movieList);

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
      {movies.map((movie) => (
        <Card
          key={movie.id}
          sx={{
            width: 300,
            display: "flex",
            flexDirection: "column",
          }}
        >
          <CardMedia
            sx={{ height: 160 }}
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
            <Button size="small">Learn More</Button>
          </CardActions>
        </Card>
      ))}
    </div>
  );
}
