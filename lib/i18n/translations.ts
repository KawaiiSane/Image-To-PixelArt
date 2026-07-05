export type Locale = "en" | "ja";

export const LOCALE_STORAGE_KEY = "shiroban-locale";

export type TranslationKeys = {
  meta: { title: string; description: string };
  nav: { about: string; privacy: string };
  hero: { tagline: string; subtitle: string };
  upload: {
    verticalLabel: string;
    chooseImage: string;
    hint: string;
    formats: string;
    examples: string;
  };
  examples: { sunrise: string; cobblestone: string; mtFuji: string };
  controls: {
    verticalLabel: string;
    pixelSize: string;
    palette: string;
    applyPalette: string;
    importLospec: string;
    lospecPlaceholder: string;
    import: string;
    importing: string;
    clearPalettes: string;
    customize: string;
    brightness: string;
    contrast: string;
    saturation: string;
    grayscale: string;
    dither: string;
    ditherNone: string;
    ditherFloyd: string;
  };
  palettes: { none: string };
  preview: {
    verticalLabel: string;
    original: string;
    result: string;
    small: string;
    large: string;
    smallJp: string;
    largeJp: string;
    download: string;
    format: string;
    sizeMode: string;
    sizeGrid: string;
    sizeOriginal: string;
    sizeCustom: string;
    customScale: string;
    jpegQuality: string;
    background: string;
    transparentBg: string;
    outputDimensions: string;
  };
  demos: {
    sectionTitle: string;
    artDemo: string;
    pixelSize: string;
    palette: string;
    art: { title: string; description: string };
    texture: { title: string; description: string };
    setting: { title: string; description: string };
  };
  faq: {
    sectionTitle: string;
    items: Array<{ question: string; answer: string }>;
  };
  footer: { privacy: string; copyright: string };
  privacy: {
    back: string;
    title: string;
    sections: Array<{ title: string; body: string }>;
  };
  errors: {
    importFailed: string;
    invalidLospecUrl: string;
    paletteNotFound: string;
    noColors: string;
  };
};

const en: TranslationKeys = {
  meta: {
    title: "白判 Shiro-ban — Image to Pixel Art",
    description:
      "Easily transform any image into stunning pixel art. No AI — accurate pixel sizes and custom palettes.",
  },
  nav: {
    about: "About",
    privacy: "Privacy",
  },
  hero: {
    tagline: "From tiny dots, beautiful pictures.",
    subtitle: "Easily transform any image into stunning pixel art",
  },
  upload: {
    verticalLabel: "Convert",
    chooseImage: "Choose an image",
    hint: "Click to upload or drag and drop",
    formats: "PNG, JPG, WebP, SVG",
    examples: "Try",
  },
  examples: {
    sunrise: "Sunrise",
    cobblestone: "Cobblestone",
    mtFuji: "Mt. Fuji",
  },
  controls: {
    verticalLabel: "Adjust",
    pixelSize: "Pixel Size",
    palette: "Palette",
    applyPalette: "Apply palette",
    importLospec: "Import from Lospec",
    lospecPlaceholder: "https://lospec.com/palette-list/...",
    import: "Import",
    importing: "…",
    clearPalettes: "Clear saved palettes",
    customize: "Customize",
    brightness: "Brightness",
    contrast: "Contrast",
    saturation: "Saturation",
    grayscale: "Grayscale",
    dither: "Dithering",
    ditherNone: "None",
    ditherFloyd: "Floyd–Steinberg",
  },
  palettes: {
    none: "None",
  },
  preview: {
    verticalLabel: "Output",
    original: "Original",
    result: "Result",
    small: "Small",
    large: "Large",
    smallJp: "小",
    largeJp: "大",
    download: "Download",
    format: "Format",
    sizeMode: "Export size",
    sizeGrid: "Grid (1×)",
    sizeOriginal: "Original",
    sizeCustom: "Custom scale",
    customScale: "Scale multiplier",
    jpegQuality: "JPEG quality",
    background: "Background",
    transparentBg: "Transparent background",
    outputDimensions: "Output",
  },
  demos: {
    sectionTitle: "Demos",
    artDemo: "Try demo →",
    pixelSize: "Pixel Size",
    palette: "Palette",
    art: {
      title: "Art",
      description: "Turn pictures into beautiful pixel art.",
    },
    texture: {
      title: "Texture",
      description:
        "Turn real world images into textures for games or pixel art.",
    },
    setting: {
      title: "Setting",
      description:
        "Convert real places into settings for games or pixel art.",
    },
  },
  faq: {
    sectionTitle: "About",
    items: [
      {
        question: "What is 白判?",
        answer:
          "白判 (Shiro-ban) is a free tool that converts any image into pixel art. Adjust pixel size and apply custom palettes — all without AI, so pixel dimensions stay accurate. PNG, JPG, WebP, and SVG are supported.",
      },
      {
        question: "How to apply a palette?",
        answer:
          'Choose a palette from the dropdown and ensure "Apply palette" is checked. Import custom palettes from lospec.com by pasting a palette URL and clicking Import. Imported palettes are saved in your browser. Use "Clear saved palettes" to remove them.',
      },
      {
        question: "How to download?",
        answer:
          "Choose export format (PNG, JPEG, or WebP), size (grid, original, or custom scale), and click Download. Adjust brightness, contrast, saturation, and dithering before exporting. All processing happens in your browser.",
      },
      {
        question: "Can I use the output commercially?",
        answer:
          "You may use generated images for any purpose, including commercial use. Shiro-ban claims no ownership. You are responsible for ensuring your source image license permits derivative use.",
      },
    ],
  },
  footer: {
    privacy: "Privacy",
    copyright:
      "Generated images are yours to use. Ensure your source images allow such use.",
  },
  privacy: {
    back: "← Shiro-ban",
    title: "Privacy Policy",
    sections: [
      {
        title: "Your images",
        body: "All image processing happens locally in your browser. We do not upload, store, or transmit your images to any server.",
      },
      {
        title: "Local storage",
        body: 'Custom palettes you import are saved in your browser\'s localStorage so they persist between visits. You can clear them anytime using the "Clear saved palettes" button.',
      },
      {
        title: "Lospec imports",
        body: "When you import a palette from Lospec, our server fetches the palette data from lospec.com on your behalf. No personal data is sent.",
      },
      {
        title: "Analytics",
        body: "This site does not use third-party analytics or tracking cookies by default.",
      },
    ],
  },
  errors: {
    importFailed: "Import failed",
    invalidLospecUrl:
      "Invalid Lospec URL. Use a link from lospec.com/palette-list",
    paletteNotFound: "Failed to import palette",
    noColors: "No colors found in palette",
  },
};

const ja: TranslationKeys = {
  meta: {
    title: "白判 Shiro-ban — 画像をピクセルアートに",
    description:
      "小さな点から、美しい絵を。AIを使わず、正確なピクセル変換とカスタムパレット。",
  },
  nav: {
    about: "説明",
    privacy: "個人情報",
  },
  hero: {
    tagline: "小さな点から、美しい絵を。",
    subtitle: "どんな画像も美しいピクセルアートに変換",
  },
  upload: {
    verticalLabel: "変換",
    chooseImage: "画像を選ぶ",
    hint: "クリックしてアップロード、またはドラッグ＆ドロップ",
    formats: "PNG、JPG、WebP、SVG",
    examples: "例",
  },
  examples: {
    sunrise: "朝日",
    cobblestone: "石畳",
    mtFuji: "富士",
  },
  controls: {
    verticalLabel: "調整",
    pixelSize: "ピクセルサイズ",
    palette: "パレット",
    applyPalette: "パレットを適用",
    importLospec: "Lospecからインポート",
    lospecPlaceholder: "https://lospec.com/palette-list/...",
    import: "インポート",
    importing: "…",
    clearPalettes: "保存したパレットを削除",
    customize: "カスタマイズ",
    brightness: "明るさ",
    contrast: "コントラスト",
    saturation: "彩度",
    grayscale: "グレースケール",
    dither: "ディザリング",
    ditherNone: "なし",
    ditherFloyd: "Floyd–Steinberg",
  },
  palettes: {
    none: "なし",
  },
  preview: {
    verticalLabel: "出力",
    original: "原画",
    result: "仕上げ",
    small: "小",
    large: "大",
    smallJp: "小",
    largeJp: "大",
    download: "ダウンロード",
    format: "形式",
    sizeMode: "出力サイズ",
    sizeGrid: "グリッド (1×)",
    sizeOriginal: "元のサイズ",
    sizeCustom: "カスタム倍率",
    customScale: "倍率",
    jpegQuality: "JPEG品質",
    background: "背景色",
    transparentBg: "透明背景",
    outputDimensions: "出力",
  },
  demos: {
    sectionTitle: "見本",
    artDemo: "デモを試す →",
    pixelSize: "ピクセルサイズ",
    palette: "パレット",
    art: {
      title: "芸術",
      description: "写真を美しいピクセルアートに変換します。",
    },
    texture: {
      title: "質感",
      description:
        "実写画像をゲームやピクセルアート用のテクスチャに変換します。",
    },
    setting: {
      title: "風景",
      description:
        "実在の場所をゲームやピクセルアートの背景に変換します。",
    },
  },
  faq: {
    sectionTitle: "説明",
    items: [
      {
        question: "白判とは？",
        answer:
          "白判（Shiro-ban）は、画像をピクセルアートに変換する無料ツールです。ピクセルサイズの調整やカスタムパレットの適用が可能です。AIは使わないため、ピクセル寸法は正確です。PNG、JPG、WebP、SVGに対応しています。",
      },
      {
        question: "パレットの使い方は？",
        answer:
          "ドロップダウンからパレットを選び、「パレットを適用」にチェックを入れてください。lospec.comのパレットURLを貼り付けてインポートすることもできます。インポートしたパレットはブラウザに保存されます。「保存したパレットを削除」で消去できます。",
      },
      {
        question: "ダウンロード方法は？",
        answer:
          "形式（PNG・JPEG・WebP）とサイズ（グリッド・元サイズ・カスタム倍率）を選び、ダウンロードを押してください。明るさ・コントラスト・彩度・ディザリングも調整できます。処理はすべてブラウザ内で行われます。",
      },
      {
        question: "商用利用はできますか？",
        answer:
          "生成した画像は商用利用を含め、自由にご利用いただけます。白判は生成画像の権利を主張しません。ただし、元画像のライセンスが加工を許可しているかご確認ください。",
      },
    ],
  },
  footer: {
    privacy: "個人情報",
    copyright:
      "生成した画像は自由にご利用いただけます。元画像の利用許諾をご確認ください。",
  },
  privacy: {
    back: "← 白判",
    title: "個人情報保護方針",
    sections: [
      {
        title: "画像について",
        body: "画像の処理はすべてブラウザ内で行われます。画像をサーバーにアップロード、保存、送信することはありません。",
      },
      {
        title: "ローカルストレージ",
        body: "インポートしたカスタムパレットは、ブラウザのlocalStorageに保存され、次回訪問時も利用できます。「保存したパレットを削除」でいつでも消去できます。",
      },
      {
        title: "Lospecインポート",
        body: "Lospecからパレットをインポートする際、サーバーがlospec.comからパレットデータを取得します。個人情報は送信されません。",
      },
      {
        title: "アナリティクス",
        body: "本サイトは、デフォルトでサードパーティのアナリティクスやトラッキングCookieを使用しません。",
      },
    ],
  },
  errors: {
    importFailed: "インポートに失敗しました",
    invalidLospecUrl:
      "LospecのURLが無効です。lospec.com/palette-list のリンクを使用してください",
    paletteNotFound: "パレットのインポートに失敗しました",
    noColors: "パレットに色が見つかりませんでした",
  },
};

export const translations: Record<Locale, TranslationKeys> = { en, ja };

export function translateError(
  locale: Locale,
  message: string
): string {
  const t = translations[locale].errors;
  const map: Record<string, string> = {
    "Import failed": t.importFailed,
    "Invalid Lospec URL. Use a link from lospec.com/palette-list":
      t.invalidLospecUrl,
    "Failed to import palette": t.paletteNotFound,
    "No colors found in palette": t.noColors,
  };
  return map[message] ?? message;
}
