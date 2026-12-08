// هون توحيد شكل الرد
export function successResponse<T>(data: { response: T }): T {
  return data.response;
}
