import * as CatalogModel from "./CatalogModel.js";

window.CatalogModel = CatalogModel;

const viewFiles = [
  "js/CatalogViewModel.js",
  "js/HomeViewModel.js",
  "js/InstrumentViewModel.js",
  "js/Catalog.js",
  "js/Home.js",
  "js/Instrument.js",
  "js/App.js",
];

try {
  for (const src of viewFiles) {
    const source = await fetch(src).then(function (res) {
      if (!res.ok) throw new Error("Could not load " + src);
      return res.text();
    });
    const transformed = Babel.transform(source, {
      presets: [["react", { runtime: "classic" }]],
      filename: src,
    }).code;
    new Function(transformed)();
  }
} catch (err) {
  const root = document.getElementById("root");
  if (root) {
    root.textContent = "Could not start the storefront: " + (err.message || err);
  }
  throw err;
}
