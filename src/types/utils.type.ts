export interface ErrorResponse<Data> {
  message: string;
  data?: Data;
}

export interface SuccessResponse<Data> {
  message: string;
  data: Data;
  status?: number;
}

export interface Params {
  page?: number;
  page_size?: number;
  key_search?: string;
}
