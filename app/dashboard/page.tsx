"use client";

import { Box } from "@mui/material";
import MonthlySummary from "../../components/common/monthlySummary";
import Calendar from "../../components/common/calendar";
import TransactionMenu from "../../components/common/transactionMenu";
import TransactionForm from "../../components/common/transactionForm";
import { useState } from "react";
import { format } from "date-fns";
import { useTransactions } from "@/app/hooks/useTransactions";
import { TransactionWithCategory } from "@/app/types";

const HomePage = () => {
  const todayFormat = format(new Date(), "yyyy-MM-dd");

  // UI 状態（画面固有）
  const [currentMonth, setCurrentMonth] = useState(new Date());
  const [currentDay, setCurrentDay] = useState(todayFormat);
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [selectedTransaction, setSelectedTransaction] =
    useState<TransactionWithCategory | null>(null);

  // 取引データ（ロジックは hook に集約）
  const {
    categories,
    monthlyTransactions,
    dailyTransactions,
    refreshTransactions,
    deleteTransaction,
  } = useTransactions(currentMonth, currentDay);

  const closeForm = () => setIsFormOpen(false);

  const handleSelectTransaction = (transaction: TransactionWithCategory) => {
    setSelectedTransaction(transaction);
    setIsFormOpen(true);
  };

  return (
    <Box sx={{ display: "flex" }}>
      <Box sx={{ flexGrow: 1 }}>
        <MonthlySummary monthlyTransactions={monthlyTransactions} />

        <Calendar
          monthlyTransactions={monthlyTransactions}
          setCurrentMonth={setCurrentMonth}
          currentDay={currentDay}
          setCurrentDay={setCurrentDay}
          today={todayFormat}
          setIsFormOpen={setIsFormOpen}
          setSelectedTransaction={setSelectedTransaction}
        />
      </Box>

      <Box>
        <TransactionMenu
          currentDay={currentDay}
          dailyTransactions={dailyTransactions}
          setIsFormOpen={setIsFormOpen}
          handleSelectTransaction={handleSelectTransaction}
        />

        <TransactionForm
          isFormOpen={isFormOpen}
          onCloseForm={closeForm}
          currentDay={currentDay}
          categories={categories}
          onSaved={refreshTransactions}
          selectedTransaction={selectedTransaction}
          setSelectedTransaction={setSelectedTransaction}
          onDeleteTransaction={deleteTransaction}
        />
      </Box>
    </Box>
  );
};

export default HomePage;
