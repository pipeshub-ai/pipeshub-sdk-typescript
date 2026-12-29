# Reason

`no_access`: the source is not the viewer's to read (shared chats and
searches). `no_longer_accessible`: the viewer's own saved search holds
a hit on a record they can no longer read. `access_check_unavailable`:
access could not be confirmed; try again. Left out of a source stored
that way: a copied question's.


## Example Usage

```typescript
import { Reason } from "@pipeshub-ai/sdk/models";

let value: Reason = "access_check_unavailable";

// Open enum: unrecognized values are captured as Unrecognized<string>
```

## Values

```typescript
"no_access" | "no_longer_accessible" | "access_check_unavailable" | Unrecognized<string>
```