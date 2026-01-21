import React from 'react';

import logo from './assets/loader.gif';

export default function LoadingScreen() {
  return (
    <div className="loading-screen">
      <img
        src={logo}
        alt="Logo"
        className="loading-logo"
      />
    </div>
  );
}