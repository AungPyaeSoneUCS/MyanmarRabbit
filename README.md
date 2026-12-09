# Rabbit

**Another Zawgyi <=> Unicode Converter**

## About

Rabbit converts Myanmar text between Zawgyi and Unicode.

- Zawgyi to Unicode was written in [2011](https://github.com/saturngod/ZG2Uni_JS/commits/master).
- Unicode to Zawgyi was added later.
- This repository is maintained by [AungPyaeSoneUCS](https://github.com/AungPyaeSoneUCS).

> Conversion is rule-based. It may not be 100% correct for every case.

## Demo

- [Web Demo (this repo)](https://aungpyaesoneucs.github.io/MyanmarRabbit/)

## Project Structure

- `index.html`, `style.css`, `rabbit.js` - static web converter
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
Rabbit.uni2zg("မင်္ဂလာပါ");
Rabbit.zg2uni("မဂၤလာပါ");
```

## Supported / Generated Languages

The source generator includes templates/outputs for languages such as JavaScript, TypeScript, PHP, Python, Ruby, Java, Kotlin, Swift, Go, C#, C++, Objective-C, Dart, and Elixir (see `source/output/` and `other-lang/`).

## License

WTFPL (as noted by the original project).
