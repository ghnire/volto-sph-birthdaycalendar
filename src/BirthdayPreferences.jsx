import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Form, Button, Message, Segment } from 'semantic-ui-react';

import {
  getBirthdayPreferences,
  updateBirthdayPreferences,
} from './actions/birthdayPreferences';

const months = [
  'January',
  'February',
  'March',
  'April',
  'May',
  'June',
  'July',
  'August',
  'September',
  'October',
  'November',
  'December',
];

const BirthdayPreferences = () => {
  const dispatch = useDispatch();

  const { loading, loaded, saving, saved, error, data } = useSelector(
    (state) => state.sphBirthdayPreferences,
  );

  const [day, setDay] = useState(0);
  const [month, setMonth] = useState(0);
  const [showBirthday, setShowBirthday] = useState(false);
  const [validationError, setValidationError] = useState('');

  useEffect(() => {
    dispatch(getBirthdayPreferences());
  }, [dispatch]);

  useEffect(() => {
    if (loaded && data) {
      setDay(data.birth_day ?? 0);
      setMonth(data.birth_month ?? 0);
      setShowBirthday(data.show_birthday ?? false);
    }
  }, [loaded, data]);

  const resetSaveStatus = () => {
    dispatch({ type: 'RESET_SPH_BIRTHDAY_PREFERENCES_STATUS' });
    setValidationError('');
  };

  const validate = () => {
    if (day === 0 && month === 0) {
      if (showBirthday) {
        return 'Please configure your birthday before enabling visibility.';
      }
      return '';
    }

    if (day < 1 || day > 31) {
      return 'Please enter a valid day.';
    }

    if (month < 1 || month > 12) {
      return 'Please select a valid month.';
    }

    const testDate = new Date(2000, month - 1, day);

    if (testDate.getDate() !== day || testDate.getMonth() !== month - 1) {
      return 'The selected day is not valid for this month.';
    }

    return '';
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    const message = validate();

    if (message) {
      setValidationError(message);
      return;
    }

    setValidationError('');

    dispatch(
      updateBirthdayPreferences({
        birth_day: day,
        birth_month: month,
        show_birthday: showBirthday,
      }),
    );
  };

  const handleClear = () => {
    setDay(0);
    setMonth(0);
    setShowBirthday(false);
    resetSaveStatus();
  };

  return (
    <div className="ui container">
      <h1>Birthday Preferences</h1>

      <p>
        Configure your birthday and choose whether it appears in the employee
        birthday calendar.
      </p>

      {loading && <p>Loading birthday preferences...</p>}

      {loaded && (
        <Segment>
          <Form onSubmit={handleSubmit}>
            <Form.Group widths="equal">
              <Form.Input
                label="Birth day"
                type="number"
                min={1}
                max={31}
                value={day || ''}
                onChange={(event) => {
                  setDay(Number(event.target.value));
                  resetSaveStatus();
                }}
                placeholder="Day"
                disabled={saving}
              />

              <Form.Field>
                <label htmlFor="birth-month">Birth month</label>
                <select
                  id="birth-month"
                  value={month}
                  onChange={(event) => {
                    setMonth(Number(event.target.value));
                    resetSaveStatus();
                  }}
                  disabled={saving}
                >
                  <option value={0}>Select month</option>
                  {months.map((name, index) => (
                    <option key={name} value={index + 1}>
                      {name}
                    </option>
                  ))}
                </select>
              </Form.Field>
            </Form.Group>

            <Form.Checkbox
              label="Show my birthday in the employee calendar"
              checked={showBirthday}
              onChange={(event, { checked }) => {
                setShowBirthday(checked);
                resetSaveStatus();
              }}
              disabled={saving}
            />

            {validationError && (
              <Message negative role="alert" content={validationError} />
            )}

            {error && (
              <Message
                negative
                role="alert"
                content="Unable to save birthday preferences."
              />
            )}

            {saved && !saving && (
              <Message
                positive
                role="status"
                content="Birthday preferences saved successfully."
              />
            )}

            <Button primary type="submit" loading={saving} disabled={saving}>
              Save preferences
            </Button>

            <Button type="button" onClick={handleClear} disabled={saving}>
              Clear birthday
            </Button>
          </Form>
        </Segment>
      )}
    </div>
  );
};

export default BirthdayPreferences;
