export type ErrorResponse = {
  ok: boolean;
  error: {
    code: string;
    message: string;
  };
};
