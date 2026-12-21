import { createClient } from "@supabase/supabase-js";

export const supabaseUrl =
    "https://ukfxrzqejlnyuiiuqeki.supabase.co";

const supabaseKey = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InVrZnhyenFlamxueXVpaXVxZWtpIiwicm9sZSI6ImFub24iLCJpYXQiOjE3ODMzMzM1NDgsImV4cCI6MjA5ODkwOTU0OH0.aYrkJTBfsanDgNnI-Gcwu078JtDeVNPAkzhYEQgtukw";

export const supabase = createClient(supabaseUrl, supabaseKey);


























