#!/usr/bin/env node

const HtmlToFlutterConverter = require("./src/converter");
const path = require("path");

// Komut satırı argümanlarını al
const args = process.argv.slice(2);

let inputDir = path.join(__dirname, "input");
let outputDir = path.join(__dirname, "output");

// Argümanları parse et
if (args.length > 0) {
  inputDir = args[0];
}
if (args.length > 1) {
  outputDir = args[1];
}

console.log("📁 Input dizini:", inputDir);
console.log("📁 Output dizini:", outputDir);
console.log("");

const converter = new HtmlToFlutterConverter(inputDir, outputDir);
converter.convert();
