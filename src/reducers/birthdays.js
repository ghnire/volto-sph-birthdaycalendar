import { GET_BIRTHDAYS } from '../actions/birthdays';

const initialQueryState = {
  loading: false,
  loaded: false,
  error: null,
  data: {
    birthdays: [],
  },
};

const initialState = {
  queries: {},
};

export default function birthdays(state = initialState, action = {}) {
  const { queryKey } = action;

  if (!queryKey) {
    return state;
  }

  const currentQuery = state.queries[queryKey] || initialQueryState;

  switch (action.type) {
    case `${GET_BIRTHDAYS}_PENDING`:
      return {
        ...state,
        queries: {
          ...state.queries,
          [queryKey]: {
            ...currentQuery,
            loading: true,
            error: null,
          },
        },
      };

    case `${GET_BIRTHDAYS}_SUCCESS`:
      return {
        ...state,
        queries: {
          ...state.queries,
          [queryKey]: {
            loading: false,
            loaded: true,
            error: null,
            data: action.result,
          },
        },
      };

    case `${GET_BIRTHDAYS}_FAIL`:
      return {
        ...state,
        queries: {
          ...state.queries,
          [queryKey]: {
            ...currentQuery,
            loading: false,
            loaded: false,
            error: action.error,
          },
        },
      };

    default:
      return state;
  }
}
