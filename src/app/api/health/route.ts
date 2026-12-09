import { NextResponse } from "next/server";
import { createClient } from "@supabase/supabase-js";
import { getGiftRepository } from "@/lib/storage/giftRepository";

export const dynamic = "force-dynamic";

export async function GET() {
  const repo = getGiftRepository();
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const serviceKey = process.env.SUPABASE_SERVICE_ROLE_KEY;

  if (repo.mode !== "supabase" || !url || !serviceKey) {
    return NextResponse.json({
      ok: true,
      storageMode: repo.mode,
      supabaseConfigured: false,
    });
  }

  try {
    const client = createClient(url, serviceKey, {
      auth: { persistSession: false, autoRefreshToken: false },
    });

    const { error: giftsErr } = await client
      .from("lovique_gifts")
      .select("id")
      .limit(1);

    const { error: mediaErr } = await client
      .from("lovique_media")
      .select("media_id")
      .limit(1);

    if (giftsErr || mediaErr) {
      return NextResponse.json(
        {
          ok: false,
          storageMode: repo.mode,
          supabaseConfigured: true,
          giftsTableError: giftsErr?.message ?? null,
          mediaTableError: mediaErr?.message ?? null,
        },
        { status: 500 }
      );
    }

    return NextResponse.json({
      ok: true,
      storageMode: repo.mode,
      supabaseConfigured: true,
    });
  } catch (err) {
    return NextResponse.json(
      {
        ok: false,
        storageMode: repo.mode,
        error: err instanceof Error ? err.message : "Unknown error",
      },
      { status: 500 }
    );
  }
}
