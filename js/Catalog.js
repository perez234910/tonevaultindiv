const BRANDS = ["Fender", "Gibson", "PRS"];

function peso(n) {
  return "₱" + Number(n).toLocaleString("en-PH", { maximumFractionDigits: 0 });
}

function AvailabilityMark({ availability }) {
  if (availability === "sold-out") {
    return <span className="mark mark-sold">Sold out</span>;
  }
  if (availability === "low-stock") {
    return <span className="mark mark-low">Low stock</span>;
  }
  return <span className="mark mark-in">In vault</span>;
}

function CatalogCard({ item }) {
  const sold = item.availability === "sold-out";
  return (
    <article className="card">
      <a className="card-media" href={"#/instrument/" + item.id}>
        {item.image_url ? (
          <img src={item.image_url} alt="" />
        ) : (
          <div className="card-fallback" />
        )}
      </a>
      <div className="card-body">
        <p className="eyebrow">{item.category} · {item.sku}</p>
        <h2 className="card-title">
          <a href={"#/instrument/" + item.id}>{item.name}</a>
        </h2>
        <AvailabilityMark availability={item.availability} />
        <p className="price">{peso(item.price)}</p>
        <div className="card-actions">
          <a className="btn btn-ghost" href={"#/instrument/" + item.id}>
            View papers
          </a>
          <button className="btn btn-solid" type="button" disabled={sold}>
            {sold ? "Sold out" : "Request viewing"}
          </button>
        </div>
      </div>
    </article>
  );
}

function Catalog({ q, category, goCatalog }) {
  const vm = window.useCatalog({ q: q, category: category });

  function onSearch(event) {
    event.preventDefault();
    goCatalog({ q: vm.draft, category: vm.category });
  }

  function brandHref(brand) {
    const next = { q: vm.q };
    if (brand) next.category = brand;
    return next;
  }

  const looked = vm.q || vm.category || "your filters";

  let body = null;
  if (vm.status === "loading") {
    body = <p className="state-copy">Loading instruments from the vault…</p>;
  } else if (vm.status === "error") {
    body = (
      <div>
        <p className="state-copy">{vm.message}</p>
        <button className="btn btn-solid" type="button" onClick={vm.retry}>
          Retry
        </button>
      </div>
    );
  } else if (vm.status === "empty") {
    body = (
      <div>
        <p className="state-copy">
          No instruments matched <strong>{looked}</strong>. Try another brand or
          a shorter name.
        </p>
        <a className="btn btn-ghost" href="#/catalog">Clear filters</a>
      </div>
    );
  } else {
    body = (
      <ul className="grid">
        {vm.items.map(function (item) {
          return (
            <li key={item.id}>
              <CatalogCard item={item} />
            </li>
          );
        })}
      </ul>
    );
  }

  return (
    <section className="panel">
      <h1 className="page-title">The vault</h1>
      <p className="lede">
        Live rows from Supabase. Filter by brand or search a year, model, or finish.
      </p>

      <form className="search" onSubmit={onSearch}>
        <label className="sr-only" htmlFor="vault-q">Search instruments</label>
        <input
          id="vault-q"
          type="search"
          value={vm.draft}
          onChange={function (e) { vm.setDraft(e.target.value); }}
          placeholder="Search name, year, finish…"
        />
        <button className="btn btn-solid" type="submit">Search</button>
      </form>

      <div className="chips" role="navigation" aria-label="Brand">
        <button
          type="button"
          className={!vm.category ? "chip chip-on" : "chip"}
          onClick={function () { goCatalog(brandHref("")); }}
        >
          All brands
        </button>
        {BRANDS.map(function (brand) {
          const on = vm.category === brand;
          return (
            <button
              key={brand}
              type="button"
              className={on ? "chip chip-on" : "chip"}
              onClick={function () { goCatalog(brandHref(brand)); }}
            >
              {brand}
            </button>
          );
        })}
      </div>

      {body}
    </section>
  );
}

window.Catalog = Catalog;
