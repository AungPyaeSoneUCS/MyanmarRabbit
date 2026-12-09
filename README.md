# Myanmar Converter

**Myanmar Font Converter**

## About

Myanmar Converter converts Myanmar text between common Myanmar encodings.

Supported encodings in the web UI:
- Unicode
- Zawgyi-One
- WinInnwa
- Wwin_Burmese1 (Yamin)

This repository is maintained by [AungPyaeSoneUCS](https://github.com/AungPyaeSoneUCS).

> Conversion is rule-based. It may not be 100% correct for every case.

## Demo

- [Web Demo (this repo)](https://aungpyaesoneucs.github.io/MyanmarRabbit/)

## Project Structure

- `index.html`, `style.css`, `converter.js` - static web converter
- `tlsMyanmarConverter.js`, `tlsMyanmarConverterData.js` - WinInnwa/Wwin_Burmese1 conversion support
- `source/rule/` - conversion rules (JSON)
- `source/lang/` - language templates
- `source/output/` - generated converter outputs

## Build (language outputs)

All rules are under `source/rule/`.

To build generated outputs:

```bash
cd source
node build.js
```

Build results are generated under `source/output/`.

## Usage (JavaScript)

```js
MyanmarConverter.uni2zg("မင်္ဂလာပါ");
MyanmarConverter.zg2uni("မဂၤလာပါ");
```

## Supported / Generated Languages

The source generator includes templates/outputs for languages such as JavaScript, TypeScript, PHP, Python, Ruby, Java, Kotlin, Swift, Go, C#, C++, Objective-C, Dart, and Elixir (see `source/output/` and `other-lang/`).

## Credits

- Original Zawgyi/Unicode converter logic by Sat Paing (saturngod).
- WinInnwa / Wwin_Burmese1 conversion support uses ThanLwinSoft Myanmar converter scripts (`tlsMyanmarConverter.js`, `tlsMyanmarConverterData.js`) from [thanlwinsoft.github.com](https://github.com/thanlwinsoft/thanlwinsoft.github.com).

## License

WTFPL (as noted by the original project). Third-party converter scripts retain their original license.
