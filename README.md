# PostPet · Nebula ｜ Muse移植用 v16

[設定画面](https://postpet-nebula-handoff.discont1968.chatgpt.site/muse-v16/?settings=menu) ／ [取扱説明書](https://postpet-nebula-handoff.discont1968.chatgpt.site/muse-v16/?settings=manual) ／ [移植手順と本文の受け渡し](settings/README.md)

今回は設定UIと紙の取説の表示枠のみが対象です。既存の端末・部屋を保ったまま dist/settings-panel.js を組み込めます。dist/settings-demo.js はブラウザ見本専用です。実データ、ルール本文、許可や配信には接続しません。

## 引き継いだ v15 の基準と検証手順


[端末](https://postpet-nebula-handoff.discont1968.chatgpt.site/muse-v15/#device) ／ [部屋](https://postpet-nebula-handoff.discont1968.chatgpt.site/muse-v15/#room) ／ [イベント](https://postpet-nebula-handoff.discont1968.chatgpt.site/muse-v15/?tab=events)

基準は v14（42b1e36）。この版のソースと dist は Muse 用です。公開用の架空データを使用しています。Muse では既存のデータ取得、AI補完、カードの保存先・参加状態・履歴・話者の設定を維持してください。サンプルの書き込み、初期データ投入、外部送信は行いません。

## 今後の移植ルール

Muse 用にはデバッグメニュー、旧端末・素材・UI の比較、時刻や表情の強制指定、通知テスト、単体比較ページを含めません。非表示だけにせず、配布用の HTML と JS から分離します。開発用パラメーターでも復活させません。通常の端末・部屋の切り替え、回転、拡大、キャラクターとのやり取り、カードとタブの操作は維持します。

## 移植の範囲

- dist/index.html、dist/postpet-b.webp、dist/line-seed.css と各 woff2 を参照。B案の樹脂ロゴ、LINE Seed JP、白い壁、左上光源、端末と連動する影、選択タブの水色アクリル、印刷した＋を採用。
- designs.js、wall.js、dist/soft.css、dist/wall.css、dist/product.css で、F案の配置を維持しながら質感を更新。アイコンと文字の配置、選択タブの追従、長文や狭い幅での折り返しを確認。
- plaque.js、profile.js、product.js で「次の集まり」を描画。ノーマル、表面印刷、直角・面取りなし、スタジオ反射を初期値とする。側面色は内容に連動。dist/plate-optics.png は断面用の参照画像。plate-probe.webp はフォールバック用。傾き、浮遊、低モーション設定、タップ時の該当タブとカードへの遷移を確認。
- main.js、live.js、room.js、courier.js、behavior.js、chat.js が端末・部屋・しぐさ・発話の接点。水色端末のリアルタイム描画と読み込み失敗時の代替描画を維持。モデル形状の再制作は不要。通知表現は表示のみ。
- モックはメモリ上のサンプル。既存の Muse 固有機能をデモ実装で置き換えない。フォント等のライセンスは dist/OFL.txt、dist/muse、dist 内を参照。

## 確認方法

展開してルートで次を実行し、http://127.0.0.1:8080/ を開く。ビルド済み dist のみでも配信できます。

```sh
python3 -m http.server 8080 --directory dist --bind 127.0.0.1
```

再ビルドは Node.js 環境で npm ci、npm run build、npm test の順です。配布前に build.mjs で試作用操作の混入を検査します。モデル生成の詳細は model/README.md を参照してください。表示の違いは対象版と再現手順を 07 に、検証結果は 06 と 09 に記録してください。
