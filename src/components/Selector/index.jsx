import * as React from "react";
import InputLabel from "@mui/material/InputLabel";
import MenuItem from "@mui/material/MenuItem";
import { useDispatch, useSelector } from "react-redux";
import FormControl from "@mui/material/FormControl";
import Select from "@mui/material/Select";
import { setLanguage } from "../../slice/movieSlice";

export default function SelectorComponent() {
  const gerne = useSelector((state) => state.movie.language);
  const dispatch = useDispatch();
  const handleChange = (event) => {
    dispatch(setLanguage(event.target.value));
  };

  return (
    <div>
      <FormControl
        sx={{
          minWidth: 180,
          padding: 1,
        }}
      >
        <InputLabel
          id="demo-simple-select-helper-label"
          sx={{
            color: "white",
            "&.Mui-focused": {
              color: "white",
            },
            padding: 0.5,
          }}
        >
          Language
        </InputLabel>

        <Select
          labelId="demo-label"
          id="demo-select"
          value={gerne}
          label="Language"
          onChange={handleChange}
          sx={{
            color: "#222",
            background: "rgba(255, 255, 255, 0.12)",
            borderRadius: "12px",
            boxShadow: "0 2px 10px rgba(0,0,0,0.08)",
            px: 1,
            transition: "all 0.3s ease",
            fontSize: "15px",
            fontWeight: 500,

            "&:hover": {
              boxShadow: "0 4px 14px rgba(0,0,0,0.15)",
            },

            "& .MuiSelect-icon": {
              color: "#ffffffff",
            },
          }}
        >
          {
            Object.values(gerne).map((lan, index) => (
              <MenuItem
                value={lan}
                sx={{
                  fontSize: "15px",
                  borderRadius: "8px",
                  "&:hover": {
                    backgroundColor: "#f0f4ff",
                    color: "#1a73e8",
                  },
                }}
              >
                {lan}
              </MenuItem>
            ))}
        </Select>
      </FormControl>
    </div>
  );
}
