import { useEffect, useState } from "react";
import { useForm, SubmitHandler } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Schema, transactionSchema } from "@/app/validations/schema";
import { Category, TransactionWithCategory } from "@/app/types";
import IconComponents from "@/components/common/iconComponents";

/**
 * 取引フォームのロジックをまとめたカスタムフック。
 * - 新規作成 / 更新 / 削除
 * - 編集モードの初期値セット
 * - カテゴリリストの整形
 * - バリデーション
 * などの UI 以外の処理をすべてここに集約する。
 */
export function useTransactionForm(
  currentDay: string,
  categories: Category[],
  selectedTransaction: TransactionWithCategory | null,
  onSaved?: () => void,
  onDeleteTransaction?: (id: string | string[]) => void,
  setSelectedTransaction?: (t: TransactionWithCategory | null) => void
) {
  // 保存中のローディング状態
  const [isSaving, setIsSaving] = useState(false);

  /**
   * React Hook Form の初期化
   * values を使うことで「初期値を props から受け取る」形にしている。
   * resolver で Zod バリデーションを適用。
   */
  const {
    control,
    handleSubmit,
    setValue,
    watch,
    reset,
    formState: { errors },
  } = useForm<Schema>({
    values: {
      type: "expense",
      date: currentDay,
      amount: 0,
      category: "",
      content: "",
    },
    resolver: zodResolver(transactionSchema),
    reValidateMode: "onChange",
  });

  /**
   * カテゴリを収入/支出ごとに整形。
   * UI 側で map しやすいように label と icon をセットにして返す。
   */
  const incomeCategories = categories
    .filter((c) => c.type === "income")
    .map((c) => ({
      label: c.name,
      icon: IconComponents[c.name] ?? "Uncategorized",
    }));

  const expenseCategories = categories
    .filter((c) => c.type === "expense")
    .map((c) => ({
      label: c.name,
      icon: IconComponents[c.name] ?? "Uncategorized",
    }));

  /**
   * 編集モードの初期化。
   * selectedTransaction が変わったときだけ実行される。
   * setValue は依存に入れない（毎回新しい関数になるため）。
   */
  useEffect(() => {
    if (selectedTransaction) {
      setValue("type", selectedTransaction.type);
      setValue("amount", selectedTransaction.amount);
      setValue("category", selectedTransaction.categories?.name);
      setValue("content", selectedTransaction.content || "");
    }
  }, [selectedTransaction]);

  /**
   * 新規保存処理
   */
  const saveTransaction = async (data: Schema) => {
    setIsSaving(true);
    try {
      const res = await fetch("/api/transactions", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });

      if (!res.ok) throw new Error("Failed to save");

      onSaved?.(); // 親に「保存完了」を通知
      reset(); // フォーム初期化
    } finally {
      setIsSaving(false);
    }
  };

  /**
   * 更新処理（編集モード）
   */
  const updateTransaction = async (data: Schema) => {
    if (!selectedTransaction) return;

    setIsSaving(true);
    try {
      const res = await fetch(`/api/transactions/${selectedTransaction.id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });

      if (!res.ok) throw new Error("Failed to update");

      onSaved?.();
      reset();
      setSelectedTransaction?.(null); // 編集モード解除
    } finally {
      setIsSaving(false);
    }
  };

  /**
   * 削除処理
   */
  const deleteTransaction = async () => {
    if (!selectedTransaction) return;

    await onDeleteTransaction?.(selectedTransaction.id);
    setSelectedTransaction?.(null);
    reset();
  };

  /**
   * フォーム送信時の処理
   * 新規 or 更新を自動で切り替える。
   */
  const onSubmit: SubmitHandler<Schema> = async (data) => {
    if (selectedTransaction) {
      await updateTransaction(data);
    } else {
      await saveTransaction(data);
    }
  };

  /**
   * 収入/支出の切り替え時に必要なフィールドをリセットする。
   * ※ 入力中の内容を消しすぎると UX が悪いので最小限にしている。
   */
  const resetTypeAndFields = (type: "income" | "expense") => {
    setValue("type", type);
    setValue("category", ""); // タイプが変わるとカテゴリは無効になるためリセット
    setValue("content", ""); // 内容はタイプ依存しないが、峻の仕様に合わせてリセット
    setValue("amount", 0); // 金額もリセット
    setSelectedTransaction?.(null); // 編集モード解除
  };

  return {
    control,
    handleSubmit,
    errors,
    watch,
    isSaving,
    incomeCategories,
    expenseCategories,
    onSubmit,
    deleteTransaction,
    resetTypeAndFields,
  };
}
