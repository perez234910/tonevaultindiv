function peso(n) {
  return "₱" + Number(n).toLocaleString("en-PH", { maximumFractionDigits: 0 });
}

function Instrument({ id }) {
  const vm = window.useInstrument(id);

  if (vm.status === "loading") {
    return (
      <section className="panel">
        <p className="state-copy">Loading this instrument…</p>
      </section>
    );
  }

  if (vm.status === "error") {
    return (
      <section className="panel">
        <h1 className="page-title">Could not load instrument</h1>
        <p className="state-copy">{vm.message}</p>
        <button className="btn btn-solid" type="button" onClick={vm.retry}>
          Retry
        </button>
      </section>
    );
  }

  if (vm.status === "empty") {
    return (
      <section className="panel">
        <h1 className="page-title">Instrument not found</h1>
        <p className="state-copy">
          No product has id <strong>{id}</strong>. The list endpoint returns an
          empty array for an unknown id — this screen is that case, not a crash.
        </p>
        <a className="btn btn-ghost" href="#/catalog">Back to the vault</a>
      </section>
    );
  }

  const item = vm.item;
  const sold = item.availability === "sold-out";
  const low = item.availability === "low-stock";

  return (
    <article className="detail">
      <a className="back" href="#/catalog">← Vault</a>
      {item.image_url ? (
        <img className="detail-photo" src={item.image_url} alt="" />
      ) : null}
      <p className="eyebrow">{item.category} · {item.sku}</p>
      <h1 className="page-title">{item.name}</h1>
      {sold && <span className="mark mark-sold">Sold out</span>}
      {low && <span className="mark mark-low">Low stock</span>}
      <p className="price">{peso(item.price)}</p>
      <p className="lede">
        Verification label on file. Graded as a vault piece, not a generic listing.
        Viewing is by appointment in Manila. Demo catalog — no payment is taken.
      </p>
      <p className="stock-line">
        {sold ? "0 in stock." : Number(item.stock) + " in stock."}
      </p>
      <button className="btn btn-solid" type="button" disabled={sold}>
        {sold ? "Sold out" : "Request viewing"}
      </button>
    </article>
  );
}

window.Instrument = Instrument;
