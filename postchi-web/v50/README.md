# Postchi Web v50

開発用の分離した記録。Webのソースは 86c18637178613b1ae8a840a82eca7381fe60f74。Sitesのソースは afa00c6189744f9517c7829a52f7c84b0f5d0f44。既存の移植用ルートや公開設定に接続しない。架空データ、試作の表示・比較画面を含むので、このディレクトリをMuseへ配布しない。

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

v50ではv49から通常画面の操作音の接続だけを更新。既存19音を使用。実iPhoneでの聞こえ方は未検証。独立した3つの試作に発音処理はない。旧資料にある適用・配布手順の再実行は不要。
