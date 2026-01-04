import { createTheme } from "@mui/material/styles";
import { amber, blue, cyan, deepOrange, lightBlue, lightGreen, pink } from "@mui/material/colors";
import { red } from "@mui/material/colors";
import { green } from "@mui/material/colors";
import { PaletteColor } from "@mui/material/styles";
import { PaletteColorOptions } from "@mui/material/styles";
import { ExpenseCategory, IncomeCategory } from "../types";

declare module "@mui/material/styles" {
  interface Palette {
    incomeColor: PaletteColor;
    expenseColor: PaletteColor;
    balanceColor: PaletteColor;
    incomeCategoryColor: Record<IncomeCategory,string>
    expenseCategoryColor: Record<ExpenseCategory,string>
  }

  interface PaletteOptions {
    incomeColor: PaletteColorOptions;
    expenseColor: PaletteColorOptions;
    balanceColor: PaletteColorOptions;
    incomeCategoryColor: Record<IncomeCategory,string>;
    expenseCategoryColor: Record<ExpenseCategory,string>;
  }
}

export const theme = createTheme({
  typography: {
    fontFamily: "Noto Sans JP",
    fontWeightLight: 300,
    fontWeightRegular: 400,
    fontWeightMedium: 500,
    fontWeightBold: 700,
  },
  palette: {
    incomeColor: {
      main: blue[500],
      light: blue[100],
      dark: blue[700],
    },
    expenseColor: {
      main: red[500],
      light: red[100],
      dark: red[700],
    },
    balanceColor: {
      main: green[500],
      light: green[300],
      dark: green[700],
    },

    incomeCategoryColor: {
      給料: lightBlue[600],
      副業: cyan[200],
      お小遣い: lightGreen["A700"],
    },
    expenseCategoryColor: {
      食費: deepOrange[500],
      日用品: lightGreen[500],
      交通費: amber[500],
      交際費: green[500],
      娯楽: pink[300],
      住居費: cyan[300],
    }
  },
});
