# EntityType

Kind of knowledge-graph entity `POST /search/entities/neighbors` can expand. `person` and `organization` results (`EntitySearchResultType`) cannot be expanded there (400).

## Example Usage

```typescript
import { EntityType } from "@pipeshub-ai/sdk/models";

let value: EntityType = "department";

// Open enum: unrecognized values are captured as Unrecognized<string>
```

## Values

```typescript
"department" | "category" | "subcategory" | "topic" | "language" | "record_group" | "record" | "named_entity" | Unrecognized<string>
```