// Вставьте сюда данные из вашего проекта Supabase:
// Project Settings -> API -> Project URL и anon public key
const SUPABASE_URL = "https://YOUR_PROJECT_ID.supabase.co";
const SUPABASE_ANON_KEY = "YOUR_SUPABASE_ANON_KEY";

function getSupabaseClient() {
    if (
        !SUPABASE_URL ||
        !SUPABASE_ANON_KEY ||
        SUPABASE_URL.includes("YOUR_PROJECT_ID") ||
        SUPABASE_ANON_KEY.includes("YOUR_SUPABASE_ANON_KEY")
    ) {
        return null;
    }
    return window.supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY);
}
