import { ActionCreator, createReducer, on } from '@ngrx/store';
import { LoadingState } from './state';

export function createLoadingReducer<T>(
  initialState: LoadingState<T>,
  actions: {
    request: ActionCreator<string, any>;
    success: ActionCreator<string, any>;
    failure: ActionCreator<string, any>;
  }
) {
  return createReducer(
    initialState,
    on(actions.request, (state) => ({
      ...state,
      isLoading: true,
      error: null,
    })),
    on(actions.success, (state, { data }) => ({
      ...state,
      data,
      isLoading: false,
      error: null,
    })),
    on(actions.failure, (state, { error }) => ({
      ...state,
      isLoading: false,
      error,
    }))
  );
}
