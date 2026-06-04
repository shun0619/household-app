// app/api/transactions/route.ts
import { NextRequest, NextResponse } from "next/server";
import { createClient } from "@/app/lib/supabase/server";
import { transactionSchema } from "@/app/validations/schema";

const selectFields = `
  id,
  amount,
  type,
  date,
  content,
  created_at,
  category_id,
  categories (
    id,
    name,
    type,
    created_at
  )
`;

function jsonError(message: string, status = 400) {
  return NextResponse.json({ error: message }, { status });
}

export async function GET() {
  const supabase = await createClient();

  const { data, error } = await supabase
    .from("transactions")
    .select(selectFields);

  if (error) return jsonError(error.message, 500);

  return NextResponse.json(data);
}

export async function POST(request: NextRequest) {
  const supabase = await createClient();

  const {
    data: { user },
    error: userError,
  } = await supabase.auth.getUser();

  if (userError || !user) {
    return NextResponse.json(
      { error: "User is not authenticated" },
      { status: 401 }
    );
  }

  let body: unknown;
  try {
    body = await request.json();
    console.log(body);
  } catch {
    return jsonError("Invalid JSON");
  }

  const parsed = transactionSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: "Validation error", details: parsed.error.flatten() },
      { status: 400 }
    );
  }

  const { type, date, amount, category, content } = parsed.data;

  // カテゴリ取得
  const { data: categoryRow, error: categoryError } = await supabase
    .from("categories")
    .select("id")
    .eq("name", category)
    .eq("type", type)
    .maybeSingle();

  if (categoryError) return jsonError(categoryError.message, 500);
  if (!categoryRow) return jsonError("Category not found");

  // トランザクション登録
  const { data: inserted, error: insertError } = await supabase
    .from("transactions")
    .insert({
      user_id: user.id,
      amount,
      type,
      date,
      content,
      category_id: categoryRow.id,
    })
    .select(selectFields)
    .single();

  if (insertError) return jsonError(insertError.message, 500);

  return NextResponse.json(inserted, { status: 201 });
}

export async function DELETE(
  request: NextRequest,
) {
  const { ids } = await request.json();

  const supabase = await createClient();
  const {
    data: { user },
    error: userError,
  } = await supabase.auth.getUser();

  if (userError || !user) {
    return NextResponse.json(
      { error: "User is not authenticated" },
      { status: 401 }
    );
  }

  const { error } = await supabase
    .from("transactions")
    .delete()
    .in("id", ids)
    .eq("user_id", user.id);

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }

  return NextResponse.json(
    { message: "Transaction deleted successfully" },
    { status: 200 }
  );
}
