---
"@ui-sdk/core": patch
---

A controller call inside `withSource` reports the source it's given, like a keyboard press an action awaited, instead of `"programmatic"`. Change callbacks run inside `withSource` too, so a call made from one, like `onValueChange`, now reports the source of the change that ran it.
