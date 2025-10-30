import React from 'react';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { About } from './components/About';
import { Solutions } from './components/Solutions';
import { Impact } from './components/Impact';
import { CTA } from './components/CTA';
import { Footer } from './components/Footer';
import { MobileMenuProvider } from './context/MobileMenuContext';
import './App.css';

function App() {
  return (
    <MobileMenuProvider>
      <div className="App">
        <Header />
        <main>
          <Hero />
          <About />
          <Solutions />
          <Impact />
          <CTA />
        </main>
        <Footer />
      </div>
    </MobileMenuProvider>
  );
}

export default App;