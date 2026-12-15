const fs = require("fs");
const path = require("path");

function hex(value) {
  const m = value.replace("#", "");
  return [0, 2, 4].map((i) => parseInt(m.slice(i, i + 2), 16));
}
function lin(c) {
  const s = c / 255;
  return s <= 0.03928 ? s / 12.92 : Math.pow((s + 0.055) / 1.055, 2.4);
}
function L(rgb) {
  return 0.2126 * lin(rgb[0]) + 0.7152 * lin(rgb[1]) + 0.0722 * lin(rgb[2]);
}
function ratio(a, b) {
  const la = L(hex(a));
  const lb = L(hex(b));
  return (Math.max(la, lb) + 0.05) / (Math.min(la, lb) + 0.05);
}
function over(fg, alpha, bg) {
  const f = hex(fg);
  const b = hex(bg);
  const mix = f.map((c, i) => Math.round(c * alpha + b[i] * (1 - alpha)));
  return "#" + mix.map((c) => c.toString(16).padStart(2, "0")).join("");
}

const pairs = [
  ["ink on paper", "#17181c", "#fcfbf8", "body text"],
  ["muted on paper", "#5a616b", "#fcfbf8", "secondary text"],
  ["muted on paper2", "#5a616b", "#f2efe8", "secondary text on tone"],
  ["maroon on paper", "#800507", "#fcfbf8", "links, active labels"],
  ["maroon on paper2", "#800507", "#f2efe8", "links on tone"],
  ["white on maroon", "#ffffff", "#800507", "ribbon, buttons, strip"],
  ["white on maroon-deep", "#ffffff", "#600405", "hover button"],
  ["maroon-ink on gold", "#3a0203", "#fcaf17", "gold button label"],
  ["gold on maroon", "#fcaf17", "#800507", "active audience label"],
  ["gold on maroon-ink", "#fcaf17", "#3a0203", "emphasis on dark"],
  ["grey on paper", "#808285", "#fcfbf8", "brand grey if used for text"],
  ["white on ink", "#ffffff", "#17181c", "footer text"],
  ["white 75 on ink", over("#ffffff", 0.75, "#17181c"), "#17181c", "footer secondary"],
  ["white 60 on ink", over("#ffffff", 0.6, "#17181c"), "#17181c", "panel secondary"],
  ["white 60 on maroon", over("#ffffff", 0.6, "#800507"), "#800507", "inactive strip names, old"],
  ["white 72 on maroon", over("#ffffff", 0.72, "#800507"), "#800507", "strip names, ribbon location"],
  ["navy on paper", "#0f4c81", "#fcfbf8", "brand blue as text"],
  ["white on navy", "#ffffff", "#0f4c81", "brand blue as surface"],
];

const rows = pairs.map(([name, fg, bg, use]) => {
  const r = ratio(fg, bg);
  return {
    name,
    use,
    fg,
    bg,
    ratio: Number(r.toFixed(2)),
    aaNormal: r >= 4.5,
    aaLarge: r >= 3,
    ui: r >= 3,
  };
});

fs.writeFileSync(path.join(__dirname, "contrast.json"), JSON.stringify(rows, null, 2));

console.log("pair".padEnd(26) + "ratio   AA text  AA large  UI");
for (const r of rows) {
  console.log(
    r.name.padEnd(26) +
      String(r.ratio).padEnd(8) +
      (r.aaNormal ? "pass" : "FAIL").padEnd(9) +
      (r.aaLarge ? "pass" : "FAIL").padEnd(10) +
      (r.ui ? "pass" : "FAIL"),
  );
}
console.log("\nfailures at AA normal text: " + rows.filter((r) => !r.aaNormal).map((r) => r.name).join(", "));
