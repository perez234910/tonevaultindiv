# Predict, then run

Function: `availabilityFromStock` in `js/CatalogViewModel.js`.

It is the one computed field. SQL only stores `stock`. The View only draws the string the ViewModel already attached as `availability`.

```js
function availabilityFromStock(stock) {
  const n = Number(stock);
  if (n === 0) return "sold-out";
  if (n > 0 && n <= 3) return "low-stock";
  return "in-stock";
}
```

## Predictions (written before running)

| # | Input | Predicted output | Why |
| --- | --- | --- | --- |
| 1 | `0` | `"sold-out"` | Exact rule for the 1961 SG row |
| 2 | `3` | `"low-stock"` | `stock > 0 && stock <= 3` — the 2016 PRS row |
| 3 | `12` | `"in-stock"` | Above the low-stock ceiling |

## Actual output

Ran in Node from the repo root:

```
node -e 'function availabilityFromStock(stock){const n=Number(stock);if(n===0)return "sold-out";if(n>0&&n<=3)return "low-stock";return "in-stock";} console.log(JSON.stringify(availabilityFromStock(0))); console.log(JSON.stringify(availabilityFromStock(3))); console.log(JSON.stringify(availabilityFromStock(12)));'
```

| # | Input | Actual output |
| --- | --- | --- |
| 1 | `0` | `"sold-out"` |
| 2 | `3` | `"low-stock"` |
| 3 | `12` | `"in-stock"` |

## Mismatches

None. Input 1 is also what a unique vintage piece with `stock === 1` produces (`"low-stock"`). That is consistent with the same rule, not a special case for PRS.
