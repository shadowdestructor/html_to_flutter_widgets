class TypographyExtractor {
  extractFromStyle(style) {
    const typography = {};
    if (!style) return typography;

    // Font family'yi çıkar
    const fontFamilyMatch = style.match(/font-family:\s*([^;]+)/);
    if (fontFamilyMatch) {
      typography.fontFamily = fontFamilyMatch[1].trim();
    }

    // Font size'ı çıkar
    const fontSizeMatch = style.match(
      /font-size:\s*(\d+(?:\.\d+)?)(px|rem|em)/
    );
    if (fontSizeMatch) {
      typography.fontSize = `${fontSizeMatch[1]}${fontSizeMatch[2]}`;
    }

    // Font weight'i çıkar
    const fontWeightMatch = style.match(/font-weight:\s*(\d+|bold|normal)/);
    if (fontWeightMatch) {
      typography.fontWeight = fontWeightMatch[1];
    }

    // Line height'ı çıkar
    const lineHeightMatch = style.match(/line-height:\s*(\d+(?:\.\d+)?)/);
    if (lineHeightMatch) {
      typography.lineHeight = lineHeightMatch[1];
    }

    // Letter spacing'i çıkar
    const letterSpacingMatch = style.match(
      /letter-spacing:\s*(\d+(?:\.\d+)?)(px|em)/
    );
    if (letterSpacingMatch) {
      typography.letterSpacing = `${letterSpacingMatch[1]}${letterSpacingMatch[2]}`;
    }

    return typography;
  }

  extractFromClasses(classes) {
    const typography = {};
    if (!classes) return typography;

    // Tailwind text size class'larını parse et
    const textSizeMatch = classes.match(
      /text-(xs|sm|base|lg|xl|2xl|3xl|4xl|5xl|6xl|7xl|8xl|9xl)/
    );
    if (textSizeMatch) {
      const sizes = {
        xs: "12px",
        sm: "14px",
        base: "16px",
        lg: "18px",
        xl: "20px",
        "2xl": "24px",
        "3xl": "30px",
        "4xl": "36px",
        "5xl": "48px",
        "6xl": "60px",
        "7xl": "72px",
        "8xl": "96px",
        "9xl": "128px",
      };
      typography.fontSize = sizes[textSizeMatch[1]];
    }

    // Font weight class'larını parse et
    const fontWeightMatch = classes.match(
      /font-(thin|extralight|light|normal|medium|semibold|bold|extrabold|black)/
    );
    if (fontWeightMatch) {
      const weights = {
        thin: 100,
        extralight: 200,
        light: 300,
        normal: 400,
        medium: 500,
        semibold: 600,
        bold: 700,
        extrabold: 800,
        black: 900,
      };
      typography.fontWeight = weights[fontWeightMatch[1]];
    }

    // Tracking (letter-spacing) class'larını parse et
    const trackingMatch = classes.match(
      /tracking-(tighter|tight|normal|wide|wider|widest)/
    );
    if (trackingMatch) {
      const tracking = {
        tighter: "-0.05em",
        tight: "-0.025em",
        normal: "0em",
        wide: "0.025em",
        wider: "0.05em",
        widest: "0.1em",
      };
      typography.letterSpacing = tracking[trackingMatch[1]];
    }

    // Leading (line-height) class'larını parse et
    const leadingMatch = classes.match(/leading-(\d+)/);
    if (leadingMatch) {
      typography.lineHeight = leadingMatch[1] / 4; // Tailwind uses 4px units
    }

    return typography;
  }
}

module.exports = TypographyExtractor;
