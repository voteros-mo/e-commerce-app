import { computed } from "@angular/core";
import { patchState, signalStore, withComputed, withMethods, withState } from "@ngrx/signals";

interface ErrorState {
  message: string | null;
  statusCode: number | null;
  timestamp: Date | null;
}

const initialState: ErrorState = {
  message: null,
  statusCode: null,
  timestamp: null
};

export const ErrorStore = signalStore(
  { providedIn: 'root' },
  withState(initialState),
  withComputed(({ message }) => ({
    hasError: computed(() => !!message())
  })),
  withMethods((store) => ({
    setError(message: string, statusCode: number) {
      patchState(store, {
        message,
        statusCode,
        timestamp: new Date()
      });
    },
    clearError() {
      patchState(store, initialState);
    }
  }))
);
