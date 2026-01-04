// ==============================
// ENUM
// ==============================
export type TransactionType = 'income' | 'expense'
export type IncomeCategory = "給料" | "副業" | "お小遣い"
export type ExpenseCategory = "食費" | "日用品" | "交通費" | "娯楽" | "住居費" | "交際費";

// ==============================
// categories テーブル
// ==============================
export interface Category {
  id: string
  name: IncomeCategory | ExpenseCategory
  type: TransactionType
  created_at: string
}

// ==============================
// transactions テーブル
// ==============================
export interface Transaction {
  id: string;
  amount: number;
  type: TransactionType;
  date: string; // YYYY-MM-DD
  category_id: string;
  content: string | null;
  created_at: string;
}

export interface TransactionWithCategory extends Transaction {
  categories: Category;
}


// ==============================
// 残高表示
// ==============================
export interface Balance {
  income: number,
  expense: number,
  balance: number
}

// ==============================
// カレンダー表示
// ==============================
export interface CalendarContent {
  start:string,
  income: string,
  expense: string,
  balance: string
}