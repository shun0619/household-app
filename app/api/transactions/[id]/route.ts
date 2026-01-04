// app/api/transactions/[id]/route.ts
import { NextRequest, NextResponse } from "next/server";
import { createClient } from "@/app/lib/supabase/server";

export async function DELETE(
  request: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  const { id } = await context.params; // ← await が必要

  const supabase = await createClient();
  const {
    data: { user },
    error: userError,
  } = await supabase.auth.getUser();

  if (userError || !user) {
    return NextResponse.json(
      { error: "ユーザーが認証されていません" },
      { status: 401 }
    );
  }

  const { error } = await supabase
    .from("transactions")
    .delete()
    .eq("id", id)
    .eq("user_id", user.id);

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }

  return NextResponse.json(
    { message: "Transaction deleted successfully" },
    { status: 200 }
  );
}

export async function PUT(
  request: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  const { id } = await context.params;

  const supabase = await createClient();
  const {
    data: { user },
    error: userError,
  } = await supabase.auth.getUser();

  if (userError || !user) {
    return NextResponse.json(
      { error: "ユーザーが認証されていません" },
      { status: 401 }
    );
  }

  const body = await request.json();

  // まずカテゴリ名から category_id を取得
  const { data: categoryData, error: categoryError } = await supabase
    .from("categories")
    .select("id")
    .eq("name", body.category)
    .eq("user_id", user.id) // ユーザーごとにカテゴリを分けているなら
    .single();

  if (categoryError || !categoryData) {
    return NextResponse.json(
      { error: "カテゴリが見つかりません" },
      { status: 400 }
    );
  }

  const { data, error } = await supabase
    .from("transactions")
    .update({
      amount: body.amount,
      category_id: categoryData.id,
      content: body.content,
    })
    .eq("id", id)
    .eq("user_id", user.id)
    .select()
    .single();

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }

  if (!data) {
    return NextResponse.json(
      { error: "トランザクションが見つかりません" },
      { status: 404 }
    );
  }

  return NextResponse.json(
    { message: "トランザクションを更新しました。", transaction: data },
    { status: 200 }
  );
}
