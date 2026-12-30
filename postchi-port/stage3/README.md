# Postchi 第3段階　操作音

Web v56 と同じ L04 の効果音を使用。音源は ../v50/letters-src/sound/l02.wav 1件（254,252 bytes、48 kHz、mono PCM16、SHA-256 b3acbc177843f36a0c3509a30c76315b18cd05f915857cb3131e1a786541fdf7）。clips.js は同フォルダの clips.json と同じ19区間。曲、常時音、着信、送信完了音は含まない。

## ホストの準備

- 第1段階の v16.patch を適用済みの隔離コピーでのみ次を実行する。現行ホストと異なる場合はそのまま適用しない。Stage 1/2 と別に effects.js 単体でも使える。
```sh
git apply --check postchi-port/stage3/stage1-events.patch
git apply postchi-port/stage3/stage1-events.patch
npm run build
npm test
```
- 追加の変更先は main.js と postchi-port/stage1/adapter.js。Stage 1 の attachPostchi に effects を渡せるようにする。ステージの元ファイルや本番を直接置換しない。
- 同一オリジンの stage3/effects.js、clips.js、前記 WAV を相対配置する。既存の member_settings を読む正規の購読口をホストが提供する。v16 のデモは実際の設定ストアを含まない。スキーマ名、フラグ値、単位を推測して接続しない。本人の明示した効果音オン、ミュート解除、0〜100の整数音量が揃わなければ read は null を返す。設定が未取得、未選択、失効、別ユーザーならオフ。初期値の補完や保存は行わない。
- subscribe は値を更新した後、操作より先にコールバックを同期実行する。解除関数が必要。アカウントやスペース切替時は旧接続をすべて解除してから、次のセッションを確立する。購読が不可能なら接続しない。既存の操作音との二重登録を避ける。

```js
import {connectEffects} from './postchi-port/stage3/effects.js'
const effects = connectEffects({
  read: () => host.currentEffectPreferences(),
  subscribe: refresh => host.onEffectPreferencesChanged(refresh)
})
const detachDevice = attachPostchi({...ports, effects})
const detachShelf = mountShelf({...shelfPorts, onCue: effects.cue})
```

host、ports、shelfPorts はホストで対応付ける。上の例は第1段階と第2段階を両方使う場合。既存のデバイスや店頭を二重にマウントしない。第2段階を使わないときは店頭の行を省く。

## 呼び出し範囲

- 物理キーは SELECT / ENTER / BACK と中央・端、押下・解除の12音。第1段階の受理済みのタッチとキーボードから発火する。短押しの最短間隔は96ms、低モーション時27ms。指外し・取消時は解除音を送らない。
- 液晶の直接操作は menu、店頭の移動は tab、開閉は on / off。boot は明示的に筐体を開いた操作、paper は紙面を開いた操作、voice は本人がふれあいを選んだ操作にのみ、該当機能を持つホストから effects.cue(event, name) を一度だけ呼ぶ。ホスト固有の3操作には自動フックしない。試作、受信、データの反映、画面復帰から呼ばない。
- 自動再生なし。実際の操作で初めて Web Audio を起動する。未対応、拒否、未取得、160msを超えた遅延は無音を優先する。非表示・離脱で停止し、復帰だけでは再生しない。可聴性はブラウザの再生方針と出力経路にも依存する。
- 実機で初回許可、設定未取得、消音、音量、長押し、連打、操作取消、画面離脱、ユーザー切替、既存通知との干渉を確認。音声機能が失敗してもアプリの操作が完了すること。実 iPhone と実際の member_settings は未検証。

## 復旧

detachShelf()、detachDevice()、effects.destroy() を使ったものだけ実行する。ホストの接続を外す。必要なら隔離コピーで git apply -R --check postchi-port/stage3/stage1-events.patch を確認後、同じコマンドから --check を外して逆適用し、第1段階の配布物を再生成。設定、データベース、会員権限に変更はない。
