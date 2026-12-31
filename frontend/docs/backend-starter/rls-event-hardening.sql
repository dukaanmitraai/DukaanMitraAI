-- Existing Supabase event trigger ensure_rls stays installed; only remove external execution grants.
revoke execute on function public.rls_auto_enable() from public, anon, authenticated;
