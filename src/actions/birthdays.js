export const GET_BIRTHDAYS = 'GET_SPH_BIRTHDAYS';

/**
 * Retrieve recent and upcoming birthdays.
 *
 * @param {number} pastDays Number of days before today.
 * @param {number} futureDays Number of days after today.
 * @returns {Object} Redux API request action.
 */
export function getBirthdays(pastDays = 7, futureDays = 14) {
  const queryKey = `${pastDays}:${futureDays}`;

  return {
    type: GET_BIRTHDAYS,
    queryKey,
    request: {
      op: 'get',
      path: `/@upcoming-birthdays?past_days=${pastDays}&future_days=${futureDays}`,
    },
  };
}
