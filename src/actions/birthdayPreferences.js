export const GET_BIRTHDAY_PREFERENCES = 'GET_SPH_BIRTHDAY_PREFERENCES';
export const PATCH_BIRTHDAY_PREFERENCES = 'PATCH_SPH_BIRTHDAY_PREFERENCES';

export function getBirthdayPreferences() {
  return {
    type: GET_BIRTHDAY_PREFERENCES,
    request: {
      op: 'get',
      path: '/@birthday-preferences',
    },
  };
}

export function updateBirthdayPreferences(data) {
  return {
    type: PATCH_BIRTHDAY_PREFERENCES,
    request: {
      op: 'patch',
      path: '/@birthday-preferences',
      data,
    },
  };
}
