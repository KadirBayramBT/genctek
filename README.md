# GençTek Bilişim Ekosistemi Tanıtım Sayfası

**GençTek (Genç Bilişim Ekosistemi)** hakkında temel bilgileri, vizyonu, çalışma gruplarını ve öne çıkan modelleri tanıtan basit, duyarlı (responsive) ve statik bir web sayfasıdır.

## Dosya Yapısı

- `index.html` — Sayfa yapısı ve içerik bölümleri
- `style.css` — GençTek kurumsal renk paleti (`#BD161D`, `#404042`, `#959597`) ve açık/koyu tema stilleri
- `script.js` — Tema değiştirici, mobil menü, çalışma grubu filtresi ve SSS akordeon etkileşimleri
- `assets/` — Orijinal GençTek logosu (açık/koyu tema sürümleri) ve favicon dosyaları

## Yerelde Görüntüleme

`index.html` dosyasını doğrudan tarayıcıda açabilir veya bir yerel sunucu ile çalıştırabilirsiniz:

```bash
python -m http.server 8000
```

## GitHub Pages ile Yayınlama

Bu proje harici bir derleme (build) aracı gerektirmez; doğrudan GitHub Pages üzerinden yayınlanabilir:
1. Depoyu GitHub'a gönderin (`main` dalına).
2. GitHub depo ayarlarından **Settings → Pages** bölümüne girin.
3. **Source** olarak `Deploy from a branch`, dal olarak `main` ve klasör olarak `/ (root)` seçip kaydedin.
