import React, { useState } from 'react';
import { Button } from 'antd';
import ModalForm from './components/ModalForm.jsx';

const App = () => {
  const [showModal, setShowModal] = useState(false);

  return (
    <div style={{ padding: 24 }}>
      <Button type="primary" onClick={() => setShowModal(true)}>
        Open Form Modal
      </Button>

      {showModal && <ModalForm onClose={() => setShowModal(false)} />}
    </div>
  );
};

export default App;
