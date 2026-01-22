import React from 'react';
import { useProgress } from '@react-three/drei';
import logo from './assets/loader.gif';
import './App.css'

export default function LoadingScreen() {
  const { active, progress } = useProgress();

  if (!active) return null;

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