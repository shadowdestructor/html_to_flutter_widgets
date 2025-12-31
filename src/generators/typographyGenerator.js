class TypographyGenerator {
  generate(designData) {
    const typography = designData.typography;

    let textStylesContent = this.generateTextStyles(typography);

    return `import 'package:flutter/material.dart';
import 'package:safehugs/core/utils/size_utils.dart';

import 'app_theme.dart';
import 'light_theme.dart';

class TextThemes {
  static TextTheme textTheme(ColorScheme colorScheme) => TextTheme(
    bodyLarge: TextStyle(
      color: appTheme.blueGray700,
      fontSize: 18.fSize,
      fontFamily: 'Prompt',
      fontWeight: FontWeight.w400,
    ),
    bodyMedium: TextStyle(
      color: appTheme.blueGray700,
      fontSize: 14.fSize,
      fontFamily: 'Prompt',
      fontWeight: FontWeight.w400,
    ),
    bodySmall: TextStyle(
      color: appTheme.gray60001,
      fontSize: 12.fSize,
      fontFamily: 'Prompt',
      fontWeight: FontWeight.w400,
    ),
    headlineLarge: TextStyle(
      color: colorScheme.primary,
      fontSize: 32.fSize,
      fontFamily: 'Prompt',
      fontWeight: FontWeight.w500,
    ),
    headlineSmall: TextStyle(
      color: colorScheme.primary,
      fontSize: 24.fSize,
      fontFamily: 'Mukta',
      fontWeight: FontWeight.w700,
    ),
    labelLarge: TextStyle(
      color: appTheme.gray60001,
      fontSize: 12.fSize,
      fontFamily: 'Prompt',
      fontWeight: FontWeight.w500,
    ),
    labelMedium: TextStyle(
      color: appTheme.redA100,
      fontSize: 10.fSize,
      fontFamily: 'Prompt',
      fontWeight: FontWeight.w500,
    ),
    titleLarge: TextStyle(
      color: appTheme.blueGray700,
      fontSize: 20.fSize,
      fontFamily: 'Mukta',
      fontWeight: FontWeight.w500,
    ),
    titleMedium: TextStyle(
      color: appTheme.blueGray700,
      fontSize: 16.fSize,
      fontFamily: 'Prompt',
      fontWeight: FontWeight.w500,
    ),
    titleSmall: TextStyle(
      color: colorScheme.onPrimary,
      fontSize: 14.fSize,
      fontFamily: 'Prompt',
      fontWeight: FontWeight.w600,
    ),
  );
}

ThemeData get theme => ThemeHelper().themeData();
`;
  }

  generateTextStyles(typography) {
    let content = "";

    for (const [name, style] of Object.entries(typography)) {
      const flutterName = this.toFlutterPropertyName(name);
      const fontSize = style.fontSize || "16.fSize";
      const fontFamily = style.fontFamily || "Prompt";
      const fontWeight = this.convertFontWeight(style.fontWeight || 400);

      content += `    ${flutterName}: TextStyle(\n`;
      content += `      fontSize: ${fontSize},\n`;
      content += `      fontFamily: '${fontFamily}',\n`;
      content += `      fontWeight: ${fontWeight},\n`;
      content += `    ),\n`;
    }

    return content;
  }

  convertFontWeight(weight) {
    const weights = {
      100: "FontWeight.w100",
      200: "FontWeight.w200",
      300: "FontWeight.w300",
      400: "FontWeight.w400",
      500: "FontWeight.w500",
      600: "FontWeight.w600",
      700: "FontWeight.w700",
      800: "FontWeight.w800",
      900: "FontWeight.w900",
      thin: "FontWeight.w100",
      extralight: "FontWeight.w200",
      light: "FontWeight.w300",
      normal: "FontWeight.w400",
      medium: "FontWeight.w500",
      semibold: "FontWeight.w600",
      bold: "FontWeight.w700",
      extrabold: "FontWeight.w800",
      black: "FontWeight.w900",
    };

    return weights[weight] || "FontWeight.w400";
  }

  toFlutterPropertyName(name) {
    return name
      .replace(/([A-Z])/g, "_$1")
      .toLowerCase()
      .replace(/^_/, "")
      .replace(/-/g, "_");
  }
}

module.exports = TypographyGenerator;
