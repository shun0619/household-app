import { useCallback, useEffect, useState } from "react";
import { formatMonth } from "@/app/utils/formatting";
import { Category, TransactionWithCategory } from "@/app/types";

export function useTransactions(currentMonth: Date, currentDay: string) {
  const [transactions, setTransactions] = useState<TransactionWithCategory[]>(
    [],
  );
  const [categories, setCategories] = useState<Category[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  // 取引一覧の取得
  const fetchTransactions = useCallback(async () => {
    setIsLoading(true);
    try {
      const res = await fetch("/api/transactions", { cache: "no-store" });
      if (!res.ok) throw new Error("Failed to fetch transactions");
      setTransactions(await res.json());
    } catch (err) {
      console.error(err);
    } finally {
      setIsLoading(false);
    }
  }, []);

  // カテゴリ一覧の取得
  const fetchCategories = useCallback(async () => {
    try {
      const res = await fetch("/api/categories", { cache: "no-store" });
      if (!res.ok) throw new Error("Failed to fetch categories");
      setCategories(await res.json());
    } catch (err) {
      console.error(err);
    }
  }, []);

  // 初回ロード
  useEffect(() => {
    fetchTransactions();
    fetchCategories();
  }, [fetchTransactions, fetchCategories]);

  // 月次フィルタ
  const monthlyTransactions = currentMonth
    ? transactions.filter((t) => t.date.startsWith(formatMonth(currentMonth)))
    : [];

  // 日次フィルタ
  const dailyTransactions = monthlyTransactions.filter(
    (t) => t.date === currentDay,
  );

  // 削除処理
  const deleteTransaction = useCallback(
    async (id: string | readonly string[]) => {
      try {
        const transactionIds = Array.isArray(id) ? id : [id];

        const res = await fetch("/api/transactions", {
          method: "DELETE",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            ids: transactionIds,
          }),
        });

        if (!res.ok) throw new Error("Failed to delete transaction");
        await fetchTransactions();
      } catch (err) {
        console.error(err);
      }
    },
    [fetchTransactions],
  );

  return {
    categories,
    transactions,
    monthlyTransactions,
    dailyTransactions,
    refreshTransactions: fetchTransactions,
    deleteTransaction,
    isLoading,
  };
}
