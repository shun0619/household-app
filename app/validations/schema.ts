import { z } from "zod";

export const transactionSchema = z.object({
  type: z.enum(["income", "expense"]),
  date: z.string().min(1, "Date is required"),
  amount: z.number().min(1, "Amount is required").max(100000000, "Amount is too large"),
  category: z
    .union([
      z.enum(["Salary", "Side Income", "Allowance"]),
      z.enum([
        "Food",
        "Daily Necessities",
        "Transportation",
        "Entertainment",
        "Housing",
        "Social Expenses",
        "Uncategorized",
      ]),
      z.literal(""),
    ])
    .refine((val) => val !== "", {
      message: "Please select a category",
    }),
  content: z
    .string()
    .min(1, "Please enter content")
    .max(50, "Content must be within 50 characters"),
});

export type Schema = z.infer<typeof transactionSchema>;
