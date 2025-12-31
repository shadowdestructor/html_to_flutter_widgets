class ColorExtractor {
  extractFromStyle(style) {
    const colors = {};
    if (!style) return colors;

    // HEX renkleri çıkar
    const hexMatches = style.match(/#[0-9a-fA-F]{6}|#[0-9a-fA-F]{8}/g);
    if (hexMatches) {
      hexMatches.forEach((hex, index) => {
        const colorName = this.generateColorName(hex, index);
        colors[colorName] = hex;
      });
    }

    // RGB renkleri çıkar
    const rgbMatches = style.match(/rgb\([^)]+\)/g);
    if (rgbMatches) {
      rgbMatches.forEach((rgb, index) => {
        const hex = this.rgbToHex(rgb);
        const colorName = this.generateColorName(hex, index);
        colors[colorName] = hex;
      });
    }

    return colors;
  }

  extractFromClasses(classes) {
    const colors = {};
    if (!classes) return colors;

    // Tailwind color class'larını parse et
    const colorPatterns = [
      /bg-(\w+)-(\d+)/g,
      /text-(\w+)-(\d+)/g,
      /border-(\w+)-(\d+)/g,
    ];

    colorPatterns.forEach((pattern) => {
      let match;
      while ((match = pattern.exec(classes)) !== null) {
        const [, colorName, shade] = match;
        const key = `${colorName}${shade}`;
        // Tailwind default renkleri
        const tailwindColors = this.getTailwindColors();
        if (tailwindColors[colorName] && tailwindColors[colorName][shade]) {
          colors[key] = tailwindColors[colorName][shade];
        }
      }
    });

    return colors;
  }

  rgbToHex(rgb) {
    const matches = rgb.match(/\d+/g);
    if (!matches || matches.length < 3) return "#000000";

    const [r, g, b] = matches.map(Number);
    return (
      "#" +
      [r, g, b]
        .map((x) => {
          const hex = x.toString(16);
          return hex.length === 1 ? "0" + hex : hex;
        })
        .join("")
        .toUpperCase()
    );
  }

  generateColorName(hex, index) {
    // Renk adını hex değerine göre oluştur
    return `color${index}_${hex.substring(1).toUpperCase()}`;
  }

  getTailwindColors() {
    return {
      gray: {
        100: "#f3f4f6",
        200: "#e5e7eb",
        300: "#d1d5db",
        400: "#9ca3af",
        500: "#6b7280",
        600: "#4b5563",
        700: "#374151",
        800: "#1f2937",
        900: "#111827",
      },
      blue: {
        50: "#eff6ff",
        100: "#dbeafe",
        200: "#bfdbfe",
        300: "#93c5fd",
        400: "#60a5fa",
        500: "#3b82f6",
        600: "#2563eb",
        700: "#1d4ed8",
        800: "#1e40af",
        900: "#1e3a8a",
      },
      red: {
        100: "#fee2e2",
        200: "#fecaca",
        300: "#fca5a5",
        400: "#f87171",
        500: "#ef4444",
        600: "#dc2626",
        700: "#b91c1c",
        800: "#991b1b",
        900: "#7f1d1d",
      },
    };
  }
}

module.exports = ColorExtractor;
