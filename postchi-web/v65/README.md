# Postchi Web v65

開発用の分離した記録。レビューの基点は v64（700aa88f72a5252899a2f950a38f06a7278d405e）。Sitesのソースは 8b77270aaabdfef335b4c91925fc813468203fcd。既存の移植用ルートや公開設定に接続しない。架空データ、試作の表示・比較画面を含むので、このディレクトリをMuseへ配布しない。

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

v60 はアルバムの日中表示のみを更新した。手紙の画面から端末に戻り、拡大して本棚で年を選ぶ。選択月の目盛りにフォーカスし、タッチ時には一覧の周囲に枠を描かない。キーボードの場合は選択位置を表示する。月名は英語の黒い立体文字で、各台座には柔らかな光を当てた。月送りは目盛り、横スワイプ、左右矢印キーで行う。縦移動は同じ月の作品、左上の戻るボタンは年選択に戻る。既存の記録、保存方法、比較モードの扱いは維持した。夜間案は含まない。

v59との差分は letters-src/month-feed.js、month-feed.css、month-sign.js と再生成した dist/letters/app.js、index.html。このディレクトリはWeb専用。実機のiPhoneとVoiceOverでは未検証。ローカルで戻す場合は隣の v59 を別の作業ディレクトリで開く。

v61 は Web だけの F08r 配達見本と L06 効果音。通常の /letters/ は従来どおり。新しいタブで /letters/?delivery=late を開き、端末を拡大して「お手紙」「手紙を受け取る」を選ぶ。既存の架空の手紙に戻り、画像を画面に収めて見ると後着の印が消える。演出の省略は液晶タップかENTER、取消はBACK。再読み込みでは同じタブの受取を繰り返さない。実送受信、生成、購入は行わない。

音の設定は既存の設定画面で変更できる。声は本人のふれあいの確定時だけに付けた。環境音は壁の部屋への明示切替後に条件が整った場合だけ。受信ベルは実受信の呼出元がなく、架空配達では鳴らない。手渡し音は演技中の接触時だけ。省電力や低モーション時、バックグラウンドに移動した場合、音源や描画の準備が間に合わない場合には演出の一部を省略する。iPhone実機は未確認。

H05の行動フックに変換を渡し、声と位置の両方を1回の読込で結合した。ビルドは node letters-src/build.mjs。既存のdistと同じバージョンのWAVも保持する。ローカルの復元時は隣のv60で再開できる。実製品に移植しない。

v62 の通常入口は従来の8×8。薄いチャームの配置Cは16通りだけ。月別アルバムは日本時間19時から翌5時まで壁と台座を夜の光に切り替える。時刻は暫定。作品の画像素材はそのまま。

/letters/?roomExpand=1 に限って部屋の比較を読み込む。Aは全景、Bは端末で8×8から部屋で12×12へ展開。「部屋へ」を選んだ後に「歩く」で確認する。2体の固定経路の検証用で、家具変更や4体自律には対応しない。低モーション時は静止画の切り替え。H05クエリとの併記時はH05を優先。実機未検証。戻す場合は隣のv61を利用する。

v63 は設定の下部から /letters/ai-guide/ へ進める。2026年12月31日 13:15:55 JST の共同編集版から、第05章の画像生成ガイドだけを公開。残り8章は章名のみで校正中・非実行。/letters/generation-guide/ が試験用の現行版、同じ階層の v0.3/ が固定版。各 rules.json と5点の参照画像を含む。QA-02 は0/2で、本番利用や自動配達は未許可。ガイドは静的配布物。既存の dist を保持して再ビルドする。

手紙の開封時は記事全体にフォーカスを移さず、タブ等の操作対象にキーボードの可視枠を残す。実iPhoneとVoiceOverは未確認。復元には隣のv62を使用する。

v64 は /letters/?roomExpand=2 でのみ4体の固定経路を確認できる。虫眼鏡と部屋ボタンで8×8から12×12へ自動で開き、閉じると外側の床と接触影を残して端が見切れる。低モーション時は歩行を停止。通常入口、roomExpand=1、roomCompare=1 は維持。自律移動や任意家具への対応は未検証。v64 の変更を戻す場合は v63 を利用する。

v65 の生活モーションは性能検証用。node letters-src/build.mjs の後に node letters-src/life-study/build.mjs も実行する。/letters/?lifeStudy=1 で端末をタップし、読書開始から約16秒で液晶をタップ。star2・star4・talk2・talk4 は値を一つ選ぶ。BACKで閉じる。低モーション、他の検証フラグとの併用では開始しない。WebKitのフレームレートは未達。実iPhone未検証。トランプと製品への採用は保留。戻す場合は v64 を使用する。
