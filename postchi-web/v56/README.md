# Postchi Web v56

開発用の分離した記録。Webのソースは 156985c1ebadcab5f505cafc8ef017f6e5a39878。Sitesのソースは 2fb690a7735cc333be94193d39e01da1a20be158。既存の移植用ルートや公開設定に接続しない。架空データ、試作の表示・比較画面を含むので、このディレクトリをMuseへ配布しない。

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
