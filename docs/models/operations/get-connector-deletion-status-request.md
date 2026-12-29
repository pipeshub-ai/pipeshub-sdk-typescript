# GetConnectorDeletionStatusRequest

## Example Usage

```typescript
import { GetConnectorDeletionStatusRequest } from "@pipeshub-ai/sdk/models/operations";

let value: GetConnectorDeletionStatusRequest = {
  connectorId: "<id>",
};
```

## Fields

| Field                                          | Type                                           | Required                                       | Description                                    |
| ---------------------------------------------- | ---------------------------------------------- | ---------------------------------------------- | ---------------------------------------------- |
| `connectorId`                                  | *string*                                       | :heavy_check_mark:                             | Connector instance ID (`_key` of the instance) |