import React from "react";
import { ToggleButtonGroup, ToggleButton } from "@mui/material";

interface SortOptionsProps {
  sort: string;
  onSortChange: (newSort: string) => void;
}

const SortOptions: React.FC<SortOptionsProps> = ({ sort, onSortChange }) => {
  const handleChange = (
    event: React.MouseEvent<HTMLElement>,
    newSort: string | null
  ) => {
    if (newSort !== null) {
      onSortChange(newSort);
    }
  };

  return (
    <ToggleButtonGroup
      value={sort}
      exclusive
      onChange={handleChange}
      aria-label="정렬 옵션"
    >
      <ToggleButton value="latest" aria-label="최신순">
        최신순
      </ToggleButton>
      <ToggleButton value="likes" aria-label="인기순">
        인기순
      </ToggleButton>
    </ToggleButtonGroup>
  );
};

export default SortOptions;
