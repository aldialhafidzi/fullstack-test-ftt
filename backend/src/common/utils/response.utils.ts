export function successResponse<T>(
  data: T,
  message = 'Success',
  meta?: any,
) {
  return {
    success: true,
    message,
    data,
    meta,
  };
}