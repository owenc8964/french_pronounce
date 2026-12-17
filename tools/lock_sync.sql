-- 🔒 學習進度上鎖（2026-12-18）：只有 Owen 登入後讀寫得到。貼在 Supabase → SQL Editor 執行，可以重複跑。
alter table public.clb7_sync enable row level security;
do $$ declare p record; begin
  for p in select policyname from pg_policies where schemaname = 'public' and tablename = 'clb7_sync' loop
    execute format('drop policy %I on public.clb7_sync', p.policyname);
  end loop;
end $$;
revoke all on public.clb7_sync from anon, public;
revoke all on public.clb7_sync from authenticated;
grant select, insert, update on public.clb7_sync to authenticated;
create policy "Owen only" on public.clb7_sync for all to authenticated
  using ((select auth.uid()) = 'ba97fb61-b97f-41c7-a8e5-49c388660b9c'::uuid)
  with check ((select auth.uid()) = 'ba97fb61-b97f-41c7-a8e5-49c388660b9c'::uuid);
