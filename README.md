# horizonforge-delivery-test

## formatDuration

`formatDuration(seconds)` in `duration.mjs` turns a number of seconds into text with the units d, h, min and s. Units that are zero are left out, and 0 gives `0 s`. Anything that is not a whole number from 0 up throws a `RangeError`.

```js
import { formatDuration } from './duration.mjs';

formatDuration(3900); // "1 h 5 min"
```
