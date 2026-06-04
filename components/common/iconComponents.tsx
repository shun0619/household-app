import React, { JSX } from "react";
import FastfoodOutlinedIcon from "@mui/icons-material/FastfoodOutlined";
import AlarmIcon from "@mui/icons-material/Alarm";
import AddHomeIcon from "@mui/icons-material/AddHome";
import Diversity3OutlinedIcon from "@mui/icons-material/Diversity3Outlined";
import SportsTennisIcon from "@mui/icons-material/SportsTennis";
import TrainIcon from "@mui/icons-material/Train";
import WorkIcon from "@mui/icons-material/Work";
import AddBusinessIcon from "@mui/icons-material/AddBusiness";
import SavingsIcon from "@mui/icons-material/Savings";
import { IncomeCategory, ExpenseCategory } from "@/app/types";

const IconComponents: Record<IncomeCategory | ExpenseCategory, JSX.Element> = {
  Food: <FastfoodOutlinedIcon fontSize="small" />,
  "Daily Necessities": <AlarmIcon fontSize="small" />,
  Housing: <AddHomeIcon fontSize="small" />,
  "Social Expenses": <Diversity3OutlinedIcon fontSize="small" />,
  Entertainment: <SportsTennisIcon fontSize="small" />,
  Transportation: <TrainIcon fontSize="small" />,
  Salary: <WorkIcon fontSize="small" />,
  "Side Income": <AddBusinessIcon fontSize="small" />,
  Allowance: <SavingsIcon fontSize="small" />,
};

export default IconComponents;
