import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
} from "chart.js";
import { Bar } from "react-chartjs-2";
import Typography from "@mui/material/Typography";
import { TransactionWithCategory } from "@/app/types";

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend
);
import { calculateDailyBalances } from "@/app/utils/financialCalculations";
import { useTheme } from "@mui/material";
import CircularProgress from "@mui/material/CircularProgress";
import { Box } from "@mui/material";

export interface BarChartProps {
  monthlyTransactions: TransactionWithCategory[];
  isLoading: boolean;
}

export const BarChart = ({ monthlyTransactions, isLoading }: BarChartProps) => {
  const theme = useTheme();
  const dailyBalances = calculateDailyBalances(monthlyTransactions);

  const days = Object.keys(dailyBalances).sort();
  const dateLabels = days.map((date) => {
    const [year, month, day] = date.split("-");
    return `${Number(month)}/${Number(day)}`;
  });

  const incomeData = days.map((day) => dailyBalances[day].income);
  const expenseData = days.map((day) => dailyBalances[day].expense);

  const data = {
    labels: dateLabels,
    datasets: [
      {
        label: "Expense",
        data: expenseData,
        backgroundColor: theme.palette.expenseColor.light,
      },
      {
        label: "Income",
        data: incomeData,
        backgroundColor: theme.palette.incomeColor.light,
      },
    ],
  };

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      title: {
        display: true,
        text: "Daily Finances",
      },
    },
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
    <Bar options={options} data={data} />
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
};
