import React from 'react';
import AppContainer from './components/AppContainer';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';   // Important for Toast styles

function App() {
  return (
    <>
      <ToastContainer />
      <AppContainer />
    </>
  );
}

export default App;
