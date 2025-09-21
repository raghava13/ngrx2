import { createAction, props } from '@ngrx/store';

// Generic action creator factory
export function createAsyncActions<TRequest = void, TResponse = any>(
  actionPrefix: string
) {
  return {
    request: createAction(
      `[${actionPrefix}] Request`,
      props<{ payload?: TRequest }>()
    ),
    success: createAction(
      `[${actionPrefix}] Success`,
      props<{ data: TResponse }>()
    ),
    failure: createAction(
      `[${actionPrefix}] Failure`,
      props<{ error: string }>()
    ),
  };
}
