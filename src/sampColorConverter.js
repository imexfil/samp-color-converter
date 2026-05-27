/**
 * Converts HEX color to SAMP text color format.
 *
 * Example:
 * #ffcc00 -> {FFCC00}
 *
 * @param {string} hex
 * @returns {string}
 */
function hexToSampColor(hex) {
  if (typeof hex !== "string") {
    throw new TypeError("Color must be a string.");
  }

  const cleanHex = hex.trim().replace("#", "");

  if (!/^[0-9A-Fa-f]{6}$/.test(cleanHex)) {
    throw new Error("Invalid HEX color. Use format #RRGGBB or RRGGBB.");
  }

  return `{${cleanHex.toUpperCase()}}`;
}

/**
 * Adds SAMP color code before text.
 *
 * Example:
 * colorizeText("Welcome", "#ffcc00") -> {FFCC00}Welcome
 *
 * @param {string} text
 * @param {string} hex
 * @returns {string}
 */
function colorizeText(text, hex) {
  if (typeof text !== "string") {
    throw new TypeError("Text must be a string.");
  }

  return `${hexToSampColor(hex)}${text}`;
}

module.exports = {
  hexToSampColor,
  colorizeText
};