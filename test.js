import { createClient } from '@supabase/supabase-js';

const SUPABASE_URL = "https://qgixtksetdonrnntlftd.supabase.co";
const SUPABASE_ANON_KEY = "sb_publishable_uYOn9M4PkIHAPTYOecJSNg_OIZtHPFU";
const sb = createClient(SUPABASE_URL, SUPABASE_ANON_KEY);

async function test() {
  const { data, error } = await sb
    .from("works")
    .select("spark_id")
    .limit(5);

  console.log("Error:", error);
  console.log("Data:", data);
}

test();



