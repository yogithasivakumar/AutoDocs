// add these immediately above Endpoint in src/data/mockData.ts

export interface Provenance {
  source?: string;        // where data came from (URL, file, manual)
  author?: string;        // who added it
  createdAt?: string;     // ISO timestamp e.g. "2024-01-01T12:00:00Z"
  modifiedAt?: string;    // ISO timestamp
  notes?: string;         // optional free-text
}

export interface Example {
  name?: string;          // e.g. "SuccessResponse"
  summary?: string;       // short text description
  value?: any;            // example payload (object/string/number)
}

export interface Endpoint {
  id: string;
  method: "GET" | "POST" | "PUT" | "DELETE" | "PATCH";
  path: string;
  summary: string;
  description: string;
  parameters: Parameter[];
  requestBody?: RequestBody;
  responses: Response[];
  tags: string[];
  provenance: Provenance;
  examples: Example[];
}

export interface Parameter {
  name: string;
  in: "query" | "path" | "header" | "cookie";
  type: string;
  required: boolean;
  description: string;
}

export interface RequestBody {
  contentType: string;
  schema: Record<string, any>;
  example: string;
}