import { createReducer, on } from '@ngrx/store';

export function createAsyncFeatureReducer<
  TState,
  TActions extends Record<string, any>
>(
  initialState: TState,
  actionsMap: TActions,
  stateKeyMap: Record<keyof TActions, keyof TState>
) {
  const actionReducers: any[] = [];

  Object.entries(actionsMap).forEach(([actionKey, actions]) => {
    const stateKey = stateKeyMap[actionKey as keyof TActions];

    actionReducers.push(
      on(actions.request, (state: any) => ({
        ...state,
        [stateKey]: {
          ...state[stateKey],
          isLoading: true,
          error: null,
        },
      }))
    );

    actionReducers.push(
      on(actions.success, (state: any, { data }: any) => ({
        ...state,
        [stateKey]: {
          ...state[stateKey],
          data,
          isLoading: false,
          error: null,
        },
      }))
    );

    actionReducers.push(
      on(actions.failure, (state: any, { error }: any) => ({
        ...state,
        [stateKey]: {
          ...state[stateKey],
          isLoading: false,
          error,
        },
      }))
    );
  });

  return createReducer(initialState, ...actionReducers);
}
