import React from 'react';
import './App.css';
import Greeting from './components/Greeting';
import Counter from './components/counter';

function App() {
  return (
    <div className="App" style={{ padding: 20 }}>
      <h1>Mon App Finale</h1>
      <Greeting name="Momo" />
      <hr />
      <Counter />
    </div>
  );
}

export default App;
