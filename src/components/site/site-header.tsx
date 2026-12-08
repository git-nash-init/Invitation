import { createClient } from "@/lib/supabase/server";
import { HeaderClient } from "./header-client";

export async function SiteHeader() {
  if (!process.env.NEXT_PUBLIC_SUPABASE_URL || !process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY) {
    return <HeaderClient signedIn={false} />;
  }
  const supabase = await createClient();
  const { data } = await supabase.auth.getClaims();
  return <HeaderClient signedIn={Boolean(data?.claims)} />;
}
