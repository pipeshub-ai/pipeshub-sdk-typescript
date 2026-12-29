# GoogleCredentials

Google ID token wrapped in an object: the `credential` field of Google's sign-in button
response. Signs in the same as sending the bare token string. Without a non-empty
string `credential` the sign-in answers `400`. The response's other fields, such as
`select_by`, may be sent as they are; they are ignored.


## Example Usage

```typescript
import { GoogleCredentials } from "@pipeshub-ai/sdk/models";

let value: GoogleCredentials = {
  credential: "<value>",
};
```

## Fields

| Field                 | Type                  | Required              | Description           |
| --------------------- | --------------------- | --------------------- | --------------------- |
| `credential`          | *string*              | :heavy_check_mark:    | Google ID token (JWT) |