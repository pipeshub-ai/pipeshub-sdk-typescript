# WebSearchSettings

Normalized web search global settings returned by getWebSearchProviders

## Example Usage

```typescript
import { WebSearchSettings } from "@pipeshub-ai/sdk/models";

let value: WebSearchSettings = {
  includeImages: false,
};
```

## Fields

| Field                                                                                                                          | Type                                                                                                                           | Required                                                                                                                       | Description                                                                                                                    |
| ------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------ |
| `includeImages`                                                                                                                | *boolean*                                                                                                                      | :heavy_check_mark:                                                                                                             | Whether images on the web pages an assistant reads are sent to the model with the page (only to models that accept images)     |
| `maxImages`                                                                                                                    | *number*                                                                                                                       | :heavy_minus_sign:                                                                                                             | Most images sent from each page read when includeImages is true; at most 50 are read from a page, so a larger value acts as 50 |