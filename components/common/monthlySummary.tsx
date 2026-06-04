"use client";

import Grid from "@mui/material/Grid";
import Card from "@mui/material/Card";
import CardContent from "@mui/material/CardContent";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import ArrowUpwardIcon from "@mui/icons-material/ArrowUpward";
import ArrowDownwardIcon from "@mui/icons-material/ArrowDownward";
import AccountBalanceIcon from "@mui/icons-material/AccountBalance";
import { Transaction } from "@/app/types";
import { calculateSummary } from "@/app/utils/financialCalculations";
import { formatCurrency } from "@/app/utils/formatting";

interface MonthlySummaryProps {
  monthlyTransactions: Transaction[];
}

export default function MonthlySummary({
  monthlyTransactions,
}: MonthlySummaryProps) {

  const {income, expense, balance} = calculateSummary(monthlyTransactions);
  
  return (
    <Grid container spacing={{ xs: 1, sm: 2 }} mb={2}>
      {/* Income */}
      <Grid size={4} display={"flex"} flexDirection={"column"}>
        <Card
          sx={{
            bgcolor: (theme) => theme.palette.incomeColor.main,
            color: "white",
            borderRadius: "10px",
            flexGrow: 1,
          }}
        >
          <CardContent sx={{ padding: { xs: 1, sm: 2 } }}>
            <Stack direction="row">
              <ArrowUpwardIcon sx={{ fontSize: "2rem" }} />
              <Typography>Income</Typography>
            </Stack>
            <Typography
              textAlign="right"
              variant="h5"
              fontWeight={"fontWeightBold"}
              sx={{
                wordBreak: "break-word",
                fontSize: { xs: "0.8rem", sm: "1re,", md: "1.2rem" },
              }}
            >
              {formatCurrency(income)}
            </Typography>
          </CardContent>
        </Card>
      </Grid>
      {/* Expense */}
      <Grid size={4} display={"flex"} flexDirection={"column"}>
        <Card
          sx={{
            bgcolor: (theme) => theme.palette.expenseColor.main,
            color: "white",
            borderRadius: "10px",
            flexGrow: 1,
          }}
        >
          <CardContent sx={{ padding: { xs: 1, sm: 2 } }}>
            <Stack direction="row">
              <ArrowDownwardIcon sx={{ fontSize: "2rem" }} />
              <Typography>Expense</Typography>
            </Stack>
            <Typography
              textAlign="right"
              variant="h5"
              fontWeight={"fontWeightBold"}
              sx={{
                wordBreak: "break-word",
                fontSize: { xs: "0.8rem", sm: "1re,", md: "1.2rem" },
              }}
            >
              {formatCurrency(expense)}
            </Typography>
          </CardContent>
        </Card>
      </Grid>
      {/* Balance */}
      <Grid size={4} display={"flex"} flexDirection={"column"}>
        <Card
          sx={{
            bgcolor: (theme) => theme.palette.balanceColor.main,
            color: "white",
            borderRadius: "10px",
            flexGrow: 1,
          }}
        >
          <CardContent sx={{ padding: { xs: 1, sm: 2 } }}>
            <Stack direction="row">
              <AccountBalanceIcon sx={{ fontSize: "2rem" }} />
              <Typography>Balance</Typography>
            </Stack>
            <Typography
              textAlign="right"
              variant="h5"
              fontWeight={"fontWeightBold"}
              sx={{
                wordBreak: "break-word",
                fontSize: { xs: "0.8rem", sm: "1re,", md: "1.2rem" },
              }}
            >
              {formatCurrency(balance)}
            </Typography>
          </CardContent>
        </Card>
      </Grid>
    </Grid>
  );
}
