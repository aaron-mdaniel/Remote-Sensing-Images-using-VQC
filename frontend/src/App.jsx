import React from 'react';
import Navbar from './components/Navbar';
import BackToTop from './components/BackToTop';
import HeroSection from './sections/HeroSection';
import OverviewSection from './sections/OverviewSection';
import DatasetSection from './sections/DatasetSection';
import ArchitectureSection from './sections/ArchitectureSection';
import QuantumCircuitSection from './sections/QuantumCircuitSection';
import ResultsSection from './sections/ResultsSection';
import ConfusionMatricesSection from './sections/ConfusionMatricesSection';
import DiscussionSection from './sections/DiscussionSection';
import TechStackSection from './sections/TechStackSection';
import ConclusionSection from './sections/ConclusionSection';
import TeamFooterSection from './sections/TeamFooterSection';

export default function App() {
  return (
    <>
      <Navbar />
      <main>
        <HeroSection />
        <OverviewSection />
        <DatasetSection />
        <ArchitectureSection />
        <QuantumCircuitSection />
        <ResultsSection />
        <ConfusionMatricesSection />
        <DiscussionSection />
        <TechStackSection />
        <ConclusionSection />
      </main>
      <TeamFooterSection />
      <BackToTop />
    </>
  );
}
