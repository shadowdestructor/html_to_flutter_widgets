const cheerio = require("cheerio");
const ColorExtractor = require("./colorExtractor");
const TypographyExtractor = require("./typographyExtractor");

class HtmlParser {
  constructor() {
    this.colorExtractor = new ColorExtractor();
    this.typographyExtractor = new TypographyExtractor();
  }

  parse(html) {
    const $ = cheerio.load(html);

    return {
      colors: this.extractColors($),
      typography: this.extractTypography($),
      components: this.extractComponents($),
    };
  }

  extractColors($) {
    const colors = {};

    // Tailwind config'den renkleri çıkar
    const tailwindConfig = $("script#tailwind-config").html();
    if (tailwindConfig) {
      const colorMatches = tailwindConfig.match(
        /"([^"]+)":\s*"(#[0-9a-fA-F]{6}|#[0-9a-fA-F]{8})"/g
      );
      if (colorMatches) {
        colorMatches.forEach((match) => {
          const [, name, hex] = match.match(
            /"([^"]+)":\s*"(#[0-9a-fA-F]{6}|#[0-9a-fA-F]{8})"/
          );
          colors[name] = hex;
        });
      }
    }

    // Inline style'lardan renkleri çıkar
    $('[style*="color"]').each((i, el) => {
      const style = $(el).attr("style");
      const extracted = this.colorExtractor.extractFromStyle(style);
      Object.assign(colors, extracted);
    });

    // Tailwind class'larından renkleri çıkar
    $('[class*="bg-"], [class*="text-"]').each((i, el) => {
      const classes = $(el).attr("class");
      const extracted = this.colorExtractor.extractFromClasses(classes);
      Object.assign(colors, extracted);
    });

    return colors;
  }

  extractTypography($) {
    const typography = {};

    // Font family'leri çıkar
    $('[style*="font"]').each((i, el) => {
      const style = $(el).attr("style");
      const extracted = this.typographyExtractor.extractFromStyle(style);
      Object.assign(typography, extracted);
    });

    // Tailwind typography class'larından çıkar
    $('[class*="text-"], [class*="font-"]').each((i, el) => {
      const classes = $(el).attr("class");
      const extracted = this.typographyExtractor.extractFromClasses(classes);
      Object.assign(typography, extracted);
    });

    return typography;
  }

  extractComponents($) {
    const components = [];

    // Button'ları çıkar
    $("button").each((i, el) => {
      const $el = $(el);
      components.push({
        type: "button",
        text: $el.text().trim(),
        classes: $el.attr("class"),
        style: $el.attr("style"),
      });
    });

    // Link'leri çıkar
    $("a").each((i, el) => {
      const $el = $(el);
      components.push({
        type: "link",
        text: $el.text().trim(),
        href: $el.attr("href"),
        classes: $el.attr("class"),
        style: $el.attr("style"),
      });
    });

    // Input'ları çıkar
    $("input").each((i, el) => {
      const $el = $(el);
      components.push({
        type: "input",
        placeholder: $el.attr("placeholder"),
        classes: $el.attr("class"),
        style: $el.attr("style"),
      });
    });

    return components;
  }
}

module.exports = HtmlParser;
