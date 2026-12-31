# Postchi Web v58

開発用の分離した記録。レビューの基点は v57（833f48150b6b3642df34a50ab52c28e55e2e5d94）。Sitesのソースは e2bcbcd55aae5a8de6e2da945b6f5ab6f0593a12。既存の移植用ルートや公開設定に接続しない。架空データ、試作の表示・比較画面を含むので、このディレクトリをMuseへ配布しない。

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
