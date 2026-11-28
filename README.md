![OnMon — RTSS'siz Gerçek FPS ve Donanım Monitörü](docs/assets/banner.svg)

# OnMon — RTSS'siz Gerçek FPS, %1 Low & Native Windows Donanım Monitörü

[![Windows 10/11 x64](https://img.shields.io/badge/Windows-10%20%2F%2011%20x64-0078D6?style=flat-square&logo=windows)](https://onmon.ooemir.com/)
[![Native C#](https://img.shields.io/badge/Engine-Native%20C%23%20%2B%20GDI%2B-00C8FF?style=flat-square)](#)
[![Release](https://img.shields.io/badge/Version-v60-22c55e?style=flat-square)](https://github.com/ooemir23/OnMon/releases)
[![Website](https://img.shields.io/badge/Web-onmon.ooemir.com-111622?style=flat-square)](https://onmon.ooemir.com/)

**Oyunların içine DLL enjekte etmeden** Windows ETW (PresentMon yöntemi) ile **gerçek FPS, %1 Low ve kare süresi (frame time)** ölçen; 2. monitör, tek monitör Mini HUD, telefon/tablet QR ekranı ve OBS overlay sunan hafif native donanım izleme uygulaması.

- **Web Sitesi:** [onmon.ooemir.com](https://onmon.ooemir.com/)
- **Doğrudan İndirme:** [`ProSystemMonitor.exe` (v60)](https://github.com/ooemir23/OnMon/raw/main/ProSystemMonitor.exe)
- **Diller:** Türkçe / English (uygulama içinden anında geçiş)

![OnMon — 2. Monitör, Mini HUD, OBS Overlay ve Telefon QR Önizleme](docs/assets/showcase.svg)

---

## Neden OnMon? (Önce FPS ve Hafiflik)

| Özellik | OnMon | MSI Afterburner + RTSS | AIDA64 SensorPanel | HWiNFO + Rainmeter | NZXT CAM / CapFrameX |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **FPS Ölçümü (Enjeksiyon)** | **ETW (Enjeksiyonsuz)** | RTSS DLL Hook | RTSS Gerekir | RTSS Gerekir | ETW / Hook |
| **%1 Low & Kare Süresi + CSV** | **Dahili Otomatik** | Manuel Kurulum | Yok | Eklenti Gerekir | Sadece CapFrameX |
| **Ekran Modları** | **2. Monitör + Mini HUD + Telefon QR + OBS** | Yalnız OSD | Yalnız Panel | Masaüstü Skin | Yalnız Masaüstü |
| **Win 11 Bellek Bütünlüğü (HVCI)** | **Sessiz PawnIO Sürücüsü** | Kısmi | Uyumlu | Uyumlu | Uyumlu |
| **RAM Kullanımı & Ses/Pil** | **~20 MB · Ses Profili + Kablosuz Pil** | Hafif · Yok | Hafif · Yok | Eklenti Gerekir | ~250+ MB (Electron) |
| **Fiyat** | **Free / $4.99 Pro (Tek Seferlik)** | Ücretsiz (Kapalı) | $59.95 / Yıllık | Ücretsiz / Pro | Ücretsiz (Hesaplı) |

---

## Öne Çıkan Özellikler

### 1. RTSS'siz Gerçek FPS, %1 Low ve Kare Süresi
- **Anti-Cheat Uyumlu:** DirectX 9/10/11/12, Vulkan ve OpenGL karelerini Windows çekirdeğindeki ETW üzerinden izler; Vanguard, FACEIT, EAC veya BattlEye oyunlarının belleğine DLL enjekte etmez.
- **Otomatik Oyun Oturumu Kaydı:** 1 dakikadan uzun her oyunu ortalama FPS, %1 Low, Min FPS, CPU/GPU zirve sıcaklığı ve güç tüketimiyle CSV dosyasına kaydeder.
- **Tek Monitör Mini Overlay HUD:** `WS_EX_TRANSPARENT` katmanıyla fare tıklamalarını oyuna geçirir.

### 2. Tüm Donanım Sensörleri ve Gizlilik
- **Windows 11 HVCI Uyumlu:** Eski güvensiz `WinRing0` sürücülerine bağımlı değildir; imzalı **PawnIO** sürücüsünü arka planda sessizce kurarak CPU watt, voltaj ve anakart SuperIO fan devirlerini okur.
- **S.M.A.R.T. Disk Sağlığı & TBW:** NVMe/SATA sürücülerin kalan ömür yüzdesi (`%`), yazılan toplam veri (TBW) ve sıcaklığı.
- **Çoklu Marka Kablosuz Pil:** ASUS ROG (Cetra dahil), Razer, Corsair, Logitech, SteelSeries ve Bluetooth cihazların pil yüzdelerini otomatik algılar.
- **Sıfır Konum Zorunluluğu:** Ağ adaptörü okuması Windows konum bildirimini tetiklemez; şehir bazlı hava durumu ve namaz vakitleri varsayılan olarak kapalıdır ve yalnızca kullanıcı isterse açılır.

### 3. İkinci Ekran, Telefon QR & Yayıncı Araçları
- **Telefon / Tablet 2. Ekran:** Yerel ağ paylaşımı açıldığında çevrimdışı QR kod üretir; eski bir telefon/tableti kablosuz sensör ekranı yapabilirsiniz.
- **OBS Browser Source (`/overlay`):** `http://127.0.0.1:17500/overlay` üzerinden OBS Studio için şeffaf arka planlı canlı FPS & sıcaklık çubuğu.
- **Oyun Otomasyonu:** Oyun algılandığında otomatik Oyun HUD düzenine ve seçili kulaklık ses profiline geçer; çıkışta eski düzene ve hoparlöre döner.

---

## Free vs. Pro ($4.99 Tek Seferlik)

| Paket | Kapsam | Dağıtım |
| :--- | :--- | :--- |
| **OnMon Free ($0)** | Tüm donanım sensörleri, ETW FPS & %1 Low, Mini HUD, 2. monitör Masaüstü modu, 4 temel düzen + 4 tema, kablosuz cihaz pilleri, ses cihazı geçişi, S.M.A.R.T. Disk Sağlığı, kapatma zamanlayıcısı | GitHub |
| **OnMon PRO ($4.99)** | 3 Panelli Düzen Stüdyosu, 14+ düzen & 21+ tema, Topluluk Galerisi, Telefon/Tablet 2. Ekran (LAN + QR), OBS `/overlay`, Oyun Otomatik Ses Profili, Gece Modu, Canlı Tepsi °C ikonu, CSV dışa aktarma & `.onmonbak` yedekleme | Steam & Microsoft Store *(Yakında)* / Lisans Anahtarı |

---

## Kurulum ve Kaynaktan Derleme

### Hızlı Kurulum
1. [`ProSystemMonitor.exe`](https://github.com/ooemir23/OnMon/raw/main/ProSystemMonitor.exe) (veya sürüm arşivini) bir klasöre indirin.
2. Çalıştırın (ETW FPS ve donanım sürücüsü için yönetici izni gerekir).
3. İlk açılıştaki 3 adımlı sihirbazdan dilinizi, düzeninizi ve monitörünüzü seçin.

### Kaynaktan Derleme (64-bit)
Harici IDE gerekmez; Windows ile gelen .NET `csc.exe` derleyicisini kullanan [`Derle.bat`](Derle.bat) dosyasını çalıştırın:
```bat
Derle.bat
```
*(Geliştirici notu: NVML ve 64-bit ETW olayları için derleme mutlaka `/platform:x64` olmalıdır; `Derle.bat` bunu ve `Kaynak\app.ico` ikonunu otomatik uygular.)*

---

## İlgili Aramalar & Alternatif Olduğu Araçlar
`fps counter without rivatuner` · `rtss alternative windows 11` · `msi afterburner alternative no injection` · `aida64 sensorpanel free alternative` · `hwinfo secondary monitor dashboard` · `presentmon fps 1% low overlay` · `obs hardware monitor browser source` · `usb headset battery monitor windows`
