import React from 'react';
import { Form } from 'semantic-ui-react';

const HEX_COLOR = /^#[0-9a-fA-F]{6}$/;

const BirthdayColorWidget = ({
  id,
  title,
  value,
  onChange,
  default: defaultColor = '#37669F',
}) => {
  const color = HEX_COLOR.test(value || '') ? value : defaultColor;

  return (
    <Form.Field>
      <label htmlFor={`birthday-color-${id}`}>{title}</label>

      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: '10px',
        }}
      >
        <input
          id={`birthday-color-${id}`}
          type="color"
          value={color}
          onChange={(event) => onChange(id, event.target.value)}
          style={{
            width: '48px',
            height: '36px',
            cursor: 'pointer',
          }}
        />

        <input
          type="text"
          aria-label={`${title} hexadecimal value`}
          value={value ?? ''}
          placeholder={defaultColor}
          onChange={(event) => onChange(id, event.target.value)}
          style={{ maxWidth: '120px' }}
        />
      </div>
    </Form.Field>
  );
};

export default BirthdayColorWidget;
