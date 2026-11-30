"use client";

import React from 'react';
import { MotionConfig } from 'framer-motion';
import Nav from './components/navBar';
import Home from './sections/home.jsx';

function App() {
  return (
    <MotionConfig reducedMotion="user">
      <Nav/>
      <Home/>
    </MotionConfig>
  )
}

export default App
