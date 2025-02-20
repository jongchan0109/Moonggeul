import React from "react";
import Pagination from "@mui/material/Pagination";
import Stack from "@mui/material/Stack";

const Paging = ({ page, totalItemsCount, itemsPerPage, onPageChange }) => {
  const totalPages = Math.ceil(totalItemsCount / itemsPerPage);

  return (
    <Stack spacing={2} alignItems="center">
      <Pagination
        count={totalPages}
        page={page}
        onChange={(event, value) => onPageChange(value)}
        color="primary"
      />
    </Stack>
  );
};

export default Paging;
