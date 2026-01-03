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
          前月
        </Button>
        <DatePicker
          onChange={(date) => date && setCurrentMonth(date)}
          value={currentMonth}
          label="年月を選択"
          sx={{ mx: 2, backgroundColor: "white" }}
          views={["year", "month"]}
          format="yyyy年 MM月"
          slotProps={{
            toolbar: { toolbarFormat: "yyyy年 MM月" },
            calendarHeader: { format: "yyyy年 MM月" },
          }}
        />
        <Button
          onClick={() => setCurrentMonth(addMonths(currentMonth, 1))}
          color={"primary"}
          variant="contained"
        >
          翌月
        </Button>
      </Box>
    </LocalizationProvider>
  );
};
