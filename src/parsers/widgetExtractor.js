class WidgetExtractor {
  extractWidgets(html) {
    const widgets = {
      buttons: [],
      textFields: [],
      cards: [],
      images: [],
      texts: [],
      containers: [],
    };

    // Button'ları çıkar
    widgets.buttons = this.extractButtons(html);

    // Input/TextField'ları çıkar
    widgets.textFields = this.extractTextFields(html);

    // Card/Container'ları çıkar
    widgets.cards = this.extractCards(html);

    // Image'leri çıkar
    widgets.images = this.extractImages(html);

    // Text'leri çıkar
    widgets.texts = this.extractTexts(html);

    return widgets;
  }

  extractButtons(html) {
    const buttons = [];
    const buttonRegex = /<button[^>]*>([\s\S]*?)<\/button>/g;
    let match;

    while ((match = buttonRegex.exec(html)) !== null) {
      const buttonHtml = match[0];
      const buttonText = match[1].replace(/<[^>]*>/g, "").trim();

      buttons.push({
        type: "button",
        text: buttonText,
        html: buttonHtml,
        classes: this.extractClasses(buttonHtml),
        style: this.extractStyle(buttonHtml),
        isOutlined: buttonHtml.includes("outlined"),
        isElevated:
          buttonHtml.includes("elevated") || buttonHtml.includes("shadow"),
        isPrimary:
          buttonHtml.includes("primary") || buttonHtml.includes("bg-primary"),
        hasIcon:
          buttonHtml.includes("material-symbols") ||
          buttonHtml.includes("icon"),
        borderRadius: this.extractBorderRadius(buttonHtml),
        padding: this.extractPadding(buttonHtml),
      });
    }

    return buttons;
  }

  extractTextFields(html) {
    const textFields = [];
    const inputRegex = /<input[^>]*>/g;
    let match;

    while ((match = inputRegex.exec(html)) !== null) {
      const inputHtml = match[0];
      const placeholder = this.extractAttribute(inputHtml, "placeholder");
      const type = this.extractAttribute(inputHtml, "type") || "text";

      textFields.push({
        type: "textfield",
        placeholder: placeholder,
        inputType: type,
        html: inputHtml,
        classes: this.extractClasses(inputHtml),
        style: this.extractStyle(inputHtml),
        hasIcon:
          inputHtml.includes("icon") || inputHtml.includes("material-symbols"),
        borderRadius: this.extractBorderRadius(inputHtml),
        padding: this.extractPadding(inputHtml),
        isDarkMode: inputHtml.includes("dark:"),
      });
    }

    return textFields;
  }

  extractCards(html) {
    const cards = [];
    // div class="...rounded...shadow..." gibi card'ları bul
    const cardRegex =
      /<div[^>]*(?:rounded|shadow|card|bg-white|bg-surface)[^>]*>([\s\S]*?)<\/div>/g;
    let match;
    let count = 0;

    while ((match = cardRegex.exec(html)) !== null && count < 10) {
      const cardHtml = match[0];
      const cardContent = match[1].substring(0, 100); // İlk 100 karakter

      cards.push({
        type: "card",
        html: cardHtml,
        classes: this.extractClasses(cardHtml),
        style: this.extractStyle(cardHtml),
        borderRadius: this.extractBorderRadius(cardHtml),
        padding: this.extractPadding(cardHtml),
        hasShadow: cardHtml.includes("shadow"),
        backgroundColor: this.extractBackgroundColor(cardHtml),
        content: cardContent,
      });

      count++;
    }

    return cards;
  }

  extractImages(html) {
    const images = [];
    const imgRegex = /<img[^>]*>/g;
    let match;

    while ((match = imgRegex.exec(html)) !== null) {
      const imgHtml = match[0];
      const src = this.extractAttribute(imgHtml, "src");
      const alt = this.extractAttribute(imgHtml, "alt");

      images.push({
        type: "image",
        src: src,
        alt: alt,
        html: imgHtml,
        classes: this.extractClasses(imgHtml),
        style: this.extractStyle(imgHtml),
        borderRadius: this.extractBorderRadius(imgHtml),
        width: this.extractDimension(imgHtml, "width"),
        height: this.extractDimension(imgHtml, "height"),
      });
    }

    return images;
  }

  extractTexts(html) {
    const texts = [];
    // h1, h2, h3, p tag'larını çıkar
    const textRegex = /<(h[1-6]|p)[^>]*>([\s\S]*?)<\/\1>/g;
    let match;
    let count = 0;

    while ((match = textRegex.exec(html)) !== null && count < 15) {
      const tag = match[1];
      const textContent = match[2].replace(/<[^>]*>/g, "").trim();

      if (textContent.length > 0) {
        texts.push({
          type: "text",
          tag: tag,
          content: textContent,
          html: match[0],
          classes: this.extractClasses(match[0]),
          style: this.extractStyle(match[0]),
          fontSize: this.extractFontSize(match[0]),
          fontWeight: this.extractFontWeight(match[0]),
          color: this.extractTextColor(match[0]),
          isBold: match[0].includes("font-bold") || tag.startsWith("h"),
          isDarkMode: match[0].includes("dark:"),
        });
      }

      count++;
    }

    return texts;
  }

  extractClasses(html) {
    const classMatch = html.match(/class=["']([^"']*)/);
    return classMatch ? classMatch[1] : "";
  }

  extractStyle(html) {
    const styleMatch = html.match(/style=["']([^"']*)/);
    return styleMatch ? styleMatch[1] : "";
  }

  extractAttribute(html, attr) {
    const regex = new RegExp(`${attr}=["']([^"']*)`);
    const match = html.match(regex);
    return match ? match[1] : "";
  }

  extractBorderRadius(html) {
    const classes = this.extractClasses(html);
    if (classes.includes("rounded-full")) return "full";
    if (classes.includes("rounded-2xl")) return "2xl";
    if (classes.includes("rounded-xl")) return "xl";
    if (classes.includes("rounded-lg")) return "lg";
    if (classes.includes("rounded")) return "default";
    return null;
  }

  extractPadding(html) {
    const classes = this.extractClasses(html);
    const paddingMatch = classes.match(/p-(\d+)/);
    return paddingMatch ? paddingMatch[1] : null;
  }

  extractBackgroundColor(html) {
    const classes = this.extractClasses(html);
    if (classes.includes("bg-primary")) return "primary";
    if (classes.includes("bg-white")) return "white";
    if (classes.includes("bg-gray")) return "gray";
    if (classes.includes("dark:bg-")) {
      const match = classes.match(/dark:bg-(\S+)/);
      return match ? `dark_${match[1]}` : null;
    }
    return null;
  }

  extractFontSize(html) {
    const classes = this.extractClasses(html);
    const sizeMatch = classes.match(/text-(\w+)/);
    if (sizeMatch) {
      const sizes = {
        xs: "12px",
        sm: "14px",
        base: "16px",
        lg: "18px",
        xl: "20px",
        "2xl": "24px",
        "3xl": "30px",
        "4xl": "36px",
      };
      return sizes[sizeMatch[1]] || sizeMatch[1];
    }
    return null;
  }

  extractFontWeight(html) {
    const classes = this.extractClasses(html);
    if (classes.includes("font-bold")) return "bold";
    if (classes.includes("font-semibold")) return "semibold";
    if (classes.includes("font-medium")) return "medium";
    if (classes.includes("font-light")) return "light";
    return null;
  }

  extractTextColor(html) {
    const classes = this.extractClasses(html);
    if (classes.includes("text-primary")) return "primary";
    if (classes.includes("text-white")) return "white";
    if (classes.includes("text-gray-900")) return "gray900";
    if (classes.includes("text-gray-600")) return "gray600";
    if (classes.includes("text-gray-500")) return "gray500";
    return null;
  }

  extractDimension(html, attr) {
    const classes = this.extractClasses(html);
    const regex = new RegExp(`(?:w|h)-\\d+|${attr}=["']([^"']*)`);
    const match = html.match(regex);
    return match ? match[1] : null;
  }
}

module.exports = WidgetExtractor;
