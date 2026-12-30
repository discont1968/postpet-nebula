# Postchi 第1段階　Muse ホスト接続候補

対象は Git の v16 基点 23a663b3b8af08f6bf36c3d27f8899c18077902e と原本追加 7f985d21e7ea82f5c3725b204a60dbf4cd8fad33。既存 Muse の現在のホスト版と同一とは限らない。特に v38 などのホスト側変更、認証方式、データ形式は未確認。Git の family.js はデモのため認可元に使わない。リポジトリ全体や dist の上書き、旧 PETSYNC-6 手順の実行は禁止。

## 対象と使い方

1. 隔離した v16 の作業コピーで実施。既存環境の npm 依存を用意し、ルートで次を順に行う。

```sh
git apply --check postchi-port/stage1/v16.patch
git apply postchi-port/stage1/v16.patch
npm run build
npm test
```

2. 差分は main.js、build.mjs、dist/index.html。ESM のエントリが attachPostchi を export し、Ice のレンダラーと描画ループ、詳細表示、終了処理を接続する。ビルドで controls.css と postchi-c.webp を出力する。既存のモジュールを二重起動せず、同じ URL とクエリを使う。v16 でのホスト側初期化は以下。ports は Muse で構築した認証済みの依存オブジェクトで、型は adapter.d.ts の Ports。認証・画面の破棄時に detach() を実行し、新しい主体で再接続する。

```js
const {attachPostchi} = await import('./app.js?m=15')
const detach = attachPostchi(ports)
```

3. 現行ホストが違う場合はパッチを一括適用しない。stage1 の adapter.js、renderer.js、optics.js、controls.css、v50/letters-src の menu-icon.js、press-pose.js、shop/postchi-c.webp のみを同じ相対位置で取り込む。既存の書体と Ice の同一メッシュ・テクスチャを再利用。既存ページの描画ループから connect に dialog.device、内部の .turn と直下の canvas、見出しの img、logoURL、キャッシュを破棄し次フレームを予約する invalidate、Ports を渡す。大型キャンバスの描画判定前に sample(ヨー角ラジアン, Ice描画可能) を一度呼び、live の戻り値へ第4引数として渡す。閉じるとき reset()、破棄時 destroy()。正面以外の角度では液晶操作とボタンを隠し、ホストの回転を妨げない。他色・別メッシュ・既存の操作レイヤーと併用しない。合致しなければ元の描画を維持し停止。

## 閲覧の境界

- ownsDevice は現在の自端末のときだけ true。actions の mail・book・heart・wallet は既存の認可済み画面を開くコールバックだけを登録する。未提供機能は隠す。値・残高・本文の読み取りや送信は行わない。
- members は任意。list はサーバー側で絞った閲覧可能な id と表示名だけを返す。全員取得後の端末側フィルタは禁止。選択時に canView で再照合する。openReadOnly は既存の閲覧専用画面を開き、即座に破棄関数を返す。本人確認、対象と同一スペースの照合、閲覧時のサーバー再認可はホストで強制する。閲覧中に編集、訪問、購入、送信、残高を提供しない。
- openReadOnly は中断時に通信を止め、遅延レスポンスを破棄し、戻るとき onClose を呼ぶ。破棄関数は再実行可能かつ例外を投げない。subscribe は権限変更、所属変更、ログアウト時に同期で失効を通知し解除関数を返す。通知時に表示、候補、処理中の応答を破棄する。認可基盤がない、または失効を購読できない場合は members を渡さない。
- これは閲覧の接続面まで。ホストの実画面、通信ズーム全演出、実 API は含まない。最新 Web の独立試作、データ、価格、送信、AI、音源を取り込まない。

## 検収と復旧

既存 mesh.gzdata の SHA-256 は 1f4a3fbc961c846d665684571da53fd8da63c1fb7dca0acd04a34a64f401ed7d、raster.wasm は 9eba92ce371511412c0171aef6fe6479121cf5448b294e9b5f1ce1847a4fa68e。Postchi C は 98dffd92687b80337230efc8d09339aa2d5569122d2cd722e563be8ffe05ed02。

iPhone Safari で端末正面・背面・回転、ロゴ、液晶の端、SELECT / ENTER / BACK の短押し・長押し・指外し・復帰、低モーション、ホームと設定への復帰を確認。権限あり・なし・一覧ゼロ・重複・通信中と閲覧中の失効・別アカウント切替を検収。既存の操作とスクロール、画面読み上げ、IDの不正指定に対するサーバー拒否もホスト側で確認。実機検収完了までは段階公開しない。

問題時は接続を解除し、ホストの直前ビルドに戻す。隔離した v16 では git apply -R --check postchi-port/stage1/v16.patch の成功後に同じコマンドから --check を外して逆適用し、元のビルドを再生成する。新しく出力した CSS とロゴを配布対象から外す。永続データの変更なし。
