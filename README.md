# HTML to Flutter Converter

HTML tasarımlarını otomatik olarak Flutter koduna çeviren Node.js projesi.

## Özellikler

- 🎨 HTML'den renkleri otomatik çıkarma
- 📝 Tipografi bilgilerini parse etme
- 🔄 Flutter tema dosyalarını otomatik generate etme
- 🎯 Button, TextField, Card, Image, Text widget'larını generate etme
- 📥 Font'ları otomatik indirme
- 🖼️ Image'leri otomatik indirme
- 📦 pubspec.yaml otomatik oluşturma
- 📦 Tailwind CSS desteği
- 🎯 Material Design uyumlu

## Kurulum

```bash
npm install
```

## Kullanım

### Temel Kullanım

```bash
npm start
```

Bu komut `input` klasöründeki HTML dosyalarını tarayıp `output` klasörüne Flutter dosyalarını oluşturur.

### Özel Dizinler Belirtme

```bash
node index.js /path/to/input /path/to/output
```

## Proje Yapısı

```
html_to_flutter/
├── src/
│   ├── parsers/
│   │   ├── htmlParser.js          # HTML parse etme
│   │   ├── colorExtractor.js      # Renk çıkarma
│   │   ├── typographyExtractor.js # Tipografi çıkarma
│   │   └── widgetExtractor.js     # Widget çıkarma
│   ├── generators/
│   │   ├── themeGenerator.js      # Theme dosyaları oluşturma
│   │   ├── typographyGenerator.js # Typography dosyası oluşturma
│   │   ├── widgetGenerator.js     # Widget dosyaları oluşturma
│   │   └── pubspecGenerator.js    # pubspec.yaml oluşturma
│   ├── downloaders/
│   │   ├── fontDownloader.js      # Font indirme
│   │   └── imageDownloader.js     # Image indirme
│   └── converter.js               # Ana converter
├── input/                         # HTML dosyaları buraya koyun
├── output/                        # Flutter dosyaları buraya oluşturulur
│   ├── flutter/
│   │   ├── widgets/               # Generate edilen widget'lar
│   │   ├── app_theme.dart
│   │   ├── light_theme.dart
│   │   └── typography.dart
│   ├── assets/
│   │   ├── fonts/                 # İndirilen font'lar
│   │   └── images/                # İndirilen resimler
│   └── pubspec.yaml               # Flutter proje konfigürasyonu
├── index.js                       # Entry point
├── package.json
└── README.md
```

## Desteklenen Çıktılar

### Theme Dosyaları
1. **app_theme.dart** - Theme helper ve color scheme
2. **light_theme.dart** - Renk tanımları
3. **typography.dart** - Text stilleri

### Widget'lar
- **Button Widget'ları** - Elevated ve Outlined button'lar
- **TextField Widget'ları** - Özelleştirilmiş text input alanları
- **Card Widget** - Container ve card bileşenleri
- **Image Widget** - Resim gösterme bileşeni
- **Text Widget'ları** - Başlık ve paragraf metinleri
- **index.dart** - Tüm widget'ları export eden index dosyası

### Diğer Dosyalar
- **pubspec.yaml** - Flutter proje konfigürasyonu (font ve image'ler dahil)

## İndirilen Kaynaklar

### Font'lar
- Google Fonts CSS link'leri
- Doğrudan font dosyaları (.woff2, .woff, .ttf, .otf)
- `assets/fonts/` klasörüne kaydedilir

### Image'ler
- HTML img tag'larındaki resimler
- CSS background-image'ler
- `assets/images/` klasörüne kaydedilir

## Örnek

### Input (HTML)

```html
<button class="rounded-xl bg-primary">Gönder</button>
<input type="text" placeholder="Adınız" class="rounded-xl">
<div class="bg-white rounded-xl shadow-lg p-4">
  <h2 class="text-2xl font-bold">Başlık</h2>
  <p class="text-gray-600">Açıklama metni</p>
</div>
```

### Output

```
output/
├── flutter/
│   ├── widgets/
│   │   ├── button_1.dart
│   │   ├── textfield_1.dart
│   │   ├── custom_card.dart
│   │   ├── text_1.dart
│   │   └── index.dart
│   ├── app_theme.dart
│   ├── light_theme.dart
│   └── typography.dart
├── assets/
│   ├── fonts/
│   └── images/
└── pubspec.yaml
```

## Desteklenen Formatlar

### Renkler
- HEX: `#136dec`
- RGB: `rgb(19, 109, 236)`
- Tailwind: `bg-blue-500`, `text-primary`

### Tipografi
- Font Family: `font-family: 'Inter'`
- Font Size: `font-size: 24px`
- Font Weight: `font-weight: 700`
- Line Height: `line-height: 1.5`
- Letter Spacing: `letter-spacing: 0.5px`

### Widget'lar
- **Button**: `<button>` tag'ları
- **TextField**: `<input>` tag'ları
- **Card**: `<div>` tag'ları (rounded, shadow, bg-white)
- **Image**: `<img>` tag'ları
- **Text**: `<h1>`, `<h2>`, `<h3>`, `<p>` tag'ları

### Kaynaklar
- Google Fonts
- Doğrudan font dosyaları
- Web resimler (PNG, JPG, GIF, WebP, SVG)

## Widget Kullanımı

### Button Widget

```dart
import 'package:flutter/material.dart';
import 'flutter/widgets/index.dart';

class MyPage extends StatelessWidget {
  @override
  Widget build(BuildContext context) {
    return Scaffold(
      body: GönderButton(
        onPressed: () {
          print('Button tıklandı');
        },
      ),
    );
  }
}
```

### TextField Widget

```dart
import 'package:flutter/material.dart';
import 'flutter/widgets/index.dart';

class MyForm extends StatelessWidget {
  @override
  Widget build(BuildContext context) {
    return AdınızField(
      onChanged: (value) {
        print('Değer: $value');
      },
    );
  }
}
```

## Gereksinimler

- Node.js 14+
- npm 6+
- İnternet bağlantısı (font ve image indirmek için)

## Bağımlılıklar

- `cheerio` - HTML parsing
- `fs-extra` - Dosya işlemleri

## Lisan