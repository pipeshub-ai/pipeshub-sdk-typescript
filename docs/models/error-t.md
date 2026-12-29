# ErrorT

Human-readable error message from the gateway or downstream stream service. A failed PDF
conversion answers an object with the message and why it failed instead.



## Supported Types

### `string`

```typescript
const value: string = "<value>";
```

### `models.StreamRecordErrorResponseError`

```typescript
const value: models.StreamRecordErrorResponseError = {
  reasonCode: "converter_unavailable",
  message: "<value>",
};
```

