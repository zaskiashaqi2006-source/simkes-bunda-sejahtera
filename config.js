// ============================================================
// KONFIGURASI SUPABASE
// ============================================================
// 1. Buat project baru di https://supabase.com (gratis)
// 2. Di dashboard project, buka: Project Settings > Data API
//    - Copy "Project URL"        -> tempel ke SUPABASE_URL di bawah
//    - Copy "anon public" key    -> tempel ke SUPABASE_ANON_KEY di bawah
// 3. Jalankan file supabase_setup.sql di SQL Editor Supabase (sekali saja)
// 4. Simpan file ini, refresh aplikasi di browser
// ============================================================

const SUPABASE_URL = "https://jybzjxrvpxaibxwjmrrb.supabase.co";
const SUPABASE_ANON_KEY = "sb_publishable_RrdOQYerMByi_YGdCVuFxA_ITf8KTLr";

const sb = window.supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY);
