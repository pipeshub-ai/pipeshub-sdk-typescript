# ToggleConnectorResponse

The connector is in the requested state

## Example Usage

```typescript
import { ToggleConnectorResponse } from "@pipeshub-ai/sdk/models/operations";

let value: ToggleConnectorResponse = {
  success: true,
};
```

## Fields

| Field                                                       | Type                                                        | Required                                                    | Description                                                 |
| ----------------------------------------------------------- | ----------------------------------------------------------- | ----------------------------------------------------------- | ----------------------------------------------------------- |
| `success`                                                   | *boolean*                                                   | :heavy_check_mark:                                          | N/A                                                         |
| `enabled`                                                   | *boolean*                                                   | :heavy_minus_sign:                                          | The state sync or agent use is in now                       |
| `changed`                                                   | *boolean*                                                   | :heavy_minus_sign:                                          | False when the connector was already in the requested state |
| `message`                                                   | *string*                                                    | :heavy_minus_sign:                                          | N/A                                                         |