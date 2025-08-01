import React from 'react';
import { Input, Checkbox, Select, Divider, Typography } from 'antd';

const { Text } = Typography;

const UserFormEntry = ({ index, entry, onChange, rolesList }) => {
  const handleChange = (field, value) => {
    const updated = { ...entry, [field]: value };
    onChange(index, updated);
  };

  return (
    <div style={{ marginBottom: 20, padding: 12, background: '#f9f9f9', borderRadius: 8 }}>
      <Input
        placeholder="Username"
        value={entry.username}
        onChange={(e) => handleChange('username', e.target.value)}
        style={{ marginBottom: 4 }}
      />
      {entry.errors?.username && <Text type="danger">{entry.errors.username}</Text>}

      <div style={{ marginTop: 10, marginBottom: 4 }}>
        <label>Roles:</label>
        <Checkbox.Group
          options={rolesList}
          value={entry.roles}
          onChange={(checked) => handleChange('roles', checked)}
          style={{ display: 'block', marginTop: 4 }}
        />
        {entry.errors?.roles && <Text type="danger">{entry.errors.roles}</Text>}
      </div>

      <Checkbox
        checked={entry.isMandatory}
        onChange={(e) => handleChange('isMandatory', e.target.checked)}
      >
        Is Mandatory
      </Checkbox>

      {index !== 0 && <Divider />}
    </div>
  );
};

export default UserFormEntry;
