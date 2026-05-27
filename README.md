# SAMP Color Converter

Tiny JavaScript utility for converting HEX colors to SAMP text color format.

## About

In SAMP/CRMP, colored text is often written using this format:

```pawn
SendClientMessage(playerid, -1, "{FFCC00}Welcome to the server!");
```

This utility helps convert regular HEX colors like:

#ffcc00

into SAMP color format:

{FFCC00}

## Features
- Convert HEX color to SAMP format
- Supports #RRGGBB and RRGGBB
- Converts lowercase HEX to uppercase
- Validates invalid HEX colors
- Can add color code directly before text
- Works with Node.js

## Installation

Clone the repository:

```sh
git clone https://github.com/imexfil/samp-color-converter.git
```

Go to the project folder:

```sh
cd samp-color-converter
```

## Usage

Import the converter:

```js
const { hexToSampColor, colorizeText } = require("./src/sampColorConverter");
```

Convert HEX color:

```js
console.log(hexToSampColor("#ffcc00"));
```

Result:

```
{FFCC00}
```

You can also use HEX without #:

```js
console.log(hexToSampColor("2563eb"));
```

Result:

```
{2563EB}
```

### Colorize Text

```js
console.log(colorizeText("Welcome to the server!", "#22c55e"));
```

Result:

```
{22C55E}Welcome to the server!
```

## Example

Run example file:

```sh
npm run example
```

Output:

```
{FFCC00}
{2563EB}
{22C55E}Welcome to the server!
```

## API

### hexToSampColor(hex)

Converts HEX color to SAMP color format.

| Parameter | Type   | Example   |
|-----------|--------|-----------|
| hex       | string | #ffcc00   |

Returns

```
"{FFCC00}"
```

### colorizeText(text, hex)

Adds SAMP color code before text.

| Parameter | Type   | Example   |
|-----------|--------|-----------|
| text      | string | Welcome!  |
| hex       | string | #ffcc00   |

Returns

```
"{FFCC00}Welcome!"
```

### Valid Examples

```js
hexToSampColor("#ffcc00");
hexToSampColor("ffcc00");
hexToSampColor("#2563eb");
hexToSampColor("22c55e");
```

### Invalid Examples

```js
hexToSampColor("#fff");
hexToSampColor("red");
hexToSampColor("#gggggg");
hexToSampColor("");
```

## Project Structure

samp-color-converter/
├─ src/
│  └─ sampColorConverter.js
├─ examples/
│  └─ basic.js
├─ .gitignore
├─ LICENSE
├─ package.json
└─ README.md

## Why

This repository was created as a small open-source utility for SAMP/CRMP developers who often work with colored messages, server texts and UI-style formatting.

## Author

Created by imexfil

## License

MIT
