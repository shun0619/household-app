"use client";

import React from "react";
import { Box } from "@mui/material";
import { Button } from "@mui/material";
import { LocalizationProvider } from "@mui/x-date-pickers";
import { AdapterDateFns } from "@mui/x-date-pickers/AdapterDateFns";
import { DatePicker } from "@mui/x-date-pickers/DatePicker";
import { ja } from "date-fns/locale/ja";
import { addMonths } from "date-fns";

interface MonthSelecterProps {
  currentMonth: Date;
  setCurrentMonth: (date: Date) => void;
}

export const MonthSelecter = ({
  currentMonth,
  setCurrentMonth,
}: MonthSelecterProps) => {
  return (
    <LocalizationProvider dateAdapter={AdapterDateFns} adapterLocale={ja}>
      <Box
        sx={{
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          gap: 2,
        }}
      >
        <Button
          onClick={() => setCurrentMonth(addMonths(currentMonth, -1))}
          color={"error"}
          variant="contained"
        >
          Previous Month
        </Button>
        <DatePicker
          onChange={(date) => date && setCurrentMonth(date)}
          value={currentMonth}
          label="Select Year and Month"
          sx={{ mx: 2, backgroundColor: "white" }}
          views={["year", "month"]}
          format="MM/yyyy"
          slotProps={{
            toolbar: { toolbarFormat: "MM/yyyy" },
            calendarHeader: { format: "MM/yyyy" },
          }}
        />
        <Button
          onClick={() => setCurrentMonth(addMonths(currentMonth, 1))}
          color={"primary"}
          variant="contained"
        >
          Next Month
        </Button>
      </Box>
    </LocalizationProvider>
  );
};
