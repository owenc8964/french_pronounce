#!/usr/bin/env python3
"""read_progress.py — 讀 Owen 雲端的學習進度（⛔ 唯讀，只發 GET；2026-12-18）

進度表鎖起來之後，sync_supabase.js 裡的公開鑰匙讀不到了，本機工具和排程都改用這支。
金鑰：讀 .env 的 SUPABASE_SECRET_KEY（⛔ 永不 commit、永不印出）
用法：python3 tools/read_progress.py > 檔案      # 印出 [{"payload":{...},"updated_at":"..."}]，格式跟以前 curl 的結果一樣
⚠️ 內容是個人資料，存檔只放草稿區或 assets/tcf/（不進 git）"""
import os, re, sys, urllib.request
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from upload_listen_supabase import secret_key, URL, ROOT

room = re.search(r"var ROOM\s*=\s*'([^']+)'", open(os.path.join(ROOT, 'sync_supabase.js'), encoding='utf-8').read()).group(1)
if 'TEST' in room:
    sys.exit('ROOM 現在是測試值，有人在測試中，先別讀')
req = urllib.request.Request(f'{URL}/rest/v1/clb7_sync?id=eq.{room}&select=payload,updated_at', headers={'apikey': secret_key()})
with urllib.request.urlopen(req, timeout=60) as r:
    sys.stdout.write(r.read().decode('utf-8'))
