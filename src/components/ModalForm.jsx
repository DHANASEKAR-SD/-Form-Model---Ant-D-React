import React, { useState } from 'react';
import { Modal, Button, Space, message } from 'antd';
import UserFormEntry from './UserFormEntry.jsx';

const rolesList = ['Admin', 'Editor', 'Viewer'];

const ModalForm = ({ onClose }) => {
  const [formData, setFormData] = useState([
    { username: '', roles: [], isMandatory: false, errors: {} },
  ]);

  const updateEntry = (index, updated) => {
    const newData = [...formData];
    newData[index] = updated;
    setFormData(newData);
  };

  const addNewEntry = () => {
    setFormData([
      ...formData,
      { username: '', roles: [], isMandatory: false, errors: {} },
    ]);
  };

  const validateForm = () => {
    let isValid = true;
    const updatedData = formData.map((item) => {
      const errors = {};
      if (item.isMandatory) {
        if (!item.username.trim()) {
          errors.username = 'Username is required';
          isValid = false;
        }
        if (item.roles.length === 0) {
          errors.roles = 'At least one role is required';
          isValid = false;
        }
      }
      return { ...item, errors };
    });
    setFormData(updatedData);
    return isValid;
  };

  const handleSubmit = () => {
    if (!validateForm()) {
      message.error('Please fill all required fields');
      return;
    }

    message.success('Form submitted!');
    alert('Submitted successfully!');
    console.log('Submitted Data:', formData.map(({ errors, ...rest }) => rest));
    onClose();
  };

  return (
    <Modal
      title="User Form"
      open
      onCancel={onClose}
      footer={
        <Space>
          <Button onClick={addNewEntry}>Add New</Button>
          <Button onClick={handleSubmit} type="primary">
            Submit
          </Button>
          <Button onClick={onClose} danger>
            Discard
          </Button>
        </Space>
      }
    >
      {formData.map((entry, index) => (
        <UserFormEntry
          key={index}
          index={index}
          entry={entry}
          onChange={updateEntry}
          rolesList={rolesList}
        />
      ))}
    </Modal>
  );
};

export default ModalForm;
