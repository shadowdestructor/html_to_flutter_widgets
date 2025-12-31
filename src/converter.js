const fs = require("fs-extra");
const path = require("path");
const HtmlParser = require("./parsers/htmlParser");
const WidgetExtractor = require("./parsers/widgetExtractor");
const ThemeGenerator = require("./generators/themeGenerator");
const TypographyGenerator = require("./generators/typographyGenerator");
const WidgetGenerator = require("./generators/widgetGenerator");
const PubspecGenerator = require("./generators/pubspecGenerator");
const FontDownloader = require("./downloaders/fontDownloader");
const ImageDownloader = require("./downloaders/imageDownloader");

class HtmlToFlutterConverter {
  constructor(inputDir, outputDir) {
    this.inputDir = inputDir;
    this.outputDir = outputDir;
    this.htmlParser = new HtmlParser();
    this.widgetExtractor = new WidgetExtractor();
    this.themeGenerator = new ThemeGenerator();
    this.typographyGenerator = new TypographyGenerator();
    this.widgetGenerator = new WidgetGenerator();
    this.pubspecGenerator = new PubspecGenerator();
    this.fontDownloader = new FontDownloader(outputDir);
    this.imageDownloader = new ImageDownloader(outputDir);
    this.downloadedFonts = {};
    this.downloadedImages = {};
    this.allWidgets = {
      buttons: [],
      textFields: [],
      cards: [],
      images: [],
      texts: [],
      containers: [],
    };
  }

  async convert() {
    try {
      console.log("🚀 HTML to Flutter dönüştürme başlıyor...\n");

      // HTML dosyalarını bul
      const htmlFiles = await this.findHtmlFiles();
      console.log(`📄 Bulunan HTML dosyaları: ${htmlFiles.length}`);

      // HTML dosyalarını parse et
      const designData = await this.parseHtmlFiles(htmlFiles);
      console.log("✅ HTML dosyaları parse edildi\n");

      // Font'ları ve image'leri indir
      console.log("📥 Kaynaklar indiriliyor...");
      await this.downloadAssets(htmlFiles);
      console.log("✅ Kaynaklar indirildi\n");

      // Flutter dosyalarını generate et
      await this.generateFlutterFiles(designData);
      console.log("✅ Flutter dosyaları generate edildi\n");

      // Widget'ları generate et
      console.log("🎨 Widget'lar generate ediliyor...");
      await this.generateWidgets();
      console.log("✅ Widget'lar generate edildi\n");

      // Pubspec.yaml oluştur
      await this.generatePubspec();
      console.log("✅ pubspec.yaml oluşturuldu\n");

      console.log("🎉 Dönüştürme tamamlandı!");
    } catch (error) {
      console.error("❌ Hata:", error.message);
      process.exit(1);
    }
  }

  async findHtmlFiles() {
    const files = [];
    const walkDir = (dir) => {
      const items = fs.readdirSync(dir);
      items.forEach((item) => {
        const fullPath = path.join(dir, item);
        const stat = fs.statSync(fullPath);
        if (stat.isDirectory()) {
          walkDir(fullPath);
        } else if (item.endsWith(".html")) {
          files.push(fullPath);
        }
      });
    };
    walkDir(this.inputDir);
    return files;
  }

  async parseHtmlFiles(htmlFiles) {
    const designData = {
      colors: {},
      typography: {},
      components: [],
    };

    for (const file of htmlFiles) {
      console.log(`📖 Parsing: ${path.basename(file)}`);
      const html = fs.readFileSync(file, "utf-8");
      const parsed = this.htmlParser.parse(html);

      // Renkleri birleştir
      Object.assign(designData.colors, parsed.colors);

      // Tipografiyi birleştir
      Object.assign(designData.typography, parsed.typography);

      // Componentleri ekle
      designData.components.push(...parsed.components);

      // Widget'ları çıkar
      const widgets = this.widgetExtractor.extractWidgets(html);
      this.allWidgets.buttons.push(...widgets.buttons);
      this.allWidgets.textFields.push(...widgets.textFields);
      this.allWidgets.cards.push(...widgets.cards);
      this.allWidgets.images.push(...widgets.images);
      this.allWidgets.texts.push(...widgets.texts);
    }

    return designData;
  }

  async downloadAssets(htmlFiles) {
    for (const file of htmlFiles) {
      const html = fs.readFileSync(file, "utf-8");

      // Font'ları indir
      const fontUrls = this.fontDownloader.extractGoogleFonts(html);
      if (fontUrls.length > 0) {
        console.log(`📥 ${fontUrls.length} font indiriliyor...`);
        const fonts = await this.fontDownloader.downloadFonts(fontUrls);
        Object.assign(this.downloadedFonts, fonts);
      }

      // Image'leri indir
      const imageUrls = this.imageDownloader.extractImages(html);
      if (imageUrls.length > 0) {
        console.log(`📥 ${imageUrls.length} resim indiriliyor...`);
        const images = await this.imageDownloader.downloadImages(imageUrls);
        Object.assign(this.downloadedImages, images);
      }
    }
  }

  async generateFlutterFiles(designData) {
    // Output dizinini oluştur
    const flutterDir = path.join(this.outputDir, "flutter");
    await fs.ensureDir(flutterDir);

    // app_theme.dart
    const appThemeContent = this.themeGenerator.generateAppTheme(designData);
    await fs.writeFile(
      path.join(flutterDir, "app_theme.dart"),
      appThemeContent
    );
    console.log("📝 app_theme.dart oluşturuldu");

    // light_theme.dart
    const lightThemeContent =
      this.themeGenerator.generateLightTheme(designData);
    await fs.writeFile(
      path.join(flutterDir, "light_theme.dart"),
      lightThemeContent
    );
    console.log("📝 light_theme.dart oluşturuldu");

    // typography.dart
    const typographyContent = this.typographyGenerator.generate(designData);
    await fs.writeFile(
      path.join(flutterDir, "typography.dart"),
      typographyContent
    );
    console.log("📝 typography.dart oluşturuldu");
  }

  async generatePubspec() {
    const pubspecContent = this.pubspecGenerator.generate(
      this.downloadedFonts,
      this.downloadedImages
    );
    await fs.writeFile(
      path.join(this.outputDir, "pubspec.yaml"),
      pubspecContent
    );
  }

  async generateWidgets() {
    const widgetsDir = path.join(this.outputDir, "flutter", "lib", "widgets");
    const appBarDir = path.join(widgetsDir, "app_bar");
    await fs.ensureDir(widgetsDir);
    await fs.ensureDir(appBarDir);

    // Base Button
    await fs.writeFile(
      path.join(widgetsDir, "base_button.dart"),
      this.widgetGenerator.generateBaseButton()
    );
    console.log(`📝 base_button.dart oluşturuldu`);

    // Custom Elevated Button
    await fs.writeFile(
      path.join(widgetsDir, "custom_elevated_button.dart"),
      this.widgetGenerator.generateCustomElevatedButton()
    );
    console.log(`📝 custom_elevated_button.dart oluşturuldu`);

    // Custom Outlined Button
    await fs.writeFile(
      path.join(widgetsDir, "custom_outlined_button.dart"),
      this.widgetGenerator.generateCustomOutlinedButton()
    );
    console.log(`📝 custom_outlined_button.dart oluşturuldu`);

    // Custom Text Form Field
    await fs.writeFile(
      path.join(widgetsDir, "custom_text_form_field.dart"),
      this.widgetGenerator.generateCustomTextFormField()
    );
    console.log(`📝 custom_text_form_field.dart oluşturuldu`);

    // Custom Image View
    await fs.writeFile(
      path.join(widgetsDir, "custom_image_view.dart"),
      this.widgetGenerator.generateCustomImageView()
    );
    console.log(`📝 custom_image_view.dart oluşturuldu`);

    // Custom Icon Button
    await fs.writeFile(
      path.join(widgetsDir, "custom_icon_button.dart"),
      this.widgetGenerator.generateCustomIconButton()
    );
    console.log(`📝 custom_icon_button.dart oluşturuldu`);

    // Custom App Bar
    await fs.writeFile(
      path.join(appBarDir, "custom_app_bar.dart"),
      this.widgetGenerator.generateCustomAppBar()
    );
    console.log(`📝 app_bar/custom_app_bar.dart oluşturuldu`);

    // Custom Drop Down
    await fs.writeFile(
      path.join(widgetsDir, "custom_drop_down.dart"),
      this.widgetGenerator.generateCustomDropDown()
    );
    console.log(`📝 custom_drop_down.dart oluşturuldu`);

    // Custom Switch
    await fs.writeFile(
      path.join(widgetsDir, "custom_switch.dart"),
      this.widgetGenerator.generateCustomSwitch()
    );
    console.log(`📝 custom_switch.dart oluşturuldu`);

    // Custom Radio Button
    await fs.writeFile(
      path.join(widgetsDir, "custom_radio_button.dart"),
      this.widgetGenerator.generateCustomRadioButton()
    );
    console.log(`📝 custom_radio_button.dart oluşturuldu`);

    // Custom Rating Bar
    await fs.writeFile(
      path.join(widgetsDir, "custom_rating_bar.dart"),
      this.widgetGenerator.generateCustomRatingBar()
    );
    console.log(`📝 custom_rating_bar.dart oluşturuldu`);

    // Widget index dosyası oluştur
    await this.generateWidgetIndex(widgetsDir);
  }

  async generateWidgetIndex(widgetsDir) {
    const indexContent = `// Auto-generated widget index
// Bu dosya otomatik olarak generate edilmiştir

export 'base_button.dart';
export 'custom_elevated_button.dart';
export 'custom_outlined_button.dart';
export 'custom_text_form_field.dart';
export 'custom_image_view.dart';
export 'custom_icon_button.dart';
export 'custom_drop_down.dart';
export 'custom_switch.dart';
export 'custom_radio_button.dart';
export 'custom_rating_bar.dart';
export 'app_bar/custom_app_bar.dart';
`;

    await fs.writeFile(path.join(widgetsDir, "index.dart"), indexContent);
    console.log(`📝 index.dart oluşturuldu`);
  }
}

// Çalıştır
const inputDir = path.join(__dirname, "../input");
const outputDir = path.join(__dirname, "../output");

const converter = new HtmlToFlutterConverter(inputDir, outputDir);
converter.convert();

module.exports = HtmlToFlutterConverter;
