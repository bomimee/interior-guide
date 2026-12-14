import { createClient, SupabaseClient } from "@supabase/supabase-js"
import WebSocket from "ws"

let client: SupabaseClient | null = null

export function getSupabase(): SupabaseClient {
  const supabaseUrl = process.env.SUPABASE_URL || ""
  const supabaseKey = process.env.SUPABASE_SERVICE_ROLE_KEY || ""

  if (!supabaseUrl || !supabaseKey) {
    throw new Error("Missing SUPABASE_URL or SUPABASE_SERVICE_ROLE_KEY")
  }

  if (!client) {
    client = createClient(supabaseUrl, supabaseKey, {
      realtime: { transport: WebSocket },
    })
  }
  return client
}
