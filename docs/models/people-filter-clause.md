# PeopleFilterClause

One clause of `filters.people`. `roles` is required, and at least one of `ids`, `emails`
or `self: true` must be present. A clause with none of them, or with a key not listed
here, is refused with 400.


## Example Usage

```typescript
import { PeopleFilterClause } from "@pipeshub-ai/sdk/models";

let value: PeopleFilterClause = {
  roles: [],
};
```

## Fields

| Field                                                                                                                                             | Type                                                                                                                                              | Required                                                                                                                                          | Description                                                                                                                                       |
| ------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------- |
| `roles`                                                                                                                                           | [models.PeopleFilterClauseRole](../models/people-filter-clause-role.md)[]                                                                         | :heavy_check_mark:                                                                                                                                | The roles the people may hold on a record, with no repeats. The server trims and<br/>lower-cases each role before checking it.<br/>               |
| `ids`                                                                                                                                             | *string*[]                                                                                                                                        | :heavy_minus_sign:                                                                                                                                | Person ids (a user id or a person id). Duplicates are removed.                                                                                    |
| `emails`                                                                                                                                          | *string*[]                                                                                                                                        | :heavy_minus_sign:                                                                                                                                | Email addresses. The server trims and lower-cases them and removes duplicates.                                                                    |
| `self`                                                                                                                                            | *boolean*                                                                                                                                         | :heavy_minus_sign:                                                                                                                                | `true` selects the caller. The server reads the caller from the access token; there is no<br/>way to name another user here. `false` selects no one.<br/> |