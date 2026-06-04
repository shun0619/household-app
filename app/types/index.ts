// ==============================
// ENUM
// ==============================
export type TransactionType = 'income' | 'expense'
export type IncomeCategory = "Salary" | "Side Income" | "Allowance"
export type ExpenseCategory = "Food" | "Daily Necessities" | "Transportation" | "Entertainment" | "Housing" | "Social Expenses";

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