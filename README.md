# 🌸 Mindora — Sakin ve Nazik Yaşam Rehberin

Mindora, ADHD (DEHB) olan bireylerin günlük yaşamlarını yönetmelerine, görevlerini bunalmadan organize etmelerine, odaklanarak ders çalışmalarına, suçluluk hissetmeden rutin oluşturmalarına ve kişisel ilerlemelerini takip etmelerine yardımcı olmak için tasarlanmış **mobil öncelikli, sakin ve estetik bir web uygulamasıdır**.

---

## 🎨 Tasarım & Renk Paleti

Mindora, dijital bir günlük huzuru ile modern bir üretkenlik aracını bir araya getirir:

- **Ana Arka Plan**: `#F8F6F2` (Sıcak ve rahatlatıcı krem)
- **Pastel Lavanta**: `#EAE5F5` (Birincil vurgu rengi)
- **Pudra Pembe**: `#F4E4E8` (Nazik kart ve duygu aksanları)
- **Adaçayı Yeşili**: `#E5EDE5` (Tamamlanma ve başarı tonları)
- **Pastel Mavi**: `#E5ECF5` (Çalışma ve ders alanı aksanları)
- **Tipografi**: Plus Jakarta Sans & Lora
- **İkonografi**: Lucide Icons
- **Mikro Etkileşimler**: Web Audio API ile üretilen yatıştırıcı sesler ve Canvas Confetti kutlamaları

---

## 🚀 Temel Özellikler

### 1. 🏠 Kişisel Ana Sayfa (Home Dashboard)
- "Bugün kendin için ne yapmak istersin?" nazik selamlama mesajı
- Günlük görev tamamlama çemberi ve çalışma süresi kartı
- Hızlı Enerji & Ruh Hali Kontrolü (Huzurlu, Sakin, Odaklı, Canlı, Yorgun, Kaygılı)
- Günün görevleri önizleme kontrol listesi
- 1-tıkla 25 dakikalık odak başlatma ve hızlı görev ekleme

### 2. ✅ Günlük Görev Yönetimi (Görevler)
- Tam etkileşimli görev kontrol listesi (tıklamayla tamamlanma, pastel animasyonlar)
- Kategoriler: *Günlük Yaşam*, *Dersler*, *Kişisel*, *Alışkanlıklar*, *Diğer*
- Öncelik seviyeleri (*Sakin*, *Dengeli*, *Önemli*)
- Alt görevler (Subtasks) ekleme, silme ve tamamlama
- "Yarına ertele" tek tık taşıma özelliği
- 7 günlük haftalık genel görev dağılımı görünümü
- Katlanabilir "Tamamlananlar" arşivi

### 3. 📚 Çalışma Alanım (Study Space)
- Ders ve konu kartları (Haftalık hedef saatler, açıklamalar)
- Derse özel görev oluşturma
- Haftalık toplam çalışma süresi ve oturum istatistikleri
- Çalışma notları ve geçmiş seans dökümü
- Doğrudan ilgili derse odaklanma başlatıcısı

### 4. ⏱️ Sakin Odak Modu (Focus Mode)
- Büyük, estetik ve nefes alan dairesel geri sayım sayacı
- ADHD dostu serbest süre seçimi: *15 dk*, *25 dk*, *45 dk*, *60 dk* veya özel süre
- Odaklanılacak görevi seçme imkanı
- **Dahili Web Audio API Ortam Sesleri**:
  - *Ilık Yağmur* (Pembe gürültü + lowpass filtre)
  - *Orman Esintisi* (Kahverengi gürültü + bandpass filtre)
  - *Sakin Kafe* (Sıcak kahverengi rezonans)
  - *Pembe Gürültü* ve *Beyaz Gürültü*
  - Ses seviyesi (volume) kontrolü
- Seans bitiminde kişisel kazanım ve duygu kaydı (Reflection Modal)

### 5. 🧩 Birlikte Başlayalım (Task Breakdown Assistant)
- Büyük ve bunaltıcı görevleri mikro adımlara bölen ADHD desteği
- **Sadece 1 Adımı Gösterme Prensibi**: Kullanıcının paniklemesini önlemek için ekranda yalnızca sıradaki minik adım gösterilir
- Hazır şablonlar: *Ders çalışmak*, *Odamı toparlamak*, *Sunum hazırlamak*, *E-postaları temizlemek*
- İstenirse tüm adımları tek tıkla Günlük Görevler listesine aktarma

### 6. 🌱 Alışkanlıklar & Rutinler (Habits)
- Suçluluk hissi vermeyen, zincir kırma baskısından uzak esnek takip
- Son 7 günün etkileşimli matrisi
- Her an sıfırdan cezasız başlayabilme felsefesi

### 7. 🪶 Zihin Boşaltma Kutusu (Brain Dump)
- Akla gelen fikirleri, unutulmaması gerekenleri saniyeler içinde kaydetme
- Kategoriler: *Düşünce*, *Fikir*, *Yapılacak*, *Hatırlatıcı*
- **"Göreve Dönüştür"**: 1 tıkla bir düşünceyi bugünün yapılacaklar listesine aktarma
- Arşivleme ve arama

### 8. 💬 Topluluk & İlham (Social Feed)
- Kıyaslamasız, yarışmasız, destek odaklı sosyal akış
- Rozetli küçük zafer ve odak paylaşımları (`#küçükzafer`, `#özşefkat`, `#odak`)
- Destek olma (beğeni) ve nazik yorum yazma özellikleri

### 9. 📈 Kişisel İlerlemem (Progress Tracking)
- Recharts ile görsel haftalık odaklanma süresi grafiği
- 28 günlük pastel takvim ısı haritası (Heatmap)
- Kazanılan rozetler ve dönüm noktaları
- Kişisel farkındalık ve gelişim günlüğü

### 10. 👤 Profil & PWA Desteği
- Profil düzenleme (Görünen isim, kullanıcı adı, biyo, ilgi alanları, günlük odak hedefi)
- Açık/Gizli profil kontrolü
- PWA manifest (`manifest.json`) ve çevrimdışı önbellekleme destekli Service Worker (`sw.js`)
- Mobil ekranlar için 5 sekmeli alt menü (Bottom Bar) ve kaydırılabilir detay çekmecesi
- Masaüstü ekranlar için zarif sol kenar çubuğu (Sidebar)
- Supabase SQL şeması (`src/lib/supabase-schema.sql`) ve hazır entegrasyon istemcisi (`src/lib/supabase.ts`)

---

## 🛠️ Kurulum & Çalıştırma

```bash
# Bağımlılıkları yükle
npm install

# Geliştirme sunucusunu başlat
npm run dev

# Üretim için derle
npm run build
```

Tarayıcınızda `http://localhost:5173/` adresini açarak uygulamayı kullanmaya başlayabilirsiniz.
