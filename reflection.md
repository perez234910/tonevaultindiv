# Reflection

What does Row Level Security do that hiding the key does not?

Since this is a client-side app, the publishable key has to ship with the page—anyone can just grab it from DevTools, so trying to hide it isn't real security. RLS is the actual boundary: even if someone copies that key, the anon role is strictly limited to SELECT queries on products. Because there are no read policies on orders or order_items, any attempt to query or list other users' orders gets blocked at the database level.

Your one computed field: why does it belong in the ViewModel instead of a column in the table?

stock is the raw source of truth, whereas labels like "sold-out" or "low-stock" are just UI interpretations of that number. Storing that label in a database column would hardcode a presentation rule into the schema, which would go out of sync if our stock thresholds ever changed. Putting it directly in the JSX would bury business logic inside the rendering code. Keeping availabilityFromStock in the ViewModel means the View just receives a clean string to render, and the logic stays easy to test in isolation.

A search with no matches came back 200 with an empty array. Why is that correct?

A 200 status means the products endpoint exists and the query executed properly—getting zero rows back is still a valid, successful result set. Returning a 404 would imply the entire products table or endpoint is missing. The detail view follows the same logic: querying an unknown id returns 200 with [], and it's up to the frontend to recognize that empty array and display a "not found" state.

Which of the four states was hardest to build, and what did you learn?

Definitely the error state. Loading and ready follow the standard happy path, and the empty state is just a length === 0 check. With the error state, you have to properly catch a failed fetch so the UI doesn't crash to a blank screen, and wire up the Retry button to cleanly re-trigger the exact same load function. Intentionally breaking the Supabase URL to test it taught me that you can't just assume network calls will succeed—you have to actively simulate failures to verify your fallback UI actually works.

Name the file holding each layer, and give one line each on what it does.

js/CatalogModel.js — Constructs the PostgREST query URL and fetches the raw JSON data.

js/CatalogViewModel.js — Manages the UI state status and maps the computed availability field onto the product data.

js/Catalog.js — Renders the appropriate View (loading, empty, error, or the product grid) based on the ViewModel's state.

(Note: js/boot.js isn't a fourth architectural layer; it just handles loading and bootstrapping these scripts in the browser.)

Name one thing that is worse about this build than the group’s GC2 build.

Running in-browser Babel with CDN React and having no actual checkout flow makes this way less production-ready than our group's Next.js app. While it captures the same core ToneVault catalog concept, this build is really just a lightweight, read-only client rather than a full, deployable storefront.
