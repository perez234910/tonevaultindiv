function parseHash() {
  const raw = window.location.hash.replace(/^#/, "") || "/";
  const parts = raw.split("?");
  const path = parts[0] || "/";
  const params = new URLSearchParams(parts[1] || "");
  return { path: path, params: params };
}

function hashFor(path, query) {
  const params = new URLSearchParams();
  if (query && query.q) params.set("q", query.q);
  if (query && query.category) params.set("category", query.category);
  const qs = params.toString();
  return "#" + path + (qs ? "?" + qs : "");
}

function useRoute() {
  const [route, setRoute] = React.useState(parseHash);

  React.useEffect(function listen() {
    function onHash() {
      setRoute(parseHash());
    }
    window.addEventListener("hashchange", onHash);
    if (!window.location.hash) {
      window.location.hash = "#/";
    }
    return function cleanup() {
      window.removeEventListener("hashchange", onHash);
    };
  }, []);

  return route;
}

function App() {
  const route = useRoute();
  const path = route.path;
  const q = route.params.get("q") || "";
  const category = route.params.get("category") || "";

  function goCatalog(query) {
    window.location.hash = hashFor("/catalog", query);
  }

  const HomeView = window.Home;
  const CatalogView = window.Catalog;
  const InstrumentView = window.Instrument;

  let screen = <HomeView />;
  const instrument = path.match(/^\/instrument\/([^/]+)$/);
  if (path === "/catalog") {
    screen = (
      <CatalogView q={q} category={category} goCatalog={goCatalog} />
    );
  } else if (instrument) {
    screen = <InstrumentView id={instrument[1]} />;
  } else if (path !== "/") {
    screen = (
      <section className="panel">
        <h1 className="page-title">Page not found</h1>
        <a className="btn btn-ghost" href="#/">Home</a>
      </section>
    );
  }

  return (
    <div className="shell">
      <header className="top">
        <a className="wordmark" href="#/">ToneVault</a>
        <nav className="nav">
          <a href="#/">Home</a>
          <a href="#/catalog">Vault</a>
        </nav>
      </header>
      <main>{screen}</main>
      <footer className="foot">
        Demo catalog · PHP prices · no payments
      </footer>
    </div>
  );
}

const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(<App />);
