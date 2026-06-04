import { Box, Card, CardContent, Grid, Typography } from "@mui/material";
import React from "react";
import { Transaction } from "@/app/types";
import { calculateSummary } from "@/app/utils/financialCalculations";
import { formatCurrency } from "@/app/utils/formatting";

interface DailySummaryProps {
  dailyTransactions: Transaction[];
}

const DailySummary = ({ dailyTransactions }: DailySummaryProps) => {
  const { income, expense, balance } = calculateSummary(dailyTransactions);

  return (
    <Box>
      <Grid container spacing={2}>
        {/* Income */}
        <Grid size={6} display={"flex"}>
          <Card
            sx={{ bgcolor: (theme) => theme.palette.grey[100], flexGrow: 1 }}
          >
            <CardContent>
              <Typography variant="body2" noWrap textAlign="center">
                Income
              </Typography>
              <Typography
                textAlign="right"
                fontWeight="fontWeightBold"
                sx={{
                  color: (theme) => theme.palette.incomeColor.main,
                  borderRadius: "10px",
                  wordBreak: "break-all",
                  flexGrow: 1,
                }}
              >
                {formatCurrency(income)}
              </Typography>
            </CardContent>
          </Card>
        </Grid>
        {/* Expense */}
        <Grid size={6} display={"flex"}>
          <Card
            sx={{ bgcolor: (theme) => theme.palette.grey[100], flexGrow: 1 }}
          >
            <CardContent>
              <Typography variant="body2" noWrap textAlign="center">
                Expense
              </Typography>
              <Typography
                textAlign="right"
                fontWeight="fontWeightBold"
                sx={{
                  color: (theme) => theme.palette.expenseColor.main,
                  borderRadius: "10px",
                  wordBreak: "break-all",
                  flexGrow: 1,
                }}
              >
                {formatCurrency(expense)}
              </Typography>
            </CardContent>
          </Card>
        </Grid>
        {/* 残高 */}
        <Grid size={12} display={"flex"}>
          <Card
            sx={{ bgcolor: (theme) => theme.palette.grey[100], flexGrow: 1 }}
          >
            <CardContent>
              <Typography variant="body2" noWrap textAlign="center">
                Balance
              </Typography>
              <Typography
                textAlign="right"
                fontWeight="fontWeightBold"
                sx={{
                  color: (theme) => theme.palette.balanceColor.main,
                  borderRadius: "10px",
                  wordBreak: "break-all",
                  flexGrow: 1,
                }}
              >
                {formatCurrency(balance)}
              </Typography>
            </CardContent>
          </Card>
        </Grid>
      </Grid>
    </Box>
  );
};
export default DailySummary;
