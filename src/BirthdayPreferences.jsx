import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';

import { getBirthdayPreferences } from './actions/birthdayPreferences';

const BirthdayPreferences = () => {
  const dispatch = useDispatch();

  const { loading, loaded, error, data } = useSelector(
    (state) =>
      state.sphBirthdayPreferences ?? {
        loading: false,
        loaded: false,
        error: null,
        data: null,
      },
  );

  useEffect(() => {
    dispatch(getBirthdayPreferences());
  }, [dispatch]);

  return (
    <div className="ui container">
      <h1>Birthday Preferences</h1>

      <p>
        Manage your birthday and whether it appears in the employee birthday
        calendar.
      </p>

      {loading && <p>Loading birthday preferences...</p>}

      {error && <p role="alert">Unable to load birthday preferences.</p>}

      {loaded && data && (
        <div>
          <p>
            <strong>Birth day:</strong> {data.birth_day || 'Not configured'}
          </p>

          <p>
            <strong>Birth month:</strong> {data.birth_month || 'Not configured'}
          </p>

          <p>
            <strong>Show my birthday:</strong>{' '}
            {data.show_birthday ? 'Yes' : 'No'}
          </p>
        </div>
      )}
    </div>
  );
};

export default BirthdayPreferences;
