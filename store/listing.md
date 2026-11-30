# Chrome ウェブストアの掲載情報（下書き）

デベロッパー ダッシュボードの各欄に、そのまま貼り付けて使えます。

## ストアの掲載情報

### 名前
マニフェストの `__MSG_extName__` から自動で入ります。
- 日本語: モアーカラー for YouTube
- 英語: More Color for YouTube

### 概要（132文字以内）
マニフェストの `__MSG_extDescription__` から自動で入ります。
- 日本語: YouTubeの動画の周りにアンビエントライトを表示します。Ambient light for YouTube™ の非公式の改変版です。
- 英語: Adds ambient light around YouTube videos. An unofficial modified version of Ambient light for YouTube™.

### 説明（日本語）
```
YouTube の動画の周りに、映像の色に合わせた光を広げて表示します。テレビの背面ライトのように、画面の外まで色が広がって見えます。

主な機能
・動画の色に合わせたアンビエントライトの表示
・ぼかし、広がり、明るさ、彩度などの細かい調整
・上下・左右の黒帯の自動検出と除去
・通常表示、シアターモード、全画面表示ごとの有効・無効の切り替え
・ページのヘッダーや周りの要素への影の追加
・設定のファイルやクラウドへのエクスポート／インポート
・日本語と英語の表示（ブラウザの表示言語に合わせて切り替わります）

使い方
YouTube の動画を開くと、プレーヤー右下に設定ボタンが表示されます。ここから各種の設定を変更できます。

この拡張機能について
この拡張機能は、Wessel Kroos さんの「Ambient light for YouTube™」（MIT License）を元にした非公式の改変版です。元の拡張機能の作者とは関係がありません。不具合の報告や要望は、次のページで受け付けています。
https://github.com/C0uki/youtube-ambilight/issues

YouTube は Google LLC の商標です。この拡張機能は Google や YouTube とは関係がありません。
```

### 説明（英語）
```
Adds a glow around YouTube videos that follows the colors of the video, like a bias light behind a TV.

Features
- Ambient light that follows the colors of the video
- Fine-grained settings for blur, spread, brightness, saturation and more
- Automatic detection and removal of black bars
- Enable or disable per view: small, theater and fullscreen
- Shadows for the page header and the surrounding content
- Export and import settings to a file or to the cloud
- English and Japanese, following the browser's display language

How to use
Open a YouTube video. A settings button appears at the bottom right of the player.

About this extension
This is an unofficial modified version of "Ambient light for YouTube™" by Wessel Kroos (MIT License). It is not affiliated with the original author. Please report issues and requests at:
https://github.com/C0uki/youtube-ambilight/issues

YouTube is a trademark of Google LLC. This extension is not affiliated with Google or YouTube.
```

### カテゴリ
写真（または「ツール」）

### 言語
日本語（英語の掲載情報も追加する）

## プライバシーへの取り組み（Privacy practices）タブ

### 単一用途の説明
```
YouTube の動画の周りに、映像の色に合わせたアンビエントライトを表示します。
```

### 権限が必要な理由
- `storage`:
  ```
  ユーザーが変更した設定（ぼかしの強さ、明るさ、有効にする表示モードなど）と、クラッシュレポートの送信設定を保存するために使います。
  ```
- ホスト（`https://www.youtube.com/*` へのコンテンツスクリプト）:
  ```
  YouTube の動画ページで動画の色を読み取り、その周りにアンビエントライトを表示するために使います。ほかのサイトでは動作しません。
  ```

### リモートコード
「いいえ、リモートコードを使用していません」を選ぶ。スクリプトはすべて拡張機能のパッケージに含まれています。`eval()` や `new Function()` は使っていません。画像の解析に使う Web Worker も、パッケージ内の関数から作っています。

### データの使用
収集するデータとして、次の2つにチェックを入れる。
- 「ウェブ履歴」: クラッシュレポートに、クラッシュ時に見ていた動画の URL が含まれることがあるため
- 「ウェブサイトのコンテンツ」: クラッシュレポートに、YouTube のレイアウトの状態が含まれることがあるため

フィードバックフォームは、利用者が自分で開いて送信するものなので、拡張機能が自動で集めるデータには含めない。フォームに入力済みになる拡張機能のバージョン、OS、ブラウザも、送信するかどうかは利用者が決める。

そのうえで、次の3つの宣言にすべてチェックを入れる。
- 承認されている用途以外で、ユーザーデータを第三者に販売、転送しない
- 拡張機能の単一用途と関係のない目的で、ユーザーデータを使用、転送しない
- 信用度の判断や融資の目的で、ユーザーデータを使用、転送しない

### プライバシーポリシーの URL
```
https://github.com/C0uki/youtube-ambilight/blob/develop/PRIVACY-POLICY.md
```

## 用意が必要な画像
- アイコン（128×128）: パッケージ内の `images/icon-128.png` が使われます
- スクリーンショット（1280×800 または 640×400）: 1〜5枚。`store/screenshots/` の4枚を、番号の順にアップロードする
- プロモーション用の小タイル（440×280）: 任意

## テスター用の手順（Test instructions）
ログインは不要です。審査担当者が英語で読む欄なので、英語で入力します。
```
No account or login is needed.
1. Open any YouTube video, for example https://www.youtube.com/watch?v=aqz-KE-bpKQ
2. An ambient light that follows the colors of the video appears around the player.
3. Click the gear button with the "MC" badge at the bottom right of the player to open the settings menu. Changing a setting (for example "Blur" or "Spread") updates the light immediately.
4. Press the theater mode or fullscreen button of the player to see the light in those views.
5. Click the extension icon in the toolbar to open the options page, where settings can be exported or imported and crash reports can be configured.
The extension only runs on https://www.youtube.com.
```

## 公開前の確認
- **デベロッパー登録に使う Google アカウント:** 登録したあとで別のアカウントに変えることはできません。拡張機能だけを別のアカウントに移す手続きはあります。普段使いのアカウントとは分けて、開発用のアカウントで登録するのが無難です。
- **登録料:** 一度だけ5ドルで、更新の費用はありません。支払いには、Google ペイメントのお支払いプロファイルが使われます。氏名や住所が実際と違うと確認で止まることがあるので、先に確かめておきます。
- **権限:** `storage` だけを使い、ほかのサイトへのアクセス権（`host_permissions`）は求めていません。コンテンツスクリプトは `https://www.youtube.com/*` でだけ動きます。
- **マニフェスト:** Manifest V3 です。アイコンは 16・32・48・128px を入れています。
