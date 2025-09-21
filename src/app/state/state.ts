export interface LoadingState<T = any> {
  data: T | null;
  isLoading: boolean;
  error: string | null;
}

export const initialLoadingState: LoadingState = {
  data: null,
  isLoading: false,
  error: null,
};
