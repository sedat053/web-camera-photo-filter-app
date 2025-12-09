// proje.js
// ------------------------------
// Bu dosya, ikinci sayfada (proje3.html) çalışır.
// Kamerayı açar, fotoğraf çeker ve filtre uygular.
// ------------------------------

const video = document.getElementById("video");
const shootBtn = document.getElementById("shootphoto");
const applyBtn = document.getElementById("applyeffect");
const preview = document.getElementById("preview");
const canvas = document.getElementById("canvas");
const processed = document.getElementById("processed");

let lastShotBlob = null; // çekilen son fotoğrafın blob verisi

// 1️⃣ Sayfa yüklendiğinde kamera otomatik başlasın
window.addEventListener("DOMContentLoaded", async () => {
  try {
    // Kamera izni iste
    const stream = await navigator.mediaDevices.getUserMedia({ video: true });
    // Kamerayı video elementine bağla
    video.srcObject = stream;
    // Çekim butonu aktif hale gelsin
    shootBtn.disabled = false;
    console.log("Kamera başarıyla başlatıldı!");
  } catch (err) {
    alert("Kamera erişimi reddedildi veya cihazda kamera bulunamadı.");
    console.error(err);
  }
});

// 2️⃣ Fotoğraf Çekme
shootBtn.addEventListener("click", () => {
  // video akışından bir kareyi canvas’a çiz
  canvas.width = video.videoWidth;
  canvas.height = video.videoHeight;

  const ctx = canvas.getContext("2d");
  ctx.drawImage(video, 0, 0);

  // Görseli önizleme olarak göster (base64 formatında)
  const dataUrl = canvas.toDataURL("image/jpeg");
  preview.src = dataUrl;

  // Blob’a çevir (backend’e gönderebilmek için)
  canvas.toBlob((blob) => {
    lastShotBlob = blob;
    applyBtn.disabled = false; // artık filtre uygulanabilir
  }, "image/jpeg");

  console.log("Fotoğraf çekildi!");
});

// 3️⃣ Filtre Uygulama
applyBtn.addEventListener("click", async () => {
  if (!lastShotBlob) {
    alert("Önce bir fotoğraf çekmelisin!");
    return;
  }

  // Backend'e gönderilecek form verisi
  const formData = new FormData();
  formData.append("file", lastShotBlob, "photo.jpg");

  try {
    // Python (FastAPI veya Flask) tarafına gönder
    // Backend adresi: http://127.0.0.1:8000/filter (örnek)
    const res = await fetch("http://127.0.0.1:8000/filter", {
      method: "POST",
      body: formData,
    });

    if (!res.ok) {
      throw new Error("Sunucu hatası: " + res.status);
    }

    // Dönen yanıt (işlenmiş resim)
    const blob = await res.blob();
    processed.src = URL.createObjectURL(blob);

    console.log("Filtre uygulanmış görüntü başarıyla alındı.");
  } catch (err) {
    alert("Filtre uygulanırken hata oluştu.");
    console.error(err);
  }
});
