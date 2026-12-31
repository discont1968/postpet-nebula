# Postchi Web v59

開発用の分離した記録。レビューの基点は v58（6b2562fcd80e61d49dad99e3c98d5e2f3b58c146）。Sitesのソースは 83ed290240f96191f71d9e23407739126e703ec1。既存の移植用ルートや公開設定に接続しない。架空データ、試作の表示・比較画面を含むので、このディレクトリをMuseへ配布しない。

このディレクトリで以下を実行する。distには原素材とフォントも含むため消去しない。表示の基点はdist直下の /letters/。テスト用の遷移は同じ基点に依存する。

    npm ci
    node letters-src/build.mjs
    node letters-src/charm-study/build.mjs
    node letters-src/letter-study/build.mjs
    node letters-src/room-study/build.mjs dist/letters/room-study --site
    node model/test-behavior.mjs
    node model/test-room.mjs
    node letters-src/check.mjs
    node --test letters-src/shop/*.test.mjs letters-src/family-swipe/*.test.mjs letters-src/letter-study/test.mjs letters-src/charm-study/test-*.mjs
    git diff --exit-code -- dist/letters

v54 は独立した星の部屋、v55 は旧付属品4点の分析用復元、v56 は独立手紙での9媒体と未見管理。旧紙面の寸法・カラー等は仮。実iPhone未検証。Museには配布しない。


v57 では液晶の本棚から年を選ぶと、月別アルバムが同じ URL の独立ページとして開く。縦に作品を読み、横に月を移動する。戻る操作で年選択に復帰する。元の年選択が有効ならブラウザの進む操作で同じ月に戻る。ROOMの本棚と独立手紙は従来通り。入力した内容を保存する処理の変更はない。

v56 からの実装変更は letters-src/month-feed.js、month-feed.css、lcd-picker.js のみ。配布物の変更は dist/letters/app.js と index.html。実機のセーフエリアとブラウザ端からの履歴操作は未検証。年越しの WebKit でホーム切り替え時に発生する ResizeObserver 警告は v56 でも再現している。


v58 は自分の端末でチャームを試着できる。パレットからストア、アクセサリー、チャームと進み、商品詳細で「試着する」を選ぶ。装着中は拡大とパレットが左側に移る。同じ商品の「外す」で解除する。保存対象はこのブラウザの試着枠だけで、最大3点。家族の端末には表示しない。購入、所持、ポイントには反映しない。試着にはWebGL 2が必要。実iPhone未検証。

v57 からの配布物の変更は dist/letters/app.js、index.html と models/AC-10.glb から AC-28.glb までの計21点。初期表示では未選択のモデルを取得しない。ソースは letters-src 内のビルド、端末操作、店頭の詳細画面と wear 以下に限定した。

v59 は自分の端末の部屋を比較するための検証版。通常の /letters/ は現行 8×8 を表示し、比較ボタンは出さない。/letters/?roomCompare=1 で開き、端末の下で「星空 12×12」「等倍」「4体整列」を操作する。「現行 8×8」と「整列解除」で戻る。再読み込みで比較状態をリセットし、v58の試着枠は維持する。家族の端末には適用しない。実iPhone未検証。

変更は letters-src/room-compare/ と letters-src/build.mjs のみ。端末描画は compareEntry(main(read(x.path))) でチャームと比較処理を合成した。dist/letters/app.js と index.html をこの版から再ビルドすること。比較機能の解除時は v58 の build.mjs に戻し、room-compare を参照せず再ビルドする。独立したROOM試作や実製品へは反映しない。
