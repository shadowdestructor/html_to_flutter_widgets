const https = require("https");
const fs = require("fs-extra");
const path = require("path");

class FontDownloader {
  constructor(outputDir) {
    this.outputDir = path.join(outputDir, "assets", "fonts");
    this.downloadedFonts = {};
  }

  async downloadFonts(fontUrls) {
    await fs.ensureDir(this.outputDir);

    for (const url of fontUrls) {
      try {
        await this.downloadFont(url);
      } catch (error) {
        console.warn(`⚠️  Font indirilemedi: ${url}`);
      }
    }

    return this.downloadedFonts;
  }

  async downloadFont(url) {
    if (this.downloadedFonts[url]) {
      return this.downloadedFonts[url];
    }

    return new Promise((resolve, reject) => {
      const fileName = this.extractFileName(url);
      const filePath = path.join(this.outputDir, fileName);

      const file = fs.createWriteStream(filePath);

      https
        .get(url, (response) => {
          response.pipe(file);

          file.on("finish", () => {
            file.close();
            console.log(`📥 Font indirildi: ${fileName}`);
            this.downloadedFonts[url] = {
              fileName,
              filePath,
              url,
            };
            resolve(this.downloadedFonts[url]);
          });
        })
        .on("error", (err) => {
          fs.unlink(filePath, () => {});
          reject(err);
        });
    });
  }

  extractFileName(url) {
    // URL'den dosya adını çıkar
    const urlObj = new URL(url);
    const pathname = urlObj.pathname;
    const fileName = pathname.split("/").pop();

    // Eğer dosya adı yoksa, hash'ten oluştur
    if (!fileName || fileName.length === 0) {
      return `font_${Date.now()}.woff2`;
    }

    return fileName;
  }

  extractGoogleFonts(html) {
    const fontUrls = [];

    // Google Fonts link'lerini bul
    const googleFontRegex = /https:\/\/fonts\.googleapis\.com\/css2\?[^"'\s]+/g;
    const matches = html.match(googleFontRegex);

    if (matches) {
      fontUrls.push(...matches);
    }

    // Font dosyalarının doğrudan URL'lerini bul
    const fontFileRegex = /https:\/\/[^"'\s]+\.(woff2|woff|ttf|otf)/g;
    const fileMatches = html.match(fontFileRegex);

    if (fileMatches) {
      fontUrls.push(...fileMatches);
    }

    return [...new Set(fontUrls)]; // Duplikatları kaldır
  }
}

module.exports = FontDownloader;
