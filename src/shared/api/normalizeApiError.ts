import type { ErrorResponse } from './types';

const fallbackError: ErrorResponse = {
  ok: false,
  error: {
    code: 'UNKNOWN_ERROR',
    message: 'Something went wrong',
  },
};

const isErrorResponse = (value: unknown): value is ErrorResponse => {
  if (!value || typeof value !== 'object') {
    return false;
  }

  const response = value as Partial<ErrorResponse>;

  return (
    response.ok === false &&
    typeof response.error?.code === 'string' &&
    typeof response.error?.message === 'string'
  );
};

export const normalizeApiError = (error: unknown): ErrorResponse => {
  if (isErrorResponse(error)) {
    return error;
  }

  if (error instanceof Error) {
    return {
      ok: false,
      error: {
        code: 'CLIENT_ERROR',
        message: error.message,
      },
    };
  }

  return fallbackError;
};
