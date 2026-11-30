function useInstrument(id) {
  const [status, setStatus] = React.useState("loading");
  const [item, setItem] = React.useState(null);
  const [message, setMessage] = React.useState("");

  const load = React.useCallback(async function load() {
    setStatus("loading");
    setMessage("");
    try {
      const rows = await window.CatalogModel.getProduct(id);
      if (rows.length === 0) {
        setItem(null);
        setStatus("empty");
        return;
      }
      const row = rows[0];
      setItem(
        Object.assign({}, row, {
          availability: window.availabilityFromStock(row.stock),
        })
      );
      setStatus("ready");
    } catch (err) {
      setItem(null);
      setMessage(err.message || "Could not load this instrument");
      setStatus("error");
    }
  }, [id]);

  React.useEffect(function fetchById() {
    load();
  }, [load]);

  return {
    status: status,
    item: item,
    message: message,
    retry: load,
  };
}

window.useInstrument = useInstrument;
