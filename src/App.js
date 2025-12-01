
import React from 'react';
import UsersList from './features/users/UsersList';
import './App.css';

function App() {
  return (
    <div className="app-wrapper">
      <main className="container">
        <h1 className="title">Assignment: Fetch Users (Redux Async Thunk)</h1>
        <p className="subtitle">Using Redux Toolkit's createAsyncThunk</p>

        <UsersList />
      </main>
    </div>
  );
}

export default App;
