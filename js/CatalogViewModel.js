const LOW_STOCK_AT = 3;

function availabilityFromStock(stock) {
  const n = Number(stock);
  if (n === 0) return "sold-out";
  if (n > 0 && n <= LOW_STOCK_AT) return "low-stock";
  return "in-stock";
}

function withAvailability(row) {
  return Object.assign({}, row, {
    availability: availabilityFromStock(row.stock),
  });
}

function useCatalog({ q, category }) {
  const [status, setStatus] = React.useState("loading");
  const [items, setItems] = React.useState([]);
  const [message, setMessage] = React.useState("");
  const [draft, setDraft] = React.useState(q || "");

  React.useEffect(function syncDraft() {
    setDraft(q || "");
  }, [q]);

  const load = React.useCallback(async function load() {
    setStatus("loading");
    setMessage("");
    try {
      const rows = await window.CatalogModel.listProducts({
        q: q || "",
        category: category || "",
      });
      const tagged = rows.map(withAvailability);
      setItems(tagged);
      setStatus(tagged.length === 0 ? "empty" : "ready");
    } catch (err) {
      setItems([]);
      setMessage(err.message || "Could not load products");
      setStatus("error");
    }
  }, [q, category]);

  React.useEffect(function fetchWhenFiltersChange() {
    load();
  }, [load]);

  return {
    status: status,
    items: items,
    message: message,
    draft: draft,
    setDraft: setDraft,
    retry: load,
    q: q || "",
    category: category || "",
  };
}

window.availabilityFromStock = availabilityFromStock;
window.useCatalog = useCatalog;
