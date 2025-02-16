import React from "react";
import { Box, Button } from "@mui/material";

interface FilterBarProps {
  categories: string[];
  selectedCategory: string;
  onCategoryChange: (category: string) => void;
}

const FilterBar: React.FC<FilterBarProps> = ({
  categories,
  selectedCategory,
  onCategoryChange,
}) => {
  return (
    <Box
      sx={{
        display: "flex",
        flexWrap: "wrap",
        gap: 1,
        mb: 2,
        justifyContent: "center",
      }}
    >
      {categories.map((cat) => (
        <Button
          key={cat}
          variant={cat === selectedCategory ? "contained" : "outlined"}
          onClick={() => onCategoryChange(cat)}
          sx={{ textTransform: "none" }}
        >
          {cat}
        </Button>
      ))}
    </Box>
  );
};

export default FilterBar;
