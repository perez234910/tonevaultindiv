function peso(n) {
  return "₱" + Number(n).toLocaleString("en-PH", { maximumFractionDigits: 0 });
}

function Home() {
  const vm = window.useHome();

  return (
    <section className="panel">
      <p className="kicker">Manila · by appointment</p>
      <h1 className="page-title">Graded, documented instruments — not a merch shop.</h1>
      <p className="lede">
        Each guitar in the vault carries a verification label, condition notes, and
        a paper trail. Prices in Philippine pesos. This build is a catalog demo;
        nothing is billed.
      </p>
      <a className="btn btn-solid" href="#/catalog">Browse the vault</a>

      <h2 className="section-title">Featured</h2>

      {vm.status === "loading" && (
        <p className="state-copy">Loading featured instruments…</p>
      )}

      {vm.status === "error" && (
        <div>
          <p className="state-copy">{vm.message}</p>
          <button className="btn btn-solid" type="button" onClick={vm.retry}>
            Retry
          </button>
        </div>
      )}

      {vm.status === "empty" && (
        <p className="state-copy">
          No featured instruments yet. Seed the products table and refresh.
        </p>
      )}

      {vm.status === "ready" && (
        <ul className="grid">
          {vm.items.map(function (item) {
            const sold = item.availability === "sold-out";
            return (
              <li key={item.id}>
                <article className="card">
                  <a className="card-media" href={"#/instrument/" + item.id}>
                    {item.image_url ? <img src={item.image_url} alt="" /> : null}
                  </a>
                  <div className="card-body">
                    <p className="eyebrow">{item.category}</p>
                    <h3 className="card-title">
                      <a href={"#/instrument/" + item.id}>{item.name}</a>
                    </h3>
                    <p className="price">{peso(item.price)}</p>
                    <button className="btn btn-solid" type="button" disabled={sold}>
                      {sold ? "Sold out" : "Request viewing"}
                    </button>
                  </div>
                </article>
              </li>
            );
          })}
        </ul>
      )}
    </section>
  );
}

window.Home = Home;
