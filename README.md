# モアーカラー for YouTube

YouTube の動画の周りに、映像の色に合わせたアンビエントライトを表示する Chrome 拡張機能です。

この拡張機能は、Wessel Kroos さんの [Ambient light for YouTube™](https://github.com/WesselKroos/youtube-ambilight) を元にした**非公式の改変版**です。元の拡張機能に日本語表示を加え、名前、アイコン、問い合わせ先などを独自のものに変えています。元の拡張機能の作者とは関係がなく、元の作者にこの拡張機能について問い合わせることはお控えください。

> **English:** More Color for YouTube is an unofficial modified version of [Ambient light for YouTube™](https://github.com/WesselKroos/youtube-ambilight) by Wessel Kroos, with Japanese support. It is not affiliated with the original author. Please report issues about this version to [C0uki/youtube-ambilight](https://github.com/C0uki/youtube-ambilight/issues).

## 動作環境

### パフォーマンス
PassMark Video Card Benchmark で 1000 点以上のグラフィックカードをおすすめします。お使いのグラフィックカードの点数は、次のページで確認できます。

https://www.videocardbenchmark.net/gpu_list.php

1000 点未満でも動きますが、YouTube の動画ページが重くなったり、カクついたりすることがあります。
> パフォーマンスの問題を解決するには、[トラブルシューティングガイド](/TROUBLESHOOT.ja.md)の手順を試してください（[英語版](/TROUBLESHOOT.md)もあります）。

### ブラウザのバージョン
Chrome 121 以降に対応しています。

## プライバシー
[プライバシーポリシー](/PRIVACY-POLICY.md)をご覧ください。

## 不具合の報告と要望
不具合の報告、機能の要望、質問は [Issues](https://github.com/C0uki/youtube-ambilight/issues) で受け付けています。

## 開発
1. [Node.js（LTS）](https://nodejs.org/ja/download/)をインストールします。
2. ターミナルで `npm install` を実行します。
3. ターミナルで `npm run build` を実行します。拡張機能のファイル一式が `/dist` フォルダに出力されます。
4. Chrome に拡張機能を読み込みます。
    1. Chrome で [chrome://extensions/](chrome://extensions/) を開きます。
    2. 「デベロッパー モード」をオンにします。
    3. 「パッケージ化されていない拡張機能を読み込む」を押し、`/dist` フォルダを選びます。
5. `/src` フォルダのファイルを変更したら、次の手順で反映します。
    1. ターミナルで `npm run build` を実行します。
    2. [chrome://extensions/](chrome://extensions/) で、拡張機能のカードにある更新ボタンを押します。

## ライセンス
[MIT License](/LICENSE) です。元の拡張機能の著作権表示も含みます。
