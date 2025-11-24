import * as React from "react";
import { useEffect } from "react";
import { styled, alpha } from "@mui/material/styles";
import AppBar from "@mui/material/AppBar";
import Box from "@mui/material/Box";
import Toolbar from "@mui/material/Toolbar";
import Typography from "@mui/material/Typography";
import InputBase from "@mui/material/InputBase";
import SearchIcon from "@mui/icons-material/Search";
import SelectorComponent from "../Selector";
import { setSearchMovie } from "../../slice/movieSlice";
import { useDispatch, useSelector } from "react-redux";
import { getAllLanguages  } from '../../api';
// import {RalewayWoff2} from './fonts/Raleway-Regular.woff2';


// 🔵 GLASS EFFECT SEARCH BAR
const Search = styled("div")(({ theme }) => ({
  position: "relative",
  borderRadius: "20px",
  background: "rgba(255, 255, 255, 0.12)",
  backdropFilter: "blur(8px)",
  WebkitBackdropFilter: "blur(8px)",
  border: "1px solid rgba(255,255,255,0.2)",
  padding: "3px 10px",
  marginLeft: "20px",
  transition: "0.3s ease",
  width: "250px",

  "&:hover": {
    background: "rgba(255, 255, 255, 0.18)",
  },

  [theme.breakpoints.down("sm")]: {
    width: "180px",
  },
}));

// 🔵 SEARCH ICON STYLE
const SearchIconWrapper = styled("div")(() => ({
  padding: "0 10px",
  height: "100%",
  position: "absolute",
  pointerEvents: "none",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  opacity: 0.8,
}));

// 🔵 SEARCH INPUT STYLE
const StyledInputBase = styled(InputBase)(({ theme }) => ({
  color: "#fff",
  fontSize: "15px",
  "& .MuiInputBase-input": {
    padding: "8px 8px 8px 40px",
  },
}));

export default function Navbar() {
  
  const dispatch = useDispatch();
  useEffect(() => {
  dispatch(getAllLanguages());
}, [dispatch]);
const gerne = useSelector(state=> state.movie.language)
console.log(gerne)
  const { searchMovie } = useSelector((state) => state.movie);

  const movieSearch = (e) => {
    dispatch(setSearchMovie(e.target.value));
  };

  return (
    <Box sx={{ flexGrow: 1 }}>
      <AppBar
        position="static"
        sx={{
          background: "linear-gradient(90deg, #0F2027, #203A43, #2C5364)",
          padding: "8px 0",
          boxShadow: "0 3px 15px rgba(0,0,0,0.3)",
        }}
      >
        <Toolbar>
          {/* 🔵 LOGO */}
          <Typography
            variant="h5"
            sx={{
              fontWeight: "bold",
              fontFamily: "'Times New Roman', serif",
              letterSpacing: "2px",
              fontStyle: 'italic'
            }}
          >
            RK-MOVIES
          </Typography>

          {/* 🔵 SEARCH BAR */}
          <Search>
            <SearchIconWrapper>
              <SearchIcon sx={{ color: "#fff" }} />
            </SearchIconWrapper>

            <StyledInputBase
              placeholder="Search movies…"
              value={searchMovie}
              onChange={movieSearch}
            />
          </Search>

          <Box sx={{ flexGrow: 1 }} />

          {/* 🔵 DROPDOWNS */}
          <SelectorComponent />
        </Toolbar>
      </AppBar>
    </Box>
  );
}
