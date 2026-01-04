import { z } from "zod";

export const transactionSchema = z.object({
  type: z.enum(["income", "expense"]),
  date: z.string().min(1, "日付を入力してください"),
  amount: z.number().min(1, "金額を入力してください"),
  category: z
    .union([
      z.enum(["給料", "副業", "お小遣い"]),
      z.enum([
        "食費",
        "日用品",
        "交通費",
        "娯楽",
        "住居費",
        "交際費",
        "未分類",
      ]),
      z.literal(""),
    ])
    .refine((val) => val !== "", {
      message: "カテゴリを選択してください",
    }),
  content: z
    .string()
    .min(1, "内容を入力してください")
    .max(50, "内容は50文字以内で入力してください"),
});

export type Schema = z.infer<typeof transactionSchema>;
