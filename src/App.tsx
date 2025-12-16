import React, { useState } from 'react';
import './App.css';
import TaskContext from './contexts/TaskContext';
import IndexPage from './pages/IndexPage';

function App() {
  const [task, setTask] = useState('');
  return (
    <div className="App">
      <TaskContext.Provider value={{task, setTask}}>
        <IndexPage />
      </TaskContext.Provider>
    </div>
  );
}

export default App;
