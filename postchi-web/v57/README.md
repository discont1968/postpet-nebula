# Postchi Web v57

開発用の分離した記録。レビューの基点は v56（d714d86b23067529eef7db812eb9287354387e52）。Sitesのソースは c6f7644b3263c8e9e993b5e76752ff6132d8bbf7。既存の移植用ルートや公開設定に接続しない。架空データ、試作の表示・比較画面を含むので、このディレクトリをMuseへ配布しない。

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
