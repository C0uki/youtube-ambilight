# プライバシーポリシー（モアーカラー for YouTube）

- この拡張機能は、URL が https://www.youtube.com で始まるタブでだけ動作します。アンビエントライトを表示するのは、YouTube の動画再生ページ（/watch）だけです。
- 拡張機能が自動で外部に送信するのはクラッシュレポートだけです。それ以外のデータを、ウェブサーバー、ウェブサイト、API に送信することはありません。
- クラッシュレポートは、拡張機能でエラーが起きたときに [Sentry](https://sentry.io) に送信され、最大で90日後に削除されます。クラッシュレポートは不具合の修正にだけ使います。
- クラッシュレポートの送信は、拡張機能のオプション画面（拡張機能のアイコンから開く画面）の「クラッシュレポートとプライバシー」で、まとめて、または項目ごとにオフにできます。

## クラッシュレポートに含まれる可能性のあるデータ
- クラッシュ時に見ていた動画の URL と ID
- 匿名の技術データ
    - ブラウザのバージョン
    - OS のバージョン
    - ディスプレイの性能
    - 動画プレーヤーの状態（動画の ID やタイトルは含みません）
    - YouTube のレイアウトの状態（YouTube アカウントのデータは含みません）
- アンビエントライトの状態とエラー情報

クラッシュレポートを受け取るときに、送信元の IP アドレスは保存しません。

## フィードバックフォーム
設定メニューやオプション画面のリンク、または拡張機能を削除したときに、Google フォームのフィードバックフォームが開きます。フォームには、拡張機能のバージョン、OS、ブラウザとそのバージョンが入力済みの状態で表示されますが、これらの値が Google フォームに保存されるのは、利用者がフォームを送信したときだけです。送信しなければ、どこにも保存されません。フォームではメールアドレスを集めていません。

## お問い合わせ
プライバシーについてのお問い合わせは、[Issues](https://github.com/C0uki/youtube-ambilight/issues) で受け付けています。

---

# Privacy policy (More Color for YouTube)

- This extension only runs on tabs that start with the url https://www.youtube.com. It only shows the ambient light on YouTube's /watch page.
- The only data the extension sends automatically are crash reports. No other data is sent to any webserver, website or api.
- When an error occurs in the extension, a crash report is sent to [Sentry](https://sentry.io) and is deleted after at most 90 days. Crash reports are only used to fix bugs.
- Crash reports can be turned off, completely or per group of data, under "Crash reports & Privacy" in the options page of the extension (opened from the extension icon).

## Crash report data
A crash report could contain:
- The url and video ID being watched at the time of the crash
- Anonymous technical data
    - Browser version
    - Operating system version
    - Display capabilities
    - Videoplayer state (Does not contain the video id or title)
    - YouTube layout state (Does not contain your YouTube account data)
- Ambient light state and error information

The IP address of the sender is not stored when a crash report is received.

## Feedback form
A feedback form on Google Forms opens from the links in the settings menu and the options page, and when the extension is uninstalled. The version of the extension, the operating system, the browser and its version are filled in on the form. They are only stored in Google Forms when you submit the form yourself. Nothing is stored if you do not submit it. The form does not collect email addresses.

## Contact
For questions about privacy, please open an issue at [C0uki/youtube-ambilight](https://github.com/C0uki/youtube-ambilight/issues).
