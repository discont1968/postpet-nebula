# Postchi　Ice 詳細画面の表示候補

Git の v16（23a663b3b8af08f6bf36c3d27f8899c18077902e）に対する単独レビュー用。現行ホスト v38 への適用は未検証。自動起動、ルーティング、入力の捕捉、コマンド実行、認可、対象者表示、データ取得・保存を含まない。旧 stage1 の adapter.js、controls.css、v16.patch は併用しない。他の段階の接続も不要。

## 変わる範囲

- ホストが明示的に装着した間だけ見出しを Postchi C に差し替え、Ice 詳細キャンバスを描く。ホームの筐体、部屋の実装、元の回転角と開閉はそのまま。ロゴの原寸と alt は解除時に復元。
- 既存入力で受理されたボタンの動きと液晶の選択を、操作を受けない表示層へ写す。新しい操作先やフォーカス対象は作らない。ホストが既に案内・操作できる機能だけを渡す。もとの読み上げとキーボード処理を維持する。
- 正面条件は cos(yaw) > 0.9999（約 ±0.81°）。正面への自動回転は追加しない。v16 では拡大直後が斜めの場合がある。正面に戻すまでボタン印字と液晶は消える。現行側で正面に止められない場合は接続を保留。
- 既存の操作面がないときは押下入力も液晶も接続しない。表示を動かすために仮の操作、人物、残高、認可情報を作らない。既存機能の上を覆う、権限判断が別途必要、または既存の凡例と重なる場合は装着しない。

## 隔離した Git コピーでの再現

ルートの main.js のみへのパッチ。ホストの実ファイルに直接当てない。既存のビルド依存を使い、専用アセットは隔離した検査サーバーでのみ配信する。

```sh
d=postchi-port/ui-only
git apply --check "$d/v16-ui.patch"
git apply "$d/v16-ui.patch"
npm run build
npm test
node_modules/.bin/esbuild "$d/ui.js" --bundle --minify --format=esm --outfile=dist/ice-ui.js
cp "$d/controls.css" dist/ice-ui.css
cp postchi-port/v50/letters-src/shop/postchi-c.webp dist/postchi-c.webp
```

モジュールは stage1 の renderer.js、optics.js と v50/letters-src の press-pose.js、menu-icon.js のみを再利用。CSS を先に読み、同じ ESM URL のエントリが Ice を描画でき、ホストが現在の表示面を確認した後に限り次を実行する。アセットはビルド内の固定パスのみ。prepareIce は画面ごとに繰り返さず、一つの表示面用に一度準備する。準備完了後も同じ画面が生存中か確認し、遅延した結果は破棄する。

```js
const {prepareIce} = await import('./ice-ui.js')
const {attachPostchiUI} = await import('./app.js?m=15')
const image = new Image()
image.src = 'home.png'
const mount = await prepareIce(image, 'postchi-c.webp')
// 以下は既存ホストの同期的な画面装着処理内に置く
const {view, detach} = attachPostchiUI(mount)
```

1. host の既存描画ループから詳細 Ice のキャッシュ更新時だけ view.draw(yawRadians, moving) を呼ぶ。false の場合は従来描画を実行し、装着を解除する。v16-ui.patch はこの描画分岐と解除口の見本。invalidate は描画キャッシュを無効化し次フレームを予約するだけにする。
2. 表示可能な正面フレームの後、既存の選択が変わったときだけ view.display(items, selected) を渡す。配列は現在表示してよい mail / book / heart / wallet のみ。選択なし、未知値、重複は液晶の追加印字を全消去。view.display([], null) で消灯。回転・閉鎖・フォーカス喪失後に古い選択を自動復元しない。
3. 既存の一つの入力元から受理済みの押下だけ view.down(key, x, y) に渡す。key は SELECT / ENTER / BACK、座標はキャップ半径単位で右と下が正。離したら view.up()、指外れ・中断・入力元切替は view.cancel()。連打や複数指の判定はホスト側で維持する。短押し最低96ms、長押し保持、低モーション時は本体傾斜なし。UI 側は操作結果を発火しない。
4. 画面離脱、主体変更、対象変更、別色切替、描画失敗では同期的に detach() を実行する。入力の転送を終了し、マウント関数への不要な参照も破棄。旧ハンドルの再利用は禁止。静的ファイルの取得失敗や形状不一致なら装着せず元の描画を維持する。

## 現行ホストで必要な読み取り情報

以下は Git 側の対応名。現行側の実パスは未確認。各対応パス、固定リビジョン、該当箇所の型と最小抜粋、ハッシュだけでよい。利用者情報、秘密、設定値、認可ロジック本体は不要。

| Git 側 | 照合箇所 |
|---|---|
| main.js | startDevice、inspect、draw、update、schedule、close、キャッシュ破棄、既存の正面停止・角度単位、離脱と破棄順 |
| live.js、room.js | 詳細の 2D 転写先、WebGL2 / WASM の選択、既存ルーム重畳、傾き補正、メモリ上限・コンテキスト解放 |
| dist/index.html、app.css、product.css、room.css、line-seed.css | 見出し img、dialog.device、.turn 直下の canvas、.room、積層・画面占有・印字位置、Shadow DOM と CSP |
| 既存の入力と液晶を管理するファイル | 受理済み押下・解除・取消の通知点、選択と消灯の型、入力優先順位、既存の読み上げ。該当なしなら未接続のまま |
| build.mjs、package.json、アセット一覧 | ESM エントリの同一性、CSS の適用範囲、静的 URL、許可済みの隔離ビルド経路、直前安定版への復旧方法 |

既存の family.js、chat.js、settings/、カード、認証・通信・保存処理にはフックを追加しない。閲覧系の一覧や設定 API を代用しない。

| 既存アセット | SHA-256 |
|---|---|
| mesh.gzdata | 1f4a3fbc961c846d665684571da53fd8da63c1fb7dca0acd04a34a64f401ed7d |
| raster.wasm | 9eba92ce371511412c0171aef6fe6479121cf5448b294e9b5f1ce1847a4fa68e |
| home.png | 84f89cfecfa91e560b220b6223bab6a1b217305a2e3cbbb085fc3b76677c685b |
| postchi-c.webp | 98dffd92687b80337230efc8d09339aa2d5569122d2cd722e563be8ffe05ed02 |

## 検収・復旧

隔離経路がない間は、現行の読取専用のソース・型・DOM 構造・既存イベント順・ハッシュを机上照合する。許可された匿名の形状だけをオフラインで再構成し、静的ファイル以外を遮断して差分比較する。現行ページへのスクリプト注入、本番ビルド、認可変更、実データの送受信を行わない。この結果だけで現行版を合格にしない。

- v16 で新規モジュールは圧縮前の minify 出力 19,052 バイト。フックを入れたアプリの増分は300バイト。検査用の併存構成では旧描画器と新描画器が共に常駐し得る。現行ホストでは同時確保を避け、再入場時のメモリと解放を要検査。
- 現行版の受入には、隔離コピーで既存フローの入力・遷移・読み上げ・保存と通信の差分ゼロ、追加先表示ゼロ、選択表示の許可外ゼロ、描画失敗時の旧画面維持が必要。実機 Safari と320/390/440幅で画面端、正面・背面、3ボタン短長押し、指外れ、取消、低モーション、復帰と再装着、既存カード・AI・設定・通信の動作を確認。既存表示を遮る場合は停止する。
- 隔離コピーの復旧は detach() の後で追加した検査用資産を配布対象から除外。git apply -R --check postchi-port/ui-only/v16-ui.patch の成功後、同じコマンドから --check を外して逆適用し npm run build を再実行。v16 では配布物65件のバイト一致を確認。現行環境の復元はホスト管理者が直前の正常ビルドを再確認するまで実施しない。
