import "server-only";
import { createClient, type SupabaseClient } from "@supabase/supabase-js";

// Server-only Supabase client. The "server-only" import makes the build fail
// if any client component ever imports this file, so the secret key can't
// reach the browser.

let client: SupabaseClient | undefined;

export function getSupabase(): SupabaseClient {
  if (client) return client;

  const url = process.env.SUPABASE_URL;
  const secretKey = process.env.SUPABASE_SECRET_KEY;
  // Name the missing variable, never print its value.
  if (!url) throw new Error("Missing environment variable SUPABASE_URL");
  if (!secretKey) throw new Error("Missing environment variable SUPABASE_SECRET_KEY");

  client = createClient(url, secretKey, {
    auth: { persistSession: false, autoRefreshToken: false },
  });
  return client;
}
