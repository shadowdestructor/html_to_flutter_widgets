const https = require("https");
const http = require("http");
const fs = require("fs-extra");
const path = require("path");

class ImageDownloader {
  constructor(outputDir) {
    this.outputDir = path.join(outputDir, "assets", "images");
    this.downloadedImages = {};
  }

  async downloadImages(imageUrls) {
    await fs.ensureDir(this.outputDir);

    for (const url of imageUrls) {
      try {
        await this.downloadImage(url);
      } catch (error) {
        console.warn(`⚠️  Resim indirilemedi: ${url}`);
      }
    }

    return this.downloadedImages;
  }

  async downloadImage(url) {
    if (this.downloadedImages[url]) {
      return this.downloadedImages[url];
    }

    return new Promise((resolve, reject) => {
      const fileName = this.extractFileName(url);
      const filePath = path.join(this.outputDir, fileName);

      const file = fs.createWriteStream(filePath);
      const protocol = url.startsWith("https") ? https : http;

      protocol
        .get(url, (response) => {
          // Redirect'i takip et
          if (response.statusCode === 301 || response.statusCode === 302) {
            fs.unlink(filePath, () => {});
            return this.downloadImage(response.headers.location)
              .then(resolve)
              .catch(reject);
          }

          response.pipe(file);

          file.on("finish", () => {
            file.close();
            console.log(`📥 Resim indirildi: ${fileName}`);
            this.downloadedImages[url] = {
              fileName,
              filePath,
              url,
            };
            resolve(this.downloadedImages[url]);
          });
        })
        .on("error", (err) => {
          fs.unlink(filePath, () => {});
          reject(err);
        });
    });
  }

  extractFileName(url) {
    try {
      const urlObj = new URL(url);
      let pathname = urlObj.pathname;

      // Query parametrelerini kaldır
      pathname = pathname.split("?")[0];

      let fileName = pathname.split("/").pop();

      // Eğer dosya adı yoksa veya uzantısı yoksa
      if (!fileName || !fileName.includes(".")) {
        const ext = this.guessExtension(url);
        fileName = `image_${Date.now()}${ext}`;
      }

      return fileName;
    } catch (error) {
      return `image_${Date.now()}.png`;
    }
  }

  guessExtension(url) {
    if (url.includes(".png")) return ".png";
    if (url.includes(".jpg") || url.includes(".jpeg")) return ".jpg";
    if (url.includes(".gif")) return ".gif";
    if (url.includes(".webp")) return ".webp";
    if (url.includes(".svg")) return ".svg";
    return ".png";
  }

  extractImages(html) {
    const imageUrls = [];

    // img src'lerini bul
    const imgRegex = /<img[^>]+src=["']([^"']+)["']/g;
    let match;
    while ((match = imgRegex.exec(html)) !== null) {
      const url = match[1];
      if (this.isValidImageUrl(url)) {
        imageUrls.push(url);
      }
    }

    // background-image'leri bul
    const bgRegex = /background-image:\s*url\(["']?([^"')]+)["']?\)/g;
    while ((match = bgRegex.exec(html)) !== null) {
      const url = match[1];
      if (this.isValidImageUrl(url)) {
        imageUrls.push(url);
      }
    }

    // SVG inline'ları bul
    const svgRegex = /<svg[^>]*>[\s\S]*?<\/svg>/g;
    const svgMatches = html.match(svgRegex);
    if (svgMatches) {
      svgMatches.forEach((svg, index) => {
        imageUrls.push(`inline_svg_${index}`);
      });
    }

    return [...new Set(imageUrls)]; // Duplikatları kaldır
  }

  isValidImageUrl(url) {
    // Relative URL'leri atla
    if (
      !url.startsWith("http://") &&
      !url.startsWith("https://") &&
      !url.startsWith("data:")
    ) {
      return false;
    }

    // Data URL'leri atla
    if (url.startsWith("data:")) {
      return false;
    }

    return true;
  }
}

module.exports = ImageDownloader;
