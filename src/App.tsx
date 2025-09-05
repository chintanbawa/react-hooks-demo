import React from 'react';
import Counter from './components/CounterCB';
import Timer from './components/Timer';
import FocusInput from './components/FocusInput';

const App = () => {
  return (
    <div>
      <Counter />
      -------------
      <Timer />
      -------------
      <FocusInput />
    </div>
  );
};

export default App;
