# Postchi ふたりのお手紙 ｜ M02 検収用

12/31 03:43 の訂正を反映した架空の2人の往復。公開はAのみ。通常の設定・家族・台帳・実データと接続しない。実在の文面・情報を入力しないこと。

## 一通を試す
1. Nebulaで「手紙を書く」→「例を入れる」→任意の一言→湖の見本写真「あとから」→「届ける前に確認」→「切手を1枚使って届ける（試作）」。
2. 上のモコに切り替え、そのまま読む。ハートと返事は任意。Nebulaに戻り、書き添える。「あとから絵を届ける」→「この一通に添える」。モコでも同じ手紙に絵が届く。
3. 右上の本棚→2026年→元の手紙に戻る。写真は既存の湖の見本1点。タイトル・切手は規則で選び、AIも生成APIも使わない。
4. 設定の「届ける前に確認」が本人確認ON。他の2択では明示的な届ける操作で架空確定。×で破棄、復帰なし。送信前の「書き直す」だけ現在の入力を引き継ぐ。
5. 下の「試作の操作」で配達失敗→再送／取消、後着待ちの絵の失敗、共有停止、翌月、初期化を試す。再読込で初期化。実送信・許可・支払い・端末保存なし。

## Aへの統合手順
- 基準はSites v40 9d70346497dca09128f9a9933ed048d42f9a0a02。v41 dc1d32afbf58160ca16657667d44ab828ae448ea でも適用と再生成を照合。最新HEADの変更を保持し、同名の追加があれば停止して照合する。
- 展開先で sha256sum -c SHA256SUMS。最新のプロジェクトルートで git apply --check /展開先/Postchi-M02.patch が成功したら git apply /展開先/Postchi-M02.patch。ZIPの同梱ファイルとパッチは同一なので二重適用しない。
- 通常の生成後に node letters-src/letter-study/build.mjs。既存のビルド定義は変更していない。distを消して再生成するときは毎回この手順を最後に行う。Web配布対象の追加は dist/letters/letter-study.html のみ。既存 /letters/ 配下のフォント・印字・見本写真・ロゴを参照。紙の粒子3種は既存SVGから作った同梱の静的タイルで描画負荷を低減。
- 同じSiteで /letters/letter-study を候補とし、ホストの拡張子解決がなければ /letters/letter-study.html を使う。通常ページへの導線は足さない。既存ファイルの差分ゼロと通常版の起動を確認。公開後はAが直リンク・写真・フォント・iPhoneでの入力と戻る操作を確認。撤収は同じ追加ファイルだけを外す。
- 単体版は node letters-src/letter-study/build.mjs --portable /既存の出力フォルダ で Postchi-M02.html を生成。LINE Seed JPのOFLを末尾に収録。ZIP、比較画像、単体版、ログ、検査スクリプトをSiteへ配置しない。

## 再検証
プロジェクトルートで node --test letters-src/letter-study/test.mjs。Python Playwright、Chromium、WebKitを用い、別端末で以下を実行。

    python -m http.server 8951 --bind 127.0.0.1 --directory dist
    python -m http.server 8952 --bind 127.0.0.1 --directory /単体版の出力フォルダ

    python letters-src/letter-study/check.py /単体版の出力フォルダ chromium
    python letters-src/letter-study/check.py /単体版の出力フォルダ webkit
    python letters-src/letter-study/isolation.py
    python letters-src/letter-study/comparison.py /単体版の出力フォルダ

evidenceにテスト結果・画面を収録。幅320／390／440、各46判定。Linux上のWebKitでは一部に可視・有効確認後のDOMクリックを使用。単体版はHTTP経由で検査。実機Safari、ファイル直開き、公開URLの解決は未検証。

## 試作の境界
- 各人から相手一人への一通。新規確定でJST年月・本人・切手を一度だけ記録。初期時刻は2026年12月31日23:59 JST。月初3枚、繰越なし。再送・ハート・返信・追記・後着は追加0。失敗後取消で切手を戻さない扱いは仮。確定前に閉じれば消費0。
- 宛先ごとの受領と、本文が約650ms見えた時の既読は別。配達演技の完了を要求しない。閾値は検収用。共有OFF・不明・制約中は両者で非表示、撤回後は再許可でも旧版を出さない。メモリ中の表示制御であり暗号化・消去・実アクセス制御の検証ではない。
- 本番の複数宛先、任意作品の複数添付、DBトランザクションや複数端末、通知、演技・音・3D本棚は別工程。
