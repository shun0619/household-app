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
    給料: theme.palette.incomeCategoryColor.給料,
    副業: theme.palette.incomeCategoryColor.副業,
    お小遣い: theme.palette.incomeCategoryColor.お小遣い,
  };

  const expenseCategoryColor: Record<ExpenseCategory, string> = {
    食費: theme.palette.expenseCategoryColor.食費,
    日用品: theme.palette.expenseCategoryColor.日用品,
    交通費: theme.palette.expenseCategoryColor.交通費,
    娯楽: theme.palette.expenseCategoryColor.娯楽,
    住居費: theme.palette.expenseCategoryColor.住居費,
    交際費: theme.palette.expenseCategoryColor.交際費,
  };

  const categorySums = monthlyTransactions
    .filter((transaction) => transaction.type === selectedType)
    .reduce<Record<IncomeCategory | ExpenseCategory | "未分類", number>>(
      (acc, transaction) => {
        const categoryName = transaction.categories?.name || "未分類";
        acc[categoryName] = (acc[categoryName] || 0) + transaction.amount;
        return acc;
      },
      {} as Record<IncomeCategory | ExpenseCategory | "未分類", number>
    );

  const categoryLabel = Object.keys(categorySums);
  const categoryValue = Object.values(categorySums);

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      title: {
        display: true,
        text: "カテゴリ別収支",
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
        <InputLabel id="type-select-label">収支の種類</InputLabel>
        <Select
          labelId="type-select-label"
          id="type-select"
          value={selectedType}
          label="収支の種類"
          onChange={(e) => setSelectedType(e.target.value as TransactionType)}
        >
          <MenuItem value={"income"}>収入</MenuItem>
          <MenuItem value={"expense"}>支出</MenuItem>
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
      <Typography variant="body1">データがありません</Typography>
    </Box>
  );
}
