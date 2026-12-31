# H05 | 同じ端末の中で部屋を比較する

Web v56 156985c1ebadcab5f505cafc8ef017f6e5a39878 から分離した feature/h05-compare。元の Library リリース ZIP の SHA-256 は 5cc814246359d8acc9758d0f8dc7289cb7bbbfba3c5dfa938e3620a55a56cf47。H03 の採用や公開は未決。通常の部屋を維持する。

## 試し方

- 配信ルートを dist にし、同じ端末を /letters/?roomCompare=1 で開く。初期は現行。クエリなしの /letters/ には比較ボタンは出ない。設定の保存、実データへの接続は行わない。
- 端末の下で「星空 12×12」「現行 8×8」を往復。虫眼鏡で液晶を拡大して再比較。部屋アイコンで部屋だけに切り替える。ドラッグで向きを変え、同じ向きで比較する。初期姿勢に戻すには再読み込みする。
- 「4体整列」は構図比較用。各室で4体が正面を向く。整列だけ解除するには「整列解除」。普段の v56 そのものに戻すには「現行 8×8」で整列を解除するか、再読み込み。星空の「等倍」は現行と同じ投影幅で、両端が切れる。「全景」で戻せる。
- 他の端末を訪問中は比較ボタンを隠し、訪問先の内装と元のアバターの寸法を使用。ネコの単体拡大と乗り物では比較を隠す。H03の編集画面、購入、H04、Muse は変更していない。

## 見え方

同じ v56 の筐体、骨格、光、時刻、時計、正投影、方位 angle − 0.69813、仰角 0.441、縦位置 −0.89。全景の投影幅は 9.25 と 13.875。1マスは 0.75 のまま。12×12全景での顔の表示寸法は約2/3。端末1280pxは DPR3 の条件。部屋の原画幅は通常液晶368、拡大634、部屋静止時960、回転中480の既存設定を使う。

星空は H03 の classic.js と model.js の標準家具を使用。初回選択時にだけ内装を生成し、以後は同じ部屋 WASM と描画ループで再利用。現在版の通常姿勢は元々来客が小さいので元の姿を維持。星空と「4体整列」は各種族の固有造形を維持し、耳や尻尾を除く正面の頬幅で体格を合わせる。外接箱は同一ではない。整列は配置と視線を比較する機能で、時間・表情は止めない。H03 の訪問者代役で使った色違いネコ3体を通常端末には追加しない。

動きは v56 の既存進行を使い、星空では一部の移動先とタップ位置を家具位置に対応。自律的な経路探索、衝突回避、来客と主役の動的な接触、家具IKの検証は範囲外。種族ごとの動きや会話中の吹き出しで一部が重なり得る。流れる時間を固定するのは QA のみ。

## A への統合メモ

同じ基準の独立作業コピーで以下を実行する。

```sh
cp -a dist/letters ../before
git apply --check ../H05-source.patch
git apply ../H05-source.patch
npm ci
node letters-src/build.mjs
```

- 変更元は letters-src/build.mjs の import、inserts(b) 直後の compareRenderer(b)、muse-src/main.js 読込時の compareEntry(read(x.path)) と新規 letters-src/room-compare/。G/M が同ビルドを変更した場合はこの3箇所を合成。esbuild は先に結果を返した onLoad が優先。room.js、behavior.js、muse-src/main.js、room-study/classic.js に別の加工があれば両方適用して再検収する。共有元のファイルは一切書き換えない。
- dist/letters/app.js と index.html は全担当を合成後に再生成。単独版生成物で他担当分を上書きしない。H05-full.patch は素の v56 専用で生成物込み。source と full の二重適用は禁止。素の基準への復旧は git apply -R --check H05-full.patch を確認後 git apply -R H05-full.patch。複合版は H05 のみ外し再ビルドする。共有サイトへの反映は統合担当で判断。

## QA

Node で playwright を解決できる環境で CHROMIUM と WK にそれぞれブラウザの実行パスを設定。LIGHT=1 で途中画像を間引く。文字列 wk は WebKit、それ以外は Chromium。任意の第4引数は 320、390、440 のいずれか。例はリポジトリ直下で実行。

```sh
node letters-src/room-compare/test.cjs ch ../check-ch ../before
node letters-src/room-compare/test.cjs wk ../check-wk ../before
node letters-src/room-compare/live.cjs ch ../motion-ch
node letters-src/room-compare/live.cjs wk ../motion-wk
RECORD=1 node letters-src/room-compare/capture.cjs ch ../qa/shots
```

test は時刻と乱数を固定し、低モーションの通常入口、比較入口、20回の交互押下、描画後の画素ハッシュ、訪問先、端末から部屋への往復、再読込と保存領域を調べる。live は通常モーションでの回転、設定、効果音の呼出回数、ストア、ふれあい、メール、手紙作成画面を確認。テストはローカルの配信先だけを許可。録画は Chromium の低モーションで冒頭のロードと静止待ちをトリミング。Playwright のタッチとマウスドラッグは実機の Safari、聴感、熱、GPU、実測フレームレートを保証しない。
