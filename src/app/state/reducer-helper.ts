import { createReducer } from '@ngrx/store';

export function createAsyncFeatureReducer<
  TState,
  TActions extends Record<string, any>
>(
  initialState: TState,
  actionsMap: TActions,
  stateKeyMap: Record<keyof TActions, keyof TState>
) {
  const reducerBuilder = createReducer(initialState);

  Object.entries(actionsMap).forEach(([actionKey, actions]) => {
    const stateKey = stateKeyMap[actionKey as keyof TActions];

    reducerBuilder.on(actions.request, (state: any) => ({
      ...state,
      [stateKey]: {
        ...state[stateKey],
        isLoading: true,
        error: null,
      },
    }));

    reducerBuilder.on(actions.success, (state: any, { data }: any) => ({
      ...state,
      [stateKey]: {
        ...state[stateKey],
        data,
        isLoading: false,
        error: null,
      },
    }));

    reducerBuilder.on(actions.failure, (state: any, { error }: any) => ({
      ...state,
      [stateKey]: {
        ...state[stateKey],
        isLoading: false,
        error,
      },
    }));
  });

  return reducerBuilder;
}
