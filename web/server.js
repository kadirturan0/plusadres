const http = require('http');

const port = process.env.PORT || 8080;

const server = http.createServer((req, res) => {
  res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' });
  res.end(`
    <!DOCTYPE html>
    <html lang="tr">
    <head>
      <meta charset="UTF-8">
      <meta name="viewport" content="width=device-width, initial-scale=1.0">
      <title>Plus Adres Kurulum Rehberi</title>
      <style>
        body {
          font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif;
          background: #f6f6f7;
          color: #202223;
          margin: 0;
          padding: 40px 20px;
          display: flex;
          justify-content: center;
          align-items: center;
          min-height: 100vh;
          box-sizing: border-box;
        }
        .container {
          background: #ffffff;
          padding: 40px;
          border-radius: 12px;
          box-shadow: 0 4px 12px rgba(0,0,0,0.08);
          max-width: 600px;
          width: 100%;
          text-align: center;
        }
        .logo {
          font-size: 40px;
          margin-bottom: 20px;
        }
        h1 {
          font-size: 24px;
          margin-bottom: 16px;
          color: #008060;
        }
        p {
          font-size: 16px;
          line-height: 1.5;
          color: #6d7175;
          margin-bottom: 24px;
        }
        .btn {
          display: inline-block;
          background: #008060;
          color: #ffffff;
          padding: 14px 28px;
          border-radius: 8px;
          font-weight: 600;
          text-decoration: none;
          transition: background 0.2s ease, transform 0.1s ease;
          cursor: pointer;
          border: none;
          box-shadow: 0 2px 4px rgba(0, 128, 96, 0.2);
        }
        .btn:hover {
          background: #006e52;
          transform: translateY(-1px);
        }
        .btn:active {
          transform: translateY(0);
        }
        .steps {
          text-align: left;
          background: #f9fafb;
          border: 1px solid #e1e3e5;
          border-radius: 8px;
          padding: 20px;
          margin-top: 30px;
        }
        .steps h2 {
          font-size: 18px;
          margin-top: 0;
          margin-bottom: 12px;
          color: #202223;
        }
        .steps ol {
          margin: 0;
          padding-left: 20px;
          color: #4a4d50;
          line-height: 1.6;
        }
        .steps li {
          margin-bottom: 8px;
        }
      </style>
    </head>
    <body>
      <div class="container">
        <div class="logo">📍</div>
        <h1>Plus Adres Kurulumu Başarılı!</h1>
        <p>Plus Adres eklentisi mağazanıza kuruldu. İl, İlçe, Mahalle Seçimi, Fatura Bilgileri ve Yasal Onay bloklarını etkinleştirmek ve düzenlemek için aşağıdaki butonu kullanarak Checkout Editor'e gidebilirsiniz.</p>
        
        <a href="https://admin.shopify.com" target="_top" class="btn" id="editor-link">Checkout Editor'e Git</a>

        <div class="steps">
          <h2>Nasıl Aktif Edilir?</h2>
          <ol>
            <li>Yukarıdaki butona tıklayarak ödeme sayfası düzenleyicisine geçiş yapın.</li>
            <li>Sol alt menüden <strong>"Uygulama Bloğu Ekle"</strong> butonuna tıklayın.</li>
            <li>Listelenen 3 adet <strong>Plus Adres</strong> bloğunu sürükleyip ödeme sayfanızda istediğiniz alana yerleştirin.</li>
            <li>Sağ menüden isteğe bağlı ayarları (zorunlu yapma, sözleşme sayfa linkleri vb.) yapılandırıp <strong>Kaydet</strong> butonuna basın.</li>
          </ol>
        </div>
      </div>
      <script>
        // Shopify admin iframe'i içinden mağaza adını alıp yönlendirmeyi düzenleme
        const urlParams = new URLSearchParams(window.location.search);
        const shop = urlParams.get('shop');
        if (shop && shop.includes('.myshopify.com')) {
          const storeName = shop.split('.')[0];
          const checkoutEditorUrl = 'https://admin.shopify.com/store/' + storeName + '/settings/checkout/editor';
          document.getElementById('editor-link').href = checkoutEditorUrl;
        }
      </script>
    </body>
    </html>
  `);
});

server.listen(port, () => {
  console.log(`Instruction server running on port ${port}`);
});
