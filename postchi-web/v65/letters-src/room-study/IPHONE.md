# H02　iPhone確認用の独立ルート

H01（215fcfba085545c6ab4251de842bec3e5978a41e）から既存のROOM機能を維持した。03:22の実機確認依頼に対応。元の実験を入れていない通常のSite用パッチ。Aの統合時に source と dist の両方を追加する。H01パッチを先に適用しない。

基準は a84677b5b99f0d3b48057553c69d1540ce12e550。V38以降に移す場合はまず専用ブランチで git apply --check Postchi-H02-Route.patch を行う。競合しなければ git apply Postchi-H02-Route.patch。既存ファイルの置換なし。適用先は letters-src/room-study/、dist/letters/room-study/ と dist/letters/room-study.html だけ。Cのストアや通常のホームの導線に接続しない。通常ビルドに含めず、必要な場合だけ下記をリポジトリのルートから実行。

    node letters-src/room-study/build.mjs dist/letters/room-study --site
    node letters-src/room-study/checks.mjs
    node letters-src/check.mjs
    CHROMIUM=/path/to/chromium node letters-src/room-study/route.cjs dist /tmp/room-ch chromium
    WK=/path/to/pw_run.sh node letters-src/room-study/route.cjs dist /tmp/room-wk webkit

末尾2行の検収にはPlaywrightが必要。両エンジンでローカルループバック上の /letters/room-study を幅390/320/440で確認する。スクロール後の高さ変更、回転中の更新、移動、保護点、仮購入、持ち物への復帰、壁・床の試着、保存復元、低モーション、閲覧専用、戻るリンクを検査。実機Safariの速度、アドレスバーの挙動、認可と合成負荷は別に確認する。

公開はA担当。公開後は /letters/room-study を開く。末尾スラッシュありの /letters/room-study/ と /letters/room-study.html も同内容。Siteの拡張子・末尾スラッシュ解決は公開先で最終確認。JS・画像は同一オリジンの /letters/room-study/ 配下、フォントは既存 /letters/line-seed.css を参照。最初は自室。?store=1 で家具店、?visit=1 で編集不可。自室左上の本体へから /letters/ に戻る。背景に通常ホームを並走させない。端末やアクセサリーのタブは独立案内のみ。専用モックキーは postchi:experiment:h01:fixture-owner:room-1:v1 のまま。その他のキーや既存の残高を読まない・変更しない。実体の課金・権限は未接続。
