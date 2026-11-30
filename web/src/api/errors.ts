/** A failure the backend can report. `code` is stable, `message` is safe to show to a shopper. */
export type ApiErrorCode =
  | 'INVALID_PHONE'
  | 'OTP_INVALID'
  | 'INVALID_EMAIL'
  | 'INVALID_ORDER'
  | 'EMPTY_BAG'
  | 'NOT_FOUND'
  | 'NOT_IMPLEMENTED'
  | 'NETWORK';

export class ApiError extends Error {
  readonly code: ApiErrorCode;
  constructor(code: ApiErrorCode, message: string) {
    super(message);
    this.name = 'ApiError';
    this.code = code;
  }
}
