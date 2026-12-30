# Postchi Web v53

開発用の分離した記録。Webのソースは 32d60fe4b6e2365a36543c37edeaec53a4abd799。Sitesのソースは 626560208c6722fa474218f97a70f3eeed40c048。既存の移植用ルートや公開設定に接続しない。架空データ、試作の表示・比較画面を含むので、このディレクトリをMuseへ配布しない。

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

v50から月別アルバムと展示4品の画像を更新。独立した試着ページだけに自然な揺れを追加した。実iPhoneは未検証。旧資料にある適用・配布手順の再実行は不要。
