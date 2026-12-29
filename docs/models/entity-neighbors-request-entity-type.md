# EntityNeighborsRequestEntityType

`entityType` from `POST /search/entities`. A `person` or `organization` result cannot be expanded here (400), nor a `named_entity` while named-entity extraction is off.

## Example Usage

```typescript
import { EntityNeighborsRequestEntityType } from "@pipeshub-ai/sdk/models";

let value: EntityNeighborsRequestEntityType = "department";
```

## Values

```typescript
"department" | "category" | "subcategory" | "topic" | "language" | "record_group" | "record" | "named_entity"
```