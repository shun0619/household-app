"use client";

import { Grid } from "@mui/material";
import { Paper } from "@mui/material";
import { MonthSelecter } from "../../../components/common/monthSelecter";
import { CategoryChart } from "../../../components/common/categoryChart";
import { BarChart } from "../../../components/common/barChart";
import { TransactionTable } from "../../../components/common/transactionTable";
import { useState } from "react";
import { useTransactions } from "../../hooks/useTransactions";
import { format } from "date-fns";

const ReportPage = () => {
  const commonPaperStyle = {
    height: "400px",
    display: "flex",
    flexDirection: "column",
    p: 2,
  };

  const currentDay = format(new Date(), "yyyy-MM-dd");
  const [currentMonth, setCurrentMonth] = useState<Date>(new Date());
  const { monthlyTransactions, isLoading, deleteTransaction } = useTransactions(
    currentMonth,
    currentDay
  );

  return (
    <Grid container spacing={2}>
      <Grid size={{ xs: 12 }}>
        <MonthSelecter
          currentMonth={currentMonth}
          setCurrentMonth={setCurrentMonth}
        />
      </Grid>

      <Grid size={{ xs: 12, md: 4 }}>
        <Paper sx={commonPaperStyle}>
          <CategoryChart
            monthlyTransactions={monthlyTransactions}
            isLoading={isLoading}
          />
        </Paper>
      </Grid>
      <Grid size={{ xs: 12, md: 8 }}>
        <Paper sx={commonPaperStyle}>
          <BarChart
            monthlyTransactions={monthlyTransactions}
            isLoading={isLoading}
          />
        </Paper>
      </Grid>
      <Grid size={{ xs: 12 }}>
        <Paper sx={{ ...commonPaperStyle, height: "600px" }}>
          <TransactionTable monthlyTransactions={monthlyTransactions} onDeleteTransaction={deleteTransaction} />
        </Paper>
      </Grid>
    </Grid>
  );
};

export default ReportPage;
