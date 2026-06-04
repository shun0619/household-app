import { Chart as ChartJS, ArcElement, Tooltip, Legend, Title } from "chart.js";
import { Pie } from "react-chartjs-2";
import {
  FormControl,
  InputLabel,
  Select,
  Box,
  MenuItem,
  CircularProgress,
  Typography,
  useTheme,
} from "@mui/material";
import { useState } from "react";
import {
  TransactionWithCategory,
  TransactionType,
  ExpenseCategory,
  IncomeCategory,
} from "@/app/types";

ChartJS.register(ArcElement, Tooltip, Legend, Title);

export interface CategoryChartProps {
  monthlyTransactions: TransactionWithCategory[];
  isLoading?: boolean;
}

export function CategoryChart({
  monthlyTransactions,
  isLoading,
}: CategoryChartProps) {
  const theme = useTheme();
  const [selectedType, setSelectedType] = useState<TransactionType>("income");

  const incomeCategoryColor: Record<IncomeCategory, string> = {
    Salary: theme.palette.incomeCategoryColor.Salary,
    "Side Income": theme.palette.incomeCategoryColor["Side Income"],
    Allowance: theme.palette.incomeCategoryColor.Allowance,
  };

  const expenseCategoryColor: Record<ExpenseCategory, string> = {
    Food: theme.palette.expenseCategoryColor.Food,
    "Daily Necessities": theme.palette.expenseCategoryColor["Daily Necessities"],
    Transportation: theme.palette.expenseCategoryColor.Transportation,
    Entertainment: theme.palette.expenseCategoryColor.Entertainment,
    Housing: theme.palette.expenseCategoryColor.Housing,
    "Social Expenses": theme.palette.expenseCategoryColor["Social Expenses"],
  };

  const categorySums = monthlyTransactions
    .filter((transaction) => transaction.type === selectedType)
    .reduce<Record<IncomeCategory | ExpenseCategory | "Uncategorized", number>>(
      (acc, transaction) => {
        const categoryName = transaction.categories?.name || "Uncategorized";
        acc[categoryName] = (acc[categoryName] || 0) + transaction.amount;
        return acc;
      },
      {} as Record<IncomeCategory | ExpenseCategory | "Uncategorized", number>
    );

  const categoryLabel = Object.keys(categorySums);
  const categoryValue = Object.values(categorySums);

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      title: {
        display: true,
        text: "Category-wise Finances",
      },
    },
  };

  const data = {
    labels: categoryLabel,
    datasets: [
      {
        data: categoryValue,
        backgroundColor: [
          ...categoryLabel.map((label) =>
            selectedType === "income"
              ? incomeCategoryColor[label as IncomeCategory]
              : expenseCategoryColor[label as ExpenseCategory]
          ),
        ],
        borderColor: [
          ...categoryLabel.map((label) =>
            selectedType === "income"
              ? incomeCategoryColor[label as IncomeCategory]
              : expenseCategoryColor[label as ExpenseCategory]
          ),
        ],
        borderWidth: 1,
      },
    ],
  };

  return isLoading ? (
    <Box
      sx={{
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        height: "100%",
        width: "100%",
      }}
    >
      <CircularProgress />
    </Box>
  ) : monthlyTransactions.length > 0 ? (
    <>
      <FormControl fullWidth>
        <InputLabel id="type-select-label">Transaction Type</InputLabel>
        <Select
          labelId="type-select-label"
          id="type-select"
          value={selectedType}
          label="Transaction Type"
          onChange={(e) => setSelectedType(e.target.value as TransactionType)}
        >
          <MenuItem value={"income"}>Income</MenuItem>
          <MenuItem value={"expense"}>Expense</MenuItem>
        </Select>
      </FormControl>

      <Box
        sx={{
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          height: "100%",
          width: "100%",
        }}
      >
        <Pie options={options} data={data} />
      </Box>
    </>
  ) : (
    <Box
      sx={{
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        height: "100%",
        width: "100%",
      }}
    >
      <Typography variant="body1">No data available</Typography>
    </Box>
  );
}
