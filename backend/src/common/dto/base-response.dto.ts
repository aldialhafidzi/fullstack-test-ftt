export interface BaseResponse<T> {
  success: boolean;
  message: string;
  data?: T;
  meta?: any;
  error?: string;
}