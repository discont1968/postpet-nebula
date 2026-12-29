# PostPet · Nebula

[端末](https://postpet-nebula-handoff.discont1968.chatgpt.site/?ui=f#device) ／ [部屋](https://postpet-nebula-handoff.discont1968.chatgpt.site/?ui=f#room) ／ [キャラクター](https://postpet-nebula-handoff.discont1968.chatgpt.site/?ui=f#cat)

Webモック v14（元版 0335e3d）を基にした移植用スナップショット。個人名やメッセージは公開用のサンプルに差し替えています。予定とタスクはデモデータです。実際の家族スペース、実ユーザーの記憶、AIの自動更新には接続していません。

## 動かす

ビルド済みの dist を静的HTTPサーバーで配信します。依存パッケージのインストールは不要です。

```sh
python3 -m http.server 8080 --directory dist --bind 127.0.0.1
```

ブラウザで http://127.0.0.1:8080/?ui=f#device を開きます。端末を回し、タップで部屋へ。予定当日の演出は `?ui=f&time=plan#room`、車の試作は `?ui=f&pose=ride#cat` で確認できます。

## 移植するときの入口

| ファイル | 役割 |
| --- | --- |
| main.js、live.js、light.js | 端末、素材、操作、液晶と部屋の切り替え |
| room.js、courier.js、ride.js | 部屋とカメラ、Nebulaの造形・表情・持ち物、乗車デモ |
| behavior.js | 時間帯と予定による行動、割り込み |
| family.js、chat.js | サンプルカードとカードから取得する発話候補。Muse側のデータとAIに合わせて置き換える箇所 |
| designs.js、dist/*.css | UIの比較と表示 |
| model/ | 形状生成と描画、テスト、再ビルド手順 |

## 検証

```sh
node model/test-behavior.mjs
node model/test-room.mjs
```

JSを変更したら npm ci の後、[再ビルド手順](model/README.md) に従って dist/app.js を更新します。アセットとWebAssemblyは dist に含まれます。フォント、Three.js のライセンス表示は dist/muse と dist にあります。
