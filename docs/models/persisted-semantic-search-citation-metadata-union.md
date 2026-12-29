# PersistedSemanticSearchCitationMetadataUnion

Citation metadata as persisted in MongoDB. Required fields mirror the
Mongoose schema's `required: true` flags; the rest are optional and
may come through as `null` because the AI retrieval service emits
explicit nulls for absent fields. `recordName` is required except on a
`chat` citation, which names no record and holds no text.



## Supported Types

### `models.PersistedSemanticSearchCitationMetadata1`

```typescript
const value: models.PersistedSemanticSearchCitationMetadata1 = {
  orgId: "<id>",
  mimeType: "<value>",
  recordId: "<id>",
  recordName: "<value>",
  origin: "<value>",
};
```

### `models.PersistedSemanticSearchCitationMetadata2`

```typescript
const value: models.PersistedSemanticSearchCitationMetadata2 = {
  sourceKind: "<value>",
  orgId: "<id>",
  mimeType: "<value>",
  recordId: "<id>",
  origin: "<value>",
};
```

