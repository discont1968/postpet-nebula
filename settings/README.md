# 設定と付属の取扱説明書 ｜ v16

[設定](https://postpet-nebula-handoff.discont1968.chatgpt.site/muse-v16/?settings=menu) / [取扱説明書](https://postpet-nebula-handoff.discont1968.chatgpt.site/muse-v16/?settings=manual)

v15（a32e9db）に重ねるUIです。変更対象は右上の設定ボタン、名札、設定4画面、冊子の表紙・目次・章移動までです。既存の画面・タブ・3D描画・影の調整・AI・保存先を維持してください。公開モックの一括置換は避けてください。

## Museへの取り込み

1. 現在版と復元方法を記録。既存ヘッダーの部屋／端末切替があることを確認します。main header を1つだけ使い、設定の入口を重複させません。
2. dist/settings-header.css を既存CSSの後で読み込みます。v15で使用中の共通CSS変数・LINE Seed JP・muse/mini.svg を維持し、紙の繊維画像 dist/art/rag.svg を画面のURLから art/rag.svg で参照できる位置に置きます。
3. dist/settings-panel.js はCSSを内包したESモジュールです。ヘッダーの生成後に呼び出します。下記の最小構成なら、設定の変更はこの画面のメモリ内に限られ、送信・権限取得・永続化はありません。

```js
import {initPanel} from './settings-panel.js';
initPanel();
```

4. settings/panel.js と settings/panel.css が編集元です。メンバー表示は任意の members 配列（表示名、区分、muse/ 内の画像ファイル名の順）です。公開用の架空メンバーとlocalStorageは settings/preview.js および配信用の dist/settings-demo.js に隔離しています。Museには両者を取り込まず、見本の値を実設定の初期値に使わないでください。
5. JSONは項目・初期表示・章構成の見本です。外部の共有許可と本人設定は引き続きMuseが管理します。4画面は表示と操作確認のみ。自動取得・共有・配達・返信・訪問・通知やポイント付与を有効化しません。LEDは装飾です。

## 後から本文を組み込むとき

取説の本文はオーナーとNebulaの合意後、Muse内で一つの原稿を管理します。家族とAIが同じ版を参照します。公開リポジトリや公開用JSONに実際の原稿、履歴、家族情報を追加しません。

- settings/settings.json の manual を雛形にします。現状 version と各 body は null、history は空です。未設定時は「見本」「本文は準備中です。」を表示します。
- Museが閲覧可能と確認した版を描画前に initPanel({manual}) へ渡せます。章IDは personality / messages / behavior / sharing / motion の順で固定。章には id、title、topic、body（プレーンテキスト）、履歴には date と summary を使います。本文はHTMLとして解釈しません。JSONを公開サーバーから自動取得する処理はありません。
- 現時点での作業は空の表示枠までです。編集画面・AIの行動変更・履歴保存は後続の合意対象です。

## 検証と復元

- リポジトリ直下で npm ci → npm run build → npm test。dist をHTTP配信し、右上の設定、近況スイッチ、配達三択、訪問、通知時間、説明書の全5章、目次、戻る、閉じるを確認します。試作での確認は架空の値のみです。
- 実機で端末から部屋、回転、端末への復帰、予定カードへの移動、上部の影とフェード、低モーション、狭い幅での見切れ、デバッグメニューが出ないことを確認します。表示以外の接続テストは今回の範囲外です。
- 不具合時は設定の初期化と追加CSSを外し、適用直前の正常な画面へ戻します。既存データを初期化しません。旧版の全体上書きは避けます。
