// مقدارها را از Supabase بردارید: Project Settings → API
// (کلید anon عمومی است و اشکالی ندارد در سایت باشد؛ امنیت با قوانین RLS در supabase.sql تأمین می‌شود.)
// هرگز کلید service_role را اینجا نگذارید.
window.PLANNER_CONFIG = {
  SUPABASE_URL: "https://YOUR_PROJECT_ID.supabase.co",
  SUPABASE_ANON_KEY: "YOUR_ANON_PUBLIC_KEY"
};
