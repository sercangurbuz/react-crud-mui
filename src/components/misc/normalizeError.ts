import { ServerError } from '../utils';

function normalizeServerError(error: ServerError) {
  const result = [];
  if (error) {
    const statusCodeText =
      error.statusCode || error.code ? ` (Error code :${error.statusCode ?? error.code})` : '';

    if (error.errors) {
      result.push(...error.errors.map((item) => `${item.message}${statusCodeText}`));
    } else {
      result.push(
        `${error._error ?? error.message ?? error.title ?? 'Unknown error'}${statusCodeText}`,
      );
    }
  }

  return result;
}

export default normalizeServerError;
