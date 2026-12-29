# PathStyle

Folder path fields only. `windows` (file shares): `\` and `/` both separate folders and names match whatever their case. `posix` (object stores): names are matched as stored. Absent on other fields.

## Example Usage

```typescript
import { PathStyle } from "@pipeshub-ai/sdk/models";

let value: PathStyle = "windows";

// Open enum: unrecognized values are captured as Unrecognized<string>
```

## Values

```typescript
"posix" | "windows" | Unrecognized<string>
```