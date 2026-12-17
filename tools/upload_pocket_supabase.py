#!/usr/bin/env python3
"""upload_pocket_supabase.py — 📱 口袋內容上傳到 Supabase 私人空間（2026-12-18）

Owen：「口袋的網頁有點太招搖了」→「搬成要登入」。bucket `TCF`（登入才讀得到），路徑 `pocket/`。
前一步：node tools/pocket_build.js（寫到 assets/tcf/pocket/，不進 git）
原始資料 src/ 也一起備份上去（不在 git 裡，只有這份備份）。⚠️ 只留最新一版
金鑰：讀 `.env` 的 SUPABASE_SECRET_KEY（⛔ 永不 commit、永不印出）
用法：python3 tools/upload_pocket_supabase.py"""
import os, sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from upload_listen_supabase import secret_key, upload, status_of, URL, BUCKET, PUBLISHABLE, ROOT

def main():
    key, d, ok = secret_key(), os.path.join(ROOT, 'assets', 'tcf', 'pocket'), True
    files = ['data.js', 'ai.json'] + ['src/' + f for f in sorted(os.listdir(os.path.join(d, 'src'))) if not f.startswith('.')]
    for f in files:
        path = 'pocket/' + f
        data = open(os.path.join(d, f), 'rb').read()
        st, msg = upload(key, path, data, 'text/plain; charset=utf-8', 0)
        pub = status_of(f'{URL}/storage/v1/object/public/{BUCKET}/{path}', {})
        anon = status_of(f'{URL}/storage/v1/object/authenticated/{BUCKET}/{path}', {'apikey': PUBLISHABLE, 'Authorization': 'Bearer ' + PUBLISHABLE})
        mine = status_of(f'{URL}/storage/v1/object/authenticated/{BUCKET}/{path}', {'apikey': key})
        good = st in (200, 201) and pub != 200 and anon != 200 and mine == 200
        ok = ok and good
        print(f'{"✓" if good else "⚠️"} {path}（{len(data)/1e3:.0f} KB）上傳 {st}{"" if good else " " + str(msg)}｜沒登入 {pub}、{anon}（要被擋）｜本機 {mine}')
    print('✓ 完成' if ok else '⚠️ 有問題，看上面'); sys.exit(0 if ok else 1)

if __name__ == '__main__':
    main()
