# 💸 Expense Tracker

Modern, şık ve kullanımı kolay bir arayüze sahip, **React** tabanlı harcama takip uygulaması. Harcamalarınızı kategorize edin, toplam tutarı görüntüleyin ve verilerinizi tarayıcınızda saklayın.

## ✨ Özellikler

Bu proje, kişisel finans yönetimini kolaylaştırmak için aşağıdaki özellikleri sunar:

* **Harcama Ekleme & Silme:** Başlık, tutar ve kategori belirleyerek harcamalarınızı listeye ekleyin veya gereksizleri silin.
* **Kategori Bazlı Takip:** Harcamalarınızı *Yemek, Ulaşım, Eğlence, Fatura* gibi kategorilere ayırın.
* **Görsel Analiz:** Kategori bazında harcama dağılımını gösteren oransal barlar ile bütçenizi analiz edin.
* **Toplam Bakiye:** Eklenen tüm harcamaların toplam tutarını anlık olarak görün.
* **Karanlık & Aydınlık Mod (Dark/Light Mode):** Göz yormayan arayüz geçişleri.
* **Veri Kalıcılığı (LocalStorage):** Sayfayı yenileseniz bile verileriniz kaybolmaz, tarayıcı hafızasında saklanır.
* **Glassmorphism Tasarım:** Modern CSS teknikleri ile hazırlanmış şeffaf ve estetik kart tasarımı.

## 🛠️ Kullanılan Teknolojiler

* **[React](https://react.dev/)** - Kullanıcı arayüzü kütüphanesi
* **[Vite](https://vitejs.dev/)** - Hızlı geliştirme ve build aracı
* **CSS3** - Glassmorphism efektleri, animasyonlar ve responsive tasarım
* **LocalStorage API** - Veri saklama

## 🚀 Kurulum ve Çalıştırma

Projeyi yerel bilgisayarınızda çalıştırmak için aşağıdaki adımları izleyin:

1.  **Projeyi klonlayın:**
    ```bash
    git clone [https://github.com/ygtarda/expense-tracker.git](https://github.com/ygtarda/expense-tracker.git)
    cd expense-tracker
    ```

2.  **Gerekli paketleri yükleyin:**
    ```bash
    npm install
    ```

3.  **Uygulamayı çalıştırın:**
    ```bash
    npm run dev
    ```

4.  Tarayıcınızda `http://localhost:5173` (veya terminalde belirtilen port) adresine gidin.

## 📂 Proje Yapısı

```text
expense-tracker/
├── public/
├── src/
│   ├── assets/
│   ├── components/
│   │   └── ExpenseForm.jsx   # Harcama ekleme formu
│   ├── App.jsx               # Ana uygulama mantığı ve listeleme
│   ├── main.jsx              # React DOM render işlemi
│   └── style.css             # Tüm stil ve animasyon dosyaları
├── index.html
├── package.json
└── vite.config.js
```
# 🎨 Ekran Görüntüsü & Kullanım
Uygulama açıldığında sizi modern bir kart tasarımı karşılar.
![](1.png)

* **Mod Değiştirme:** Sağ üstteki buton ile Dark/Light mod arasında geçiş yapabilirsiniz.

* **Harcama Ekleme:** Harcama adı, tutarı ve kategorisini seçip "Ekle" butonuna basın.

* **Analiz:** Harcama ekledikçe alt kısımda hangi kategoriye bütçenizin ne kadarını ayırdığınızı gösteren barlar belirecektir.
---
Geliştirici: [Arda Yiğit](https://github.com/ygtarda)