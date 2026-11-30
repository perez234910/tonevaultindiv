function useHome() {
  const [status, setStatus] = React.useState("loading");
  const [items, setItems] = React.useState([]);
  const [message, setMessage] = React.useState("");

  const load = React.useCallback(async function load() {
    setStatus("loading");
    setMessage("");
    try {
      const rows = await window.CatalogModel.listFeatured();
      const tagged = rows.map(function tag(row) {
        return Object.assign({}, row, {
          availability: window.availabilityFromStock(row.stock),
        });
      });
      setItems(tagged);
      setStatus(tagged.length === 0 ? "empty" : "ready");
    } catch (err) {
      setItems([]);
      setMessage(err.message || "Could not load featured instruments");
      setStatus("error");
    }
  }, []);

  React.useEffect(function fetchFeatured() {
    load();
  }, [load]);

  return {
    status: status,
    items: items,
    message: message,
    retry: load,
  };
}

window.useHome = useHome;
