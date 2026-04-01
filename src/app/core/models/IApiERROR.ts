// core/models/api-error.model.ts
export interface IApiERROR {
  error: string;
  path: string;
  timestamp: string;
  http_status: number;
  http_reason: string;
  request_id: string;
}
