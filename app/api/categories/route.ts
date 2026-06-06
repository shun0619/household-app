// app/api/categories/route.ts
import { NextResponse } from "next/server";
import { createClient } from "@/app/lib/supabase/server";

const defaultCategories = [
  { name: "Salary", type: "income" },
  { name: "Side Income", type: "income" },
  { name: "Allowance", type: "income" },
  { name: "Food", type: "expense" },
  { name: "Daily Necessities", type: "expense" },
  { name: "Transportation", type: "expense" },
  { name: "Entertainment", type: "expense" },
  { name: "Housing", type: "expense" },
  { name: "Social Expenses", type: "expense" },
];

export async function GET() {
  const supabase = await createClient();

  const {
    data: { user },
    error: userError,
  } = await supabase.auth.getUser();

  if (userError || !user) {
    return NextResponse.json(
      { error: "User is not authenticated" },
      { status: 401 },
    );
  }

  const { data: existingCategories, error: existingError } = await supabase
    .from("categories")
    .select("name, type")
    .eq("user_id", user.id);

  if (existingError) {
    return NextResponse.json({ error: existingError.message }, { status: 500 });
  }

  const existingCategoryKeys = new Set(
    existingCategories?.map((category) => `${category.name}:${category.type}`) ?? [],
  );

  const categoriesToInsert = defaultCategories
    .filter((category) => !existingCategoryKeys.has(`${category.name}:${category.type}`))
    .map((category) => ({ ...category, user_id: user.id }));

  if (categoriesToInsert.length > 0) {
    const { error: insertError } = await supabase
      .from("categories")
      .insert(categoriesToInsert);

    if (insertError) {
      return NextResponse.json({ error: insertError.message }, { status: 500 });
    }
  }

  const { data, error } = await supabase
    .from("categories")
    .select("id, name, type, created_at")
    .eq("user_id", user.id);

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }

  return NextResponse.json(data);
}
