import React from "react";
import { Button as MUIButton, SxProps, Theme } from "@mui/material";
import { useNavigate } from "react-router-dom";

interface ButtonProps {
  text: string;
  to: string;
  sx?: SxProps<Theme>;
}

const Button: React.FC<ButtonProps> = ({ text, to, sx = {} }) => {
  const navigate = useNavigate();

  const defaultSx: SxProps<Theme> = {
    borderRadius: "20px",
    backgroundColor: "transparent",
    color: "black",
    height: "50px", // 원하는 높이
    width: "200px", // 원하는 너비
    "&:hover": {
      backgroundColor: "#bdbdbd",
    },
  };

  return (
    <MUIButton
      variant="text"
      onClick={() => navigate(to)}
      sx={{ ...defaultSx, ...sx }}
    >
      {text}
    </MUIButton>
  );
};

export default Button;
