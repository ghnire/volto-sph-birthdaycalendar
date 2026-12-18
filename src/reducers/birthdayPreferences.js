import {
  GET_BIRTHDAY_PREFERENCES,
  PATCH_BIRTHDAY_PREFERENCES,
} from '../actions/birthdayPreferences';

const initialState = {
  loading: false,
  loaded: false,
  saving: false,
  saved: false,
  error: null,
  data: null,
};

export default function birthdayPreferences(state = initialState, action = {}) {
  switch (action.type) {
    case `${GET_BIRTHDAY_PREFERENCES}_PENDING`:
      return {
        ...state,
        loading: true,
        loaded: false,
        error: null,
      };

    case `${GET_BIRTHDAY_PREFERENCES}_SUCCESS`:
      return {
        ...state,
        loading: false,
        loaded: true,
        data: action.result,
        error: null,
      };

    case `${GET_BIRTHDAY_PREFERENCES}_FAIL`:
      return {
        ...state,
        loading: false,
        loaded: false,
        error: action.error,
      };

    case `${PATCH_BIRTHDAY_PREFERENCES}_PENDING`:
      return {
        ...state,
        saving: true,
        saved: false,
        error: null,
      };

    case `${PATCH_BIRTHDAY_PREFERENCES}_SUCCESS`:
      return {
        ...state,
        saving: false,
        saved: true,
        data: action.result,
        error: null,
      };

    case `${PATCH_BIRTHDAY_PREFERENCES}_FAIL`:
      return {
        ...state,
        saving: false,
        saved: false,
        error: action.error,
      };

    case 'RESET_SPH_BIRTHDAY_PREFERENCES_STATUS':
      return {
        ...state,
        saved: false,
        error: null,
      };

    default:
      return state;
  }
}
