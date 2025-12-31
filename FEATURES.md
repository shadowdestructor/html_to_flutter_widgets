# HTML to Flutter Converter - Özellikler

## ✅ Tamamlanan Özellikler

### 1. HTML Parsing

- ✅ HTML dosyalarını tarama ve bulma
- ✅ Cheerio ile DOM parsing
- ✅ Tailwind CSS config'ini parse etme
- ✅ Inline style'ları parse etme

### 2. Renk Çıkarma (Color Extraction)

- ✅ HEX renkleri çıkarma (#136dec)
- ✅ RGB renkleri çıkarma (rgb(19, 109, 236))
- ✅ Tailwind color class'larını parse etme
- ✅ Renkleri kategorize etme (Primary, Gray, Blue, Red, Green, Other)
- ✅ Renkleri Flutter Color sınıfına dönüştürme

### 3. Tipografi Çıkarma (Typography Extraction)

- ✅ Font family'leri çıkarma
- ✅ Font size'ları çıkarma
- ✅ Font weight'leri çıkarma
- ✅ Line height'ları çıkarma
- ✅ Letter spacing'i çıkarma
- ✅ Tailwind text size class'larını parse etme
- ✅ Tailwind font weight class'larını parse etme

### 4. Widget Çıkarma (Widget Extraction)

- ✅ Button'ları çıkarma
- ✅ TextField/Input'ları çıkarma
- ✅ Card/Container'ları çıkarma
- ✅ Image'leri çıkarma
- ✅ Text/Heading'leri çıkarma
- ✅ Widget özelliklerini analiz etme (border-radius, padding, shadow, vb.)

### 5. Flutter Dosya Oluşturma

- ✅ app_theme.dart oluşturma
- ✅ light_theme.dart oluşturma
- ✅ typography.dart oluşturma
- ✅ pubspec.yaml oluşturma

### 6. Widget Dosya Oluşturma

- ✅ Button widget'ları generate etme
- ✅ TextField widget'ları generate etme
- ✅ Card widget'ı generate etme
- ✅ Image widget'ı generate etme
- ✅ Text widget'ları generate etme
- ✅ Widget index dosyası oluşturma

### 7. Font İndirme

- ✅ Google Fonts CSS link'lerini bulma
- ✅ Doğrudan font dosyalarını bulma (.woff2, .woff, .ttf, .otf)
- ✅ Font'ları indirme
- ✅ assets/fonts/ klasörüne kaydetme
- ✅ pubspec.yaml'a font'ları ekleme

### 8. Image İndirme

- ✅ HTML img tag'larındaki resimler
- ✅ CSS background-image'leri
- ✅ Resimler indirme
- ✅ assets/images/ klasörüne kaydetme
- ✅ pubspec.yaml'a image'leri ekleme

### 9. Proje Yapısı

- ✅ Modüler yapı (parsers, generators, downloaders)
- ✅ Hata yönetimi
- ✅ Logging ve progress gösterimi
- ✅ Duplikat çıkarma
- ✅ Birden fazla HTML dosyası desteği

## 🚀 Kullanım Örneği

```bash
# Kurulum
npm install

# Çalıştırma
npm start

# Özel dizinler ile çalıştırma
node index.js /path/to/input /path/to/output
```

## 📁 Çıktı Yapısı

```
output/
├── flutter/
│   ├── widgets/
│   │   ├── button_1.dart
│   │   ├── button_2.dart
│   │   ├── textfield_1.dart
│   │   ├── custom_card.dart
│   │   ├── custom_image_view.dart
│   │   ├── text_1.dart
│   │   ├── text_2.dart
│   │   └── index.dart
│   ├── app_theme.dart
│   ├── light_theme.dart
│   └── typography.dart
├── assets/
│   ├── fonts/
│   │   └── [indirilen font dosyaları]
│   └── images/
│       └── [indirilen resim dosyaları]
└── pubspec.yaml
```

## 🔧 Teknik Detaylar

### Kullanılan Kütüphaneler

- **cheerio** - HTML parsing ve DOM manipulation
- **fs-extra** - Dosya işlemleri
- **https/http** - Dosya indirme

### Desteklenen Formatlar

- **Renkler**: HEX, RGB, Tailwind CSS
- **Tipografi**: Font family, size, weight, line-height, letter-spacing
- **Widget'lar**: Button, TextField, Card, Image, Text
- **Kaynaklar**: Google Fonts, doğrudan font dosyaları, web resimler

### Dosya Yapısı

```
src/
├── parsers/
│   ├── htmlParser.js
│   ├── colorExtractor.js
│   ├── typographyExtractor.js
│   └── widgetExtractor.js
├── generators/
│   ├── themeGenerator.js
│   ├── typographyGenerator.js
│   ├── widgetGenerator.js
│   └── pubspecGenerator.js
├── downloaders/
│   ├── fontDownloader.js
│   └── imageDownloader.js
└── converter.js
```

## 📝 Widget Özellikleri

### Button Widget

- Elevated ve Outlined button desteği
- Loading state desteği
- Özelleştirilebilir padding ve border-radius
- Icon desteği

### TextField Widget

- Placeholder ve label desteği
- Validator desteği
- Keyboard type seçeneği
- Obscure text (şifre) desteği
- Dark mode desteği

### Card Widget

- Özelleştirilebilir padding
- Border radius desteği
- Shadow desteği
- Background color seçeneği

### Image Widget

- Network image desteği
- Error handling
- Border radius desteği
- Width/height desteği
- BoxFit seçeneği

### Text Widget

- Font size ve weight desteği
- Color seçeneği
- Text alignment
- Max lines ve overflow desteği

## 📊 Çıkarılan Widget Sayıları

Örnek HTML dosyasından:

- 3 Button widget'ı
- 1 TextField widget'ı
- 1 Card widget'ı
- 3 Text widget'ı

## 🎯 Gelecek Özellikler (Opsiyonel)

- [ ] SVG'leri Flutter widget'ına dönüştürme
- [ ] Component'leri Flutter widget'ına dönüştürme
- [ ] Dark mode desteği
- [ ] Responsive design desteği
- [ ] Animation'ları Flutter'a dönüştürme
- [ ] API entegrasyonu
- [ ] Form validation desteği
- [ ] Custom widget template'leri

## 📝 Notlar

- Font'lar ve image'ler indirme işlemi internet bağlantısı gerektirir
- Hata durumunda indirme işlemi devam eder (warning gösterilir)
- Duplikat kaynaklar otomatik olarak kaldırılır
- pubspec.yaml otomatik olarak oluşturulur ve font/image'ler eklenir
- Widget'lar otomatik olarak kategorize edilir ve index dosyasında export edilir
