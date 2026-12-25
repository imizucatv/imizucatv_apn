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

// 全ページ共通のレイアウト
function renderLayout({ title, activePath, content, qrLabel }) {
  const navItem = (href, label) => {
    const isActive = activePath === href ? 'active' : '';
    return `<a href="${href}" class="nav-link ${isActive}">${label}</a>`;
  };

  return `<!DOCTYPE html>
<html lang="ja">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>${title}</title>
  <script src="https://cdnjs.cloudflare.com/ajax/libs/qrcodejs/1.0.0/qrcode.min.js"></script>
  <style>
    :root {
      --primary: #0066cc;
      --primary-hover: #0052a3;
      --bg: #f5f7fa;
      --card: #ffffff;
      --text: #1f2937;
      --muted: #6b7280;
      --border: #e5e7eb;
    }
    * { box-sizing: border-box; }
    body {
      margin: 0;
      padding: 0 16px 48px;
      font-family: -apple-system, BlinkMacSystemFont, "Hiragino Sans", "Yu Gothic", sans-serif;
      background: var(--bg);
      color: var(--text);
      line-height: 1.6;
    }
    .nav {
      max-width: 540px;
      margin: 16px auto 16px;
      display: grid;
      grid-template-columns: repeat(3, 1fr);
      gap: 6px;
      background: #e5e7eb;
      padding: 4px;
      border-radius: 12px;
    }
    .nav-link {
      text-align: center;
      text-decoration: none;
      color: var(--muted);
      font-size: 0.85rem;
      font-weight: bold;
      padding: 10px 6px;
      border-radius: 9px;
      transition: background 0.15s, color 0.15s;
    }
    .nav-link.active {
      background: #fff;
      color: var(--primary);
      box-shadow: 0 1px 4px rgba(0, 0, 0, 0.08);
    }
    .container {
      max-width: 540px;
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
    .menu-list {
      display: grid;
      gap: 14px;
    }
    .menu-card {
      display: block;
      text-decoration: none;
      color: inherit;
      border: 1px solid var(--border);
      border-radius: 12px;
      padding: 18px 20px;
      background: #fff;
      transition: border-color 0.15s, transform 0.15s, box-shadow 0.15s;
    }
    .menu-card:hover {
      border-color: var(--primary);
      transform: translateY(-2px);
      box-shadow: 0 6px 16px rgba(0, 0, 0, 0.06);
    }
    .menu-card-title {
      font-size: 1.05rem;
      font-weight: bold;
      color: var(--primary);
      margin-bottom: 4px;
    }
    .menu-card-desc {
      font-size: 0.85rem;
      color: var(--muted);
      margin: 0;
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
      padding: 15px;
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
    .steps {
      margin-top: 28px;
      padding-top: 20px;
      border-top: 1px solid var(--border);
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
    .service-list {
      display: grid;
      gap: 18px;
    }
    .service-card {
      border: 1px solid var(--border);
      border-radius: 12px;
      overflow: hidden;
      background: #fff;
    }
    .service-banner {
      width: 100%;
      aspect-ratio: 16 / 7;
      display: flex;
      align-items: center;
      justify-content: center;
      overflow: hidden;
      background: #f3f4f6;
    }
    .service-banner img {
      width: 100%;
      height: 100%;
      object-fit: cover;
      display: block;
    }
    .fallback-banner {
      display: none;
      width: 100%;
      height: 100%;
      align-items: center;
      justify-content: center;
      font-size: 1.8rem;
      font-weight: 800;
      letter-spacing: 0.06em;
      color: #fff;
    }
    .fallback-hulu { background: linear-gradient(135deg, #1ce783, #0b8a4d); }
    .fallback-fod  { background: linear-gradient(135deg, #e60012, #9e000d); }
    .service-banner.no-img img { display: none; }
    .service-banner.no-img .fallback-banner { display: flex; }
    .service-body { padding: 16px; }
    .service-name {
      font-size: 1.05rem;
      font-weight: bold;
      margin: 0 0 6px;
    }
    .service-desc {
      font-size: 0.85rem;
      color: var(--muted);
      margin: 0 0 14px;
    }
    .btn-hulu { background: #10a357; }
    .btn-hulu:hover { background: #0c8546; }
    .btn-fod { background: #d60012; }
    .btn-fod:hover { background: #b0000f; }
    .qr-section {
      margin-top: 28px;
      padding-top: 24px;
      border-top: 1px solid var(--border);
      text-align: center;
    }
    .qr-section h2 {
      font-size: 0.95rem;
      margin: 0 0 6px;
    }
    .qr-section p {
      font-size: 0.82rem;
      color: var(--muted);
      margin: 0 0 14px;
    }
    #qrcode {
      display: inline-block;
      padding: 12px;
      background: #fff;
      border: 1px solid var(--border);
      border-radius: 10px;
    }
    .url-text {
      margin-top: 10px;
      font-size: 0.78rem;
      color: var(--muted);
      word-break: break-all;
    }
  </style>
</head>
<body>
  <nav class="nav">
    ${navItem('/', 'トップ')}
    ${navItem('/apn', 'APN設定')}
    ${navItem('/video', '動画サービス')}
  </nav>

  <main class="container">
    ${content}

    <div class="qr-section">
      <h2>${qrLabel}</h2>
      <p>スマホのカメラで読み取ってアクセスできます。</p>
      <div id="qrcode"></div>
      <div class="url-text" id="page-url"></div>
    </div>
  </main>

  <script>
    const currentUrl = window.location.href;
    document.getElementById("page-url").textContent = currentUrl;
    new QRCode(document.getElementById("qrcode"), {
      text: currentUrl,
      width: 170,
      height: 170,
      correctLevel: QRCode.CorrectLevel.M
    });
  </script>
</body>
</html>`;
}

// 1. トップメニューページ（/）
const HOME_CONTENT = `
  <h1>ケーブルスマホ サポート</h1>
  <p class="subtitle">ご利用になりたいメニューをお選びください</p>

  <div class="menu-list">
    <a href="/apn" class="menu-card">
      <div class="menu-card-title">iPhone用 APN設定プロファイル →</div>
      <p class="menu-card-desc">ケーブルスマホのデータ通信を利用するための構成プロファイルをダウンロードします。</p>
    </a>

    <a href="/video" class="menu-card">
      <div class="menu-card-title">動画配信サービスのお申し込み →</div>
      <p class="menu-card-desc">ケーブルIDでご利用いただける Hulu・FOD のお申し込みページをご案内します。</p>
    </a>
  </div>
`;

// 2. APN設定ページ（/apn）
const APN_CONTENT = `
  <h1>ケーブルスマホ APN設定</h1>
  <p class="subtitle">iPhone用 構成プロファイル配布ページ</p>

  <div class="alert">
    <strong>必ず「Safari」で開いてください。</strong><br>
    ChromeやLINEなどのアプリ内ブラウザではプロファイルをインストールできません。
  </div>

  <a href="/cablesmapho.mobileconfig" class="btn">
    APNプロファイルをダウンロード
  </a>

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
`;

// 3. 動画配信サービスページ（/video）
const VIDEO_CONTENT = `
  <h1>動画配信サービスのお申し込み</h1>
  <p class="subtitle">ケーブルIDでお得にご利用いただけます</p>

  <div class="service-list">
    <div class="service-card">
      <div class="service-banner">
        <img src="/images/hulu.png" alt="Hulu" onerror="this.parentElement.classList.add('no-img')">
        <div class="fallback-banner fallback-hulu">Hulu</div>
      </div>
      <div class="service-body">
        <div class="service-name">Hulu（フールー）</div>
        <p class="service-desc">人気の映画・ドラマ・アニメ・バラエティが見放題。スマホやテレビで楽しめます。</p>
        <a href="https://soe.cableid.jp/hulu/?cable_auth_type=CC17220100" target="_blank" rel="noopener noreferrer" class="btn btn-hulu">
          Huluを申し込む
        </a>
      </div>
    </div>

    <div class="service-card">
      <div class="service-banner">
        <img src="/images/fod.png" alt="FOD" onerror="this.parentElement.classList.add('no-img')">
        <div class="fallback-banner fallback-fod">FOD</div>
      </div>
      <div class="service-body">
        <div class="service-name">FOD（エフオーディー）</div>
        <p class="service-desc">フジテレビの最新ドラマ・名作・バラエティ・アニメなどが充実の動画配信サービス。</p>
        <a href="https://soe.cableid.jp/fod/entry?cable_auth_type=CC17220100" target="_blank" rel="noopener noreferrer" class="btn btn-fod">
          FODを申し込む
        </a>
      </div>
    </div>
  </div>
`;

function htmlResponse(html) {
  return new Response(html, {
    status: 200,
    headers: {
      "Content-Type": "text/html; charset=utf-8",
      "Cache-Control": "public, max-age=300"
    }
  });
}

export default {
  async fetch(request) {
    const url = new URL(request.url);
    // 末尾のスラッシュを統一（例: /apn/ → /apn）
    const path = url.pathname.replace(/\/+$/, "") || "/";

    if (path === "/cablesmapho.mobileconfig") {
      return new Response(MOBILECONFIG_XML, {
        status: 200,
        headers: {
          "Content-Type": "application/x-apple-aspen-config; charset=utf-8",
          "Content-Disposition": 'attachment; filename="cablesmapho.mobileconfig"',
          "Cache-Control": "no-cache"
        }
      });
    }

    if (path === "/") {
      return htmlResponse(renderLayout({
        title: "ケーブルスマホ サポート",
        activePath: "/",
        content: HOME_CONTENT,
        qrLabel: "このメニューページのQRコード"
      }));
    }

    if (path === "/apn") {
      return htmlResponse(renderLayout({
        title: "ケーブルスマホ APN設定",
        activePath: "/apn",
        content: APN_CONTENT,
        qrLabel: "APN設定ページのQRコード"
      }));
    }

    if (path === "/video") {
      return htmlResponse(renderLayout({
        title: "動画配信サービスのお申し込み",
        activePath: "/video",
        content: VIDEO_CONTENT,
        qrLabel: "動画サービス申込ページのQRコード"
      }));
    }

    // 想定外のパスはトップページへリダイレクト
    return Response.redirect(new URL("/", request.url), 302);
  }
};