import { createClient } from "https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2.45.4/+esm";

const SUPABASE_URL = "https://kvcfpbkkqlzhrmcabxyc.supabase.co";
const SUPABASE_ANON_KEY = "sb_publishable_7xJo8EgmpKN9xyZGcCWvcQ_uG9E2pVZ";

export const db = createClient(SUPABASE_URL, SUPABASE_ANON_KEY);

export const esc = (s) =>
  String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

// hanya izinkan http(s) atau path relatif
export const url = (u) => (/^(https?:\/\/|img\/)/.test(u || "") ? esc(u) : "#");