# EntitySearchResultType

Kind of entity a search result is, and what `POST /search/entities` can be narrowed to: one of the `EntityType` values, or `person` (a member of the organisation named by records) or `organization` (an external organisation, such as a CRM account).

## Example Usage

```typescript
import { EntitySearchResultType } from "@pipeshub-ai/sdk/models";

let value: EntitySearchResultType = "topic";

// Open enum: unrecognized values are captured as Unrecognized<string>
```

## Values

```typescript
"department" | "category" | "subcategory" | "topic" | "language" | "record_group" | "record" | "named_entity" | "person" | "organization" | Unrecognized<string>
```