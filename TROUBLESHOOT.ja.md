[English](/TROUBLESHOOT.md)

# パフォーマンスの改善とトラブルシューティング
ブラウザでの動作を軽くし、CPU と GPU の使用量を減らすためのガイドです。
問題を調べるときは、まずモアーカラーの設定を軽い値にしてから、ブラウザの設定を見直すのが近道です。

## 最初に確認すること
  1. 設定を細かく調整する前に、ほかの拡張機能が読み込み時間や、動画とアンビエントライトの同期に影響していないかを確かめてください。 \
    \
     ほかの拡張機能を一時的にオフにすると確かめられます。 \
     ヒント: シークレット ウィンドウでは拡張機能が初期設定で無効になっているので、モアーカラーだけをシークレット ウィンドウで許可して試すと、早く確かめられます。 \
    \
    ブラウザのデベロッパー ツールで、パフォーマンスを計測する方法もあります。Firefox での手順は、[ほかの2つの拡張機能が原因だった事例の Issue（英語）](https://github.com/WesselKroos/youtube-ambilight/issues/288#issuecomment-2971333406)で紹介されています。

  2. 内蔵または専用のグラフィックカードがある端末で使ってください。ハードウェア アクセラレーションが使えない端末では、アンビエントライトはなめらかに動きません。

  3. ブラウザやグラフィックカードのドライバーを更新したあとに、急に問題が出ることがあります。[既知の問題と解決方法](#既知の問題と解決方法)に当てはまるものがないかを確かめてください。

### 目次
- [モアーカラーの設定](#モアーカラーの設定)
- [ブラウザの設定: Chrome / Edge / Opera / Vivaldi（Chromium 系のブラウザ）](#chrome--edge--opera--vivaldichromium-系のブラウザ)
- [ブラウザの設定: Firefox](#firefox)
- [既知の問題と解決方法](#既知の問題と解決方法)
- [トラブルシューティングの相談とブラウザのバグの報告](#トラブルシューティングの相談とブラウザのバグの報告)

---

# モアーカラーの設定
### かんたんな手順
動作を軽くする設定を、すばやく済ませる手順です。

1. 設定メニューの右上にある「すべての設定をリセット」の矢印を押し、次の設定を変えます。
    - 画質 > フレームレートの上限（毎秒）: `30 fps` _（60 fps の動画を見るときに、GPU の使用量が減ります）_
    - 画質 > WebGLレンダラー（消費電力が少ない）: `オン` _（表示されない場合は、ブラウザで WebGL を有効にする必要があります）_
    - 画質 > 解像度: `25%`

### 細かく設定する手順
今の設定をリセットしたくない場合は、次の軽い設定から始めてください。そこから設定を一つずつ上げていくと、お使いの端末でどこまで動かせるかを確かめられます。

- 設定
  - 詳細設定: `オン`
- 画質
  - 同期: `動画のフレームレート` __（Firefox では `デコードのフレームレート`）__
  - フレームレートの上限（毎秒）: `30 fps` _（60 fps の動画を見るときに、GPU の使用量が減ります）_
  - WebGLレンダラー（消費電力が少ない）: `オン` _（表示されない場合は、ブラウザで WebGL を有効にする必要があります）_
  - 解像度: `25%`
  - 動画をアンビエントライトに同期: `オフ`
  - なめらかな動き（フレームブレンド）: `オフ`
- ページのコンテンツ
  - 影を文字とボタンだけに付ける: `オン`
- 動画
  - 影のサイズ: `0%`
- 黒帯と色付きの帯を取り除く
  - 上下の黒帯を取り除く: `オフ`
  - 左右の黒帯を取り除く: `オフ`
- アンビエントライト
  - ぼかし: `30% 以下`
  - 広がり: `30% 以下`

---

# ブラウザの設定
軽く動かすには、内蔵または専用のグラフィックカードが必要です。ブラウザでハードウェア アクセラレーションを有効にし、ブラウザがグラフィックカードを使っているかを確かめてください。手順はブラウザごとに違います。

## Chrome / Edge / Opera / Vivaldi（Chromium 系のブラウザ）
### グラフィックカードが使われているかを確かめる
1. ブラウザがグラフィックカードを使う設定になっているかを確かめます。
    1. [chrome://settings/system]() を開きます。 _（ブラウザは `chrome://` で始まるリンクを開かないので、この URL をコピーして新しいタブに貼り付けてください）_
    2. 「グラフィック アクセラレーションが使用可能な場合は使用する」をオンにします。

2. ブラウザがグラフィックカードを認識しているかを確かめます。
    1. [chrome://gpu]() を開きます。
    2. `GL_RENDERER` の値が、お使いのグラフィックカードの名前になっているかを確かめます。

グラフィックカードが認識されていない場合は、ハードウェア アクセラレーションが無効になっているか、ブラウザにグラフィックカードが割り当てられていない可能性があります。割り当ては、次のコントロールパネルか Windows の設定で変えられます（リンク先はすべて英語です）。
- [NVIDIA](https://nvidia.custhelp.com/app/answers/detail/a_id/5035/kw/preferred)
- [AMD と Intel の切り替え可能なグラフィックス](https://www.amd.com/en/support/kb/faq/dh-017)
- [Windows のグラフィックの設定](https://www.amd.com/en/support/kb/faq/gpu-110#faq-Customizing-Graphics-Performance-Preference-for-a-Desktop-App)

### グラフィックカードの機能が使われているかを確かめる
1. [chrome://gpu]() を開きます。
2. 次の値を確かめます（この画面は英語で表示されます）。
    - Canvas: `Hardware accelerated`
    - Compositing: `Hardware accelerated`
    - OpenGL: `Enabled`
    - Rasterization: `Hardware accelerated`
    - Skia Renderer: `Enabled`
    - Video Decode: `Hardware accelerated`
    - WebGL: `Hardware accelerated`
    - WebGL2: `Hardware accelerated` _（WebGL2 には、DirectX 11 に対応したグラフィックカードが必要です）_

`Enabled` や `Hardware accelerated` になっていない値がある場合は、[chrome://flags]() で一部の機能を有効にできます。

> __注意: フラグを有効にすると、ブラウザが落ちるおそれが常にあります。__
>
> 落ちるようになった場合は、ショートカットのリンク先に `--no-experiments` を付けると、フラグを使わずに Chrome を起動できます。 _（ショートカットのリンク先の例: `"...\chrome.exe" --no-experiments`）_

[chrome://gpu]() の値を直せる可能性があるフラグは次のとおりです。
- [chrome://flags/#ignore-gpu-blocklist](): `Enabled`（あわせて [chrome://settings/system]() で「グラフィック アクセラレーションが使用可能な場合は使用する」をオン）
  - Compositing
  - OpenGL
  - Skia Renderer
  - WebGL
  - WebGL2
- [chrome://flags/#disable-accelerated-2d-canvas](): `Enabled`
  - Canvas
- [chrome://flags/#enable-gpu-rasterization](): `Enabled`（`Default` でも動く場合があります）
  - Rasterization
- [chrome://flags/#disable-accelerated-video-decode](): `Enabled`
  - Video Decode

### 最適なグラフィックバックエンドを選ぶ
ハードウェア アクセラレーションを有効にすると、ブラウザはいくつかのグラフィックバックエンドを使えるようになります。お使いの端末で安定して動くもののうち、いちばん速いものを選んでください。グラフィックカードによっては、正しく動かないバックエンドや、まったく動かないバックエンドもあります。
1. [chrome://flags/#use-angle]() を開き、プルダウンを開きます。
2. 速い順に `D3D11on12 > D3D11 > D3D9 > OpenGL` を一つずつ選びます。選ぶたびに、いくつかのページを開いて動画を再生し、正しく動くかを確かめてください。正しく動いた最初のものが、お使いのグラフィックカードで使えるいちばん速いバックエンドです。

> `Vulkan` というバックエンドもあります。元の作者の端末では、速さは `OpenGL` と `D3D9` のあいだくらいで、動画を再生すると落ちたそうです。試す場合は、次のフラグで有効にできます。
>  - [chrome://flags/#enable-vulkan]() `Enabled`

---

## Firefox
### グラフィックカードが使われているかを確かめる
1. Firefox がグラフィックカードを使う設定になっているかを確かめます。

   1. [about:preferences]() を開きます。 _（ブラウザは `about:` で始まるリンクを開かないので、この URL をコピーして新しいタブに貼り付けてください）_
   2. 「パフォーマンス」までスクロールします。
   3. 「推奨のパフォーマンス設定を使用する」をオフにし、「ハードウェアアクセラレーション機能を使用する (可能な場合)」がオンになっていることを確かめます。

> 「ハードウェアアクセラレーション機能を使用する (可能な場合)」が最初からオンだった場合は、「推奨のパフォーマンス設定を使用する」をオンに戻して構いません。

2. Firefox がグラフィックカードを認識しているかを確かめます。
    1. [about:support#graphics-gpu-1-tbody]() を開きます。
    2. 次の値を確かめます。
        - GPU #1 > アクティブ（Active）: `はい`（`Yes`）
        - GPU #1 > 説明（Description）: お使いのグラフィックカードの名前

グラフィックカードが認識されていない場合は、ハードウェア アクセラレーションが無効になっているか、ブラウザにグラフィックカードが割り当てられていない可能性があります。割り当ては、次のコントロールパネルか Windows の設定で変えられます（リンク先はすべて英語です）。
- [NVIDIA](https://nvidia.custhelp.com/app/answers/detail/a_id/5035/kw/preferred)
- [AMD と Intel の切り替え可能なグラフィックス](https://www.amd.com/en/support/kb/faq/dh-017)
- [Windows のグラフィックの設定](https://www.amd.com/en/support/kb/faq/gpu-110#faq-Customizing-Graphics-Performance-Preference-for-a-Desktop-App)

### グラフィックカードの機能が使われているかを確かめる
1. [about:support#graphics]() を開き、次の値を確かめます。
    - Compositing: `WebRender`
    - WebGL 1 Driver Renderer: お使いのグラフィックカードの名前
    - WebGL 1 Driver Version: `OpenGL ES 2.0.0`
    - WebGL 2 Driver Renderer: お使いのグラフィックカードの名前
    - WebGL 2 Driver Version: `OpenGL ES 3.0.0`
    - Direct2D: `true`

2. [about:support#graphics-decisions-tbody]() を開き、次の値を確かめます。
    - HW_COMPOSITING: `available`
    - D3D11_COMPOSITING: `available`
    - DIRECT2D: `available`
    - D3D11_HW_ANGLE: `available`
    - GPU_PROCESS: `available`
    - WEBRENDER: `available`
    - WEBRENDER_QUALIFIED: `available`
    - WEBRENDER_COMPOSITOR: `available`
    - VP9_HW_DECODE: `available` _（YouTube の動画の多くは VP9 で配信されているので、特に大事です）_

手順1と2の値に違うものがある場合は、[about:config]() で機能を有効にできます。端末によって必要な設定が違うので、違っていた値に合う設定を探す必要があります。まずは、次の設定を試してみてください。
- gfx.webrender.all: `true`
- gfx.webrender.compositor: `true`
- gfx.webrender.compositor.force-enabled: `true`
- gfx.webrender.enabled: `true`
- gfx.webrender.force-angle: `true`

> Firefox でハードウェア アクセラレーションを有効にする方法は、Mozilla の Wiki（英語）に詳しく書かれています。 https://wiki.mozilla.org/Blocklisting/Blocked_Graphics_Drivers#How_to_force-enable_blocked_graphics_features

---

# 既知の問題と解決方法

## 1. ブラウザのウィンドウを2つ開いていると、動画がカクつく、または止まる

Chromium 系のブラウザ（Chrome、Edge、Opera）では、別のウィンドウでアニメーションなどの描画が動いていると、動画の再生がおかしくなることがあります。たとえば、読み込み中のアニメーションや、カーソルを合わせると少しずつ色が変わるリンクなどです。一部の CPU や GPU の組み合わせだけで起き、すべての環境で起きるわけではありません。

   __回避するには、次の手順を試してください。__
   1. chrome://flags（Edge なら edge://flags、Opera なら opera://flags）を開きます。
   2. 「Hardware-accelerated video decode」（#disable-accelerated-video-decode）というフラグを探します。
   3. そのフラグを `Disabled` にします。
   4. 右下の「再起動」ボタンを押します。

これで直った場合は、この Chromium のバグに当てはまっています。
Chromium の開発者がお使いのハードウェアでもバグを直せるように、次のバグ報告に CPU と GPU の構成を書き込んでください（英語）。
[Issue 1461254: Video playback freezes when 2 visible windows have running animations](https://bugs.chromium.org/p/chromium/issues/detail?id=1461254)

## 2. 4K 以上や 50/60fps の動画がカクつく、またはフレームが抜ける

1. Windows で NVIDIA のグラフィックカードを使っている場合は、次の問題に当てはまるかもしれません（英語）。
   [Issue 1431590: Frame drops and jitter on 4k60fps videos when NVidia's Power management mode is set to Adaptive](https://bugs.chromium.org/p/chromium/issues/detail?id=1431590)

   __回避するには、次の手順を試してください。__
   1. 動画のデコードに NVIDIA の GPU が使われているかを確かめます。タスク マネージャーの「パフォーマンス」>「GPU」で、「Video Decode」のグラフが動いているかを見ると分かります。使われていない場合は、Windows の設定や NVIDIA コントロールパネルで、ブラウザが NVIDIA の GPU を使うように変えてください。
   2. NVIDIA コントロールパネルを開き、「3D 設定」>「3D 設定の管理」>「グローバル設定」を開きます。Google Chrome 用に個別の設定をしている場合は、「プログラム設定」で Google Chrome（chrome.exe）を選びます。ほかのブラウザでも同じように設定できます。
   3. 「電源管理モード」を「パフォーマンス最大化を優先」にし、「適用」を押します。
   4. パソコンを再起動します。NVIDIA コントロールパネルの変更は、再起動するまで反映されないことがあるためです。
   5. https://www.youtube.com/watch?v=dIZTaFa3HUg を開き、画質を 4K 60fps にします。
   6. 30秒以上再生し、カクつきやフレームの抜けがなくなったことを確かめます。

2. グラフィックカードを複数使っている場合（たとえば CPU 内蔵の AMD／Intel の GPU と、専用の NVIDIA／AMD／Intel の GPU）は、一つずつ試して、いちばん調子のよいものを選んでください。アプリごとに使う GPU は、OS の設定で選べます。
   > Windows では、__設定 > システム > ディスプレイ > グラフィック__ でブラウザを一覧に追加し、使う GPU を選んでから、ブラウザを再起動します。

3. Chromium 系のブラウザでは、D3D11on12 のグラフィックバックエンドのほうが効率よく動きます。有効にする方法は、[最適なグラフィックバックエンドを選ぶ](#最適なグラフィックバックエンドを選ぶ)をご覧ください。

<a id="nvidia-rtx-video"></a>
## 3. NVIDIA RTX Video Super Resolution（VSR）や RTX Video HDR が動かない

   __NVIDIA RTX Video を使えるようにするには、次の手順を試してください。__
   1. モアーカラーの設定メニューを開きます。
   2. 「詳細設定」をオンにします。
   3. 「動画 > 動画の表示乱れの回避策」をオフにします。
   4. 次の2つのうち、どちらかを設定します。
      - 「動画 > デバンディング（ノイズ）」を `0%` にする
      - 「画質 > デバンディングの最適化対象」を `LCD（通常）` にする \
      （`OLED（オーバーレイ）` と「動画 > デバンディング（ノイズ）」を組み合わせると、NVIDIA RTX VSR が動かないためです）
   5. （任意）「詳細設定」をオフに戻します。

> **注意:** Firefox では、動画の黒帯を取り除くと、RTX VSR／HDR が常に無効になります。動画を少しでも変形すると、Windows のマルチプレーン オーバーレイ（MPO）機能が無効になるためです。

> **注意:** NVIDIA RTX Video には、Windows のマルチプレーン オーバーレイ（MPO）機能が必要です。ただし、この機能は一部の端末で表示乱れを起こします。 \
> 表示乱れが起きる場合は、「動画 > 動画の表示乱れの回避策」をオンにすると防げます。この設定は、Windows のマルチプレーン オーバーレイ機能を無効にします。
>
> 起こりうる表示乱れについては、次の報告をご覧ください（英語）。
> - [Chromium: Occasionally checkered artifacts when using drawImage directly in the video.requestVideoFrameCallback callback](https://bugs.chromium.org/p/chromium/issues/detail?id=1155285)
> - [Chromium: Video is incorrectly scaled in fullscreen modus (and via the F11 key)](https://issues.chromium.org/issues/338237034)
> - [Chromium: Thin black line appears around the video](https://issues.chromium.org/issues/40228515)
> - [Firefox: Thin black line appears around the video](https://github.com/WesselKroos/youtube-ambilight/issues/238)
---

# トラブルシューティングの相談とブラウザのバグの報告
ここまでの手順で解決しない場合は、次のページから不具合を報告したり、相談したりできます。
- Firefox: [Firefox のバグを報告する（英語）](https://bugzilla.mozilla.org/enter_bug.cgi)
- Chrome / Edge / Opera / Vivaldi（Chromium 系のブラウザ）: [Chromium のバグを報告する（英語）](https://bugs.chromium.org/p/chromium/issues/wizard)
- モアーカラー for YouTube: [トラブルシューティングを相談する](https://github.com/C0uki/youtube-ambilight/issues/new?template=performance_issue.md)
