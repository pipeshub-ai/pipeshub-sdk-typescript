# EntityNeighborsResponseRecord

The one date shown for a record, under the key that says what it is: `modified` (last change in the source), `dated` (the document's own date), `fileModified` (the file's last change) or `uploaded` (when it was added). Absent when the record has no date. The same shape in `POST /search/entities` and `POST /search/entities/neighbors`.

## Example Usage

```typescript
import { EntityNeighborsResponseRecord } from "@pipeshub-ai/sdk/models";

let value: EntityNeighborsResponseRecord = {
  modified: "2026-04-30",
  dated: "2026-04-30",
  fileModified: "2026-04-30",
  uploaded: "2026-04-30",
};
```

## Fields

| Field              | Type               | Required           | Description        | Example            |
| ------------------ | ------------------ | ------------------ | ------------------ | ------------------ |
| `modified`         | *string*           | :heavy_minus_sign: | N/A                | 2026-04-30         |
| `dated`            | *string*           | :heavy_minus_sign: | N/A                | 2026-04-30         |
| `fileModified`     | *string*           | :heavy_minus_sign: | N/A                | 2026-04-30         |
| `uploaded`         | *string*           | :heavy_minus_sign: | N/A                | 2026-04-30         |
| `recordId`         | *string*           | :heavy_minus_sign: | N/A                |                    |
| `recordName`       | *string*           | :heavy_minus_sign: | N/A                |                    |
| `recordType`       | *string*           | :heavy_minus_sign: | N/A                |                    |
| `app`              | *string*           | :heavy_minus_sign: | N/A                |                    |
| `webUrl`           | *string*           | :heavy_minus_sign: | N/A                |                    |