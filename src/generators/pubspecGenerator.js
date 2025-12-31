class PubspecGenerator {
  generate(downloadedFonts, downloadedImages) {
    let fontAssets = "";
    let imageAssets = "";

    // Font'ları pubspec'e ekle
    if (Object.keys(downloadedFonts).length > 0) {
      fontAssets = "    fonts:\n";
      for (const [url, fontData] of Object.entries(downloadedFonts)) {
        const fontName = this.extractFontName(fontData.fileName);
        fontAssets += `      - family: ${fontName}\n`;
        fontAssets += `        fonts:\n`;
        fontAssets += `          - asset: assets/fonts/${fontData.fileName}\n`;
      }
    }

    // Image'leri pubspec'e ekle
    if (Object.keys(downloadedImages).length > 0) {
      imageAssets = "  assets:\n";
      for (const [url, imageData] of Object.entries(downloadedImages)) {
        imageAssets += `    - assets/images/${imageData.fileName}\n`;
      }
    }

    const pubspec = `name: html_to_flutter_app
description: HTML tasarımından generate edilen Flutter uygulaması.
publish_to: 'none'

version: 1.0.0+1

environment:
  sdk: '>=3.0.0 <4.0.0'

dependencies:
  flutter:
    sdk: flutter
  cupertino_icons: ^1.0.2

dev_dependencies:
  flutter_test:
    sdk: flutter
  flutter_lints: ^2.0.0

flutter:
  uses-material-design: true

${imageAssets}
${fontAssets}
`;

    return pubspec;
  }

  extractFontName(fileName) {
    // Dosya adından font adını çıkar
    return fileName
      .replace(/\.[^/.]+$/, "") // Uzantıyı kaldır
      .replace(/[-_]/g, " ") // Tire ve alt çizgiyi boşlukla değiştir
      .replace(/\b\w/g, (char) => char.toUpperCase()); // Her kelimenin ilk harfini büyüt
  }
}

module.exports = PubspecGenerator;
