import * as React from "react";
import InputLabel from "@mui/material/InputLabel";
import MenuItem from "@mui/material/MenuItem";
import { useDispatch, useSelector } from "react-redux";
import FormControl from "@mui/material/FormControl";
import Select from "@mui/material/Select";
import { setSelectedLanguage } from "../../slice/movieSlice"; // make sure slice has this

export default function SelectorComponent() {
  const dispatch = useDispatch();

  const selectedLanguage = useSelector((state) => state.movie.selectedLanguage);
  const availableLanguages = useSelector(
    (state) => state.movie.availableLanguages
  );

  const handleChange = (event) => {
    dispatch(setSelectedLanguage(event.target.value));
  };

  return (
    <FormControl sx={{ minWidth: 180, padding: 1 }}>
      <InputLabel
        id="lang-label"
        sx={{
          color: "white",
          "&.Mui-focused": { color: "white" },
        }}
      >
        Language
      </InputLabel>

      <Select
        labelId="lang-label"
        id="language-select"
        value={selectedLanguage}
        onChange={handleChange}
        label="Language"
        sx={{
          color: "#222",
          background: "rgba(255, 255, 255, 0.12)",
          borderRadius: "12px",
        }}
      >
        <MenuItem value="all">All</MenuItem>
        {availableLanguages.map((lang) => (
          <MenuItem key={lang} value={lang}>
            {lang}
          </MenuItem>
        ))}
      </Select>
    </FormControl>
  );
}
