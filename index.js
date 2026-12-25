const MOBILECONFIG_XML = `<?xml version="1.0" encoding="UTF-8"?>
<!DOCTYPE plist PUBLIC "-//Apple//DTD PLIST 1.0//EN" "http://www.apple.com/DTDs/PropertyList-1.0.dtd">
<plist version="1.0">
  <dict>
    <key>PayloadType</key>
    <string>Configuration</string>
    <key>PayloadVersion</key>
    <integer>1</integer>
    <key>PayloadIdentifier</key>
    <string>goseicatv.mobileconfig</string>
    <key>PayloadUUID</key>
    <string>f9dbd18b-90ff-58c1-8605-5abae9c50691</string>
    <key>PayloadDisplayName</key>
    <string>ケーブルスマホ</string>
    <key>PayloadDescription</key>
    <string> ケーブルスマホのAPN設定プロファイル</string>
    <key>PayloadContent</key>
    <array>
      <dict>
        <key>PayloadType</key>
        <string>com.apple.cellular</string>
        <key>PayloadVersion</key>
        <integer>1</integer>
        <key>PayloadIdentifier</key>
        <string>goseicatv.mobileconfig.cellular</string>
        <key>PayloadUUID</key>
        <string>d72cb7ef-2a0e-55cf-a8e6-8fd5a09bd415</string>
        <key>PayloadDisplayName</key>
        <string>ケーブルスマホ</string>
        <key>PayloadDescription</key>
        <string> ケーブルスマホのAPN設定プロファイル</string>
        <key>AttachAPN</key>
        <dict>
          <key>Name</key>
          <string>vmobile.jp</string>
          <key>AuthenticationType</key>
          <string>CHAP</string>
        </dict>
        <key>APNs</key>
        <array>
          <dict>
            <key>Name</key>
            <string>vmobile.jp</string>
            <key>AuthenticationType</key>
            <string>CHAP</string>
          </dict>
        </array>
      </dict>
    </array>
  </dict>
</plist>`;

const HTML_PAGE = `<!DOCTYPE html>
<html lang="ja">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>ケーブルスマホ APN設定プロファイル</title>
  <script src="https://cdnjs.cloudflare.com/ajax/libs/qrcodejs/1.0.0/qrcode.min.js"></script>
  <style>
    :root {
      --primary: #0066cc;
      --primary-hover: #0052a3;
      --bg: #f5f7fa;
      --card: #ffffff;
      --text: #1f2937;
      --muted: #6b7280;
    }
    * { box-sizing: border-box; }
    body {
      margin: 0;
      padding: 24px 16px;
      font-family: -apple-system, BlinkMacSystemFont, "Hiragino Sans", "Yu Gothic", sans-serif;
      background: var(--bg);
      color: var(--text);
      line-height: 1.6;
    }
    .container {
      max-width: 520px;
      margin: 0 auto;
      background: var(--card);
      border-radius: 16px;
      padding: 28px 24px;
      box-shadow: 0 4px 20px rgba(0, 0, 0, 0.06);
    }
    h1 {
      font-size: 1.35rem;
      margin: 0 0 8px;
      text-align: center;
    }
    .subtitle {
      font-size: 0.9rem;
      color: var(--muted);
      text-align: center;
      margin: 0 0 24px;
    }
    .alert {
      background: #fff7ed;
      border-left: 4px solid #f97316;
      padding: 12px 14px;
      border-radius: 6px;
      font-size: 0.85rem;
      margin-bottom: 24px;
    }
    .btn {
      display: block;
      width: 100%;
      padding: 16px;
      background: var(--primary);
      color: #fff;
      text-align: center;
      text-decoration: none;
      font-weight: bold;
      font-size: 1rem;
      border-radius: 10px;
      transition: background 0.2s;
    }
    .btn:hover { background: var(--primary-hover); }
    .qr-section {
      margin-top: 28px;
      padding-top: 24px;
      border-top: 1px solid #e5e7eb;
      text-align: center;
    }
    .qr-section h2 {
      font-size: 1rem;
      margin: 0 0 6px;
    }
    .qr-section p {
      font-size: 0.82rem;
      color: var(--muted);
      margin: 0 0 16px;
    }
    #qrcode {
      display: inline-block;
      padding: 12px;
      background: #fff;
      border: 1px solid #e5e7eb;
      border-radius: 10px;
    }
    .url-text {
      margin-top: 10px;
      font-size: 0.78rem;
      color: var(--muted);
      word-break: break-all;
    }
    .steps {
      margin-top: 28px;
      padding-top: 20px;
      border-top: 1px solid #e5e7eb;
    }
    .steps h2 {
      font-size: 1rem;
      margin: 0 0 12px;
    }
    .steps ol {
      padding-left: 20px;
      margin: 0;
      font-size: 0.9rem;
    }
    .steps li { margin-bottom: 8px; }
  </style>
</head>
<body>
  <div class="container">
    <h1>ケーブルスマホ APN設定</h1>
    <p class="subtitle">iPhone用 構成プロファイル配布ページ</p>

    <div class="alert">
      <strong>必ず「Safari」で開いてください。</strong><br>
      ChromeやLINEなどのアプリ内ブラウザではプロファイルをインストールできません。
    </div>

    <a href="/cablesmapho.mobileconfig" class="btn">
      APNプロファイルをダウンロード
    </a>

    <div class="qr-section">
      <h2>iPhoneで読み取る（QRコード）</h2>
      <p>PCでご覧の場合は、iPhoneのカメラで読み取ってください。</p>
      <div id="qrcode"></div>
      <div class="url-text" id="page-url"></div>
    </div>

    <div class="steps">
      <h2>インストール手順</h2>
      <ol>
        <li>上のダウンロードボタンをタップし、確認画面で<strong>「許可」</strong>をタップします。</li>
        <li>「プロファイルがダウンロードされました」と表示されたら<strong>「閉じる」</strong>をタップします。</li>
        <li>iPhoneの<strong>「設定」</strong>アプリを開き、上部の<strong>「プロファイルがダウンロードされました」</strong>（または「一般」＞「VPNとデバイス管理」）を開きます。</li>
        <li><strong>「ケーブルスマホ」</strong>を選び、右上の<strong>「インストール」</strong>をタップしてパスコードを入力します。</li>
        <li>「署名されていません」と表示されても、そのまま<strong>「インストール」</strong>を完了させてください。</li>
      </ol>
    </div>
  </div>

  <script>
    const currentUrl = window.location.href;
    document.getElementById("page-url").textContent = currentUrl;
    new QRCode(document.getElementById("qrcode"), {
      text: currentUrl,
      width: 180,
      height: 180,
      correctLevel: QRCode.CorrectLevel.M
    });
  </script>
</body>
</html>`;

export default {
  async fetch(request) {
    const url = new URL(request.url);

    if (url.pathname === "/cablesmapho.mobileconfig") {
      return new Response(MOBILECONFIG_XML, {
        status: 200,
        headers: {
          "Content-Type": "application/x-apple-aspen-config; charset=utf-8",
          "Content-Disposition": 'attachment; filename="cablesmapho.mobileconfig"',
          "Cache-Control": "no-cache"
        }
      });
    }

    return new Response(HTML_PAGE, {
      status: 200,
      headers: {
        "Content-Type": "text/html; charset=utf-8",
        "Cache-Control": "public, max-age=300"
      }
    });
  }
};