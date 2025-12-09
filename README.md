# web-camera-photo-filter-app
Web Tabanlı Kamera Uygulaması – Fotoğraf Çekme & Filtre Uygulama
Bu proje, kullanıcının tarayıcı üzerinden kamerasını açıp fotoğraf çekebildiği ve çekilen fotoğrafa filtre uygulayabildiği etkileşimli bir web uygulamasıdır.

🔥 Özellikler
📸 Canlı kamera akışı (MediaDevices API ile)
🖼️ Tek tıkla fotoğraf çekme
🎨 Fotoğrafa filtre uygulama (FastAPI backend üzerinden işleniyor)
🧩 Responsive ve modern arayüz
🎵 Arka planda müzik oynatma desteği
⚙️ FastAPI (Python) ile görüntü işleme
💾 İşlenmiş görüntünün anında önizlemesi

📂 Proje Yapısı
proje2.html → Ana sayfa, arka plan fotoğrafı, açıklama metni ve müzik oynatıcı
proje3.html → Kamera arayüzü, fotoğraf çekme ve filtre butonları
proje.js → Kamera açma, fotoğraf çekme ve backend’e gönderme işlemleri
proje.py → FastAPI tabanlı görüntü işleme servisi
saintpablo.mp3 → Arka plan müziği
resim1.jpg → Ana sayfa arka planı

🛠️ Kullanılan Teknolojiler
HTML, CSS, JavaScript
MediaDevices API
Canvas API
FastAPI (Python)
Uvicorn
Görüntü işleme / API entegrasyonu

🚀 Çalıştırma
cd ~/Desktop/html
uvicorn proje:app --reload --host 127.0.0.1 --port 8000

🔒 Güvenlik Notu
Uygulama tamamen kullanıcının kendi cihazında çalışır ve dışarıya açık bir bağlantı oluşturmaz.
