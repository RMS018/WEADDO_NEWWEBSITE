
import React from 'react';
import { FilmOverlay } from './components/Layout/FilmOverlay';
import { Hero } from './components/Scenes/01_Hero';
import { Chaos, BrokenWorkflow, TheBridge } from './components/Scenes/02_Problem';
import { BigPromise, HowItWorks, PressureTest, Constellation } from './components/Scenes/03_Solution';
import { Method, Industries, Proof, Finale, RecapMontage } from './components/Scenes/04_MethodProof';
import { Footer } from './components/Layout/Footer';
import { AssessmentProvider } from './components/Assessment/AssessmentContext';
import { AssessmentModal } from './components/Assessment/AssessmentModal';
import { RouterProvider, useRouter } from './components/Router/SimpleRouter';
import { HealthcarePage } from './components/Pages/HealthcarePage';
import { D2CPage } from './components/Pages/D2CPage';
import { B2BPage } from './components/Pages/B2BPage';
import { OmnichannelPage } from './components/Pages/OmnichannelPage';
import { EducationPage } from './components/Pages/EducationPage';
import { WomenChildCareCaseStudyPage } from './components/Pages/WomenChildCareCaseStudyPage';
import { BeautyBrandCXCaseStudyPage } from './components/Pages/BeautyBrandCXCaseStudyPage';
import { EyecareGrowthCaseStudyPage } from './components/Pages/EyecareGrowthCaseStudyPage';
import { MultiCityOncologyGrowthCaseStudyPage } from './components/Pages/MultiCityOncologyGrowthCaseStudyPage';
import { FiveHospitalBookingCaseStudyPage } from './components/Pages/FiveHospitalBookingCaseStudyPage';
import { AIHubPage } from './components/Pages/AIHubPage';
import { InsightsPage } from './components/Pages/InsightsPage';
import { AIModeProvider } from './components/AIMode/AIModeContext';
import { WeaddoAIChatMode } from './components/AIMode/WeaddoAIChatMode';

const PageContent = () => {
  const { route } = useRouter();

  if (route === '/industries/healthcare') {
    return <HealthcarePage />;
  }

  if (route === '/industries/d2c') {
    return <D2CPage />;
  }

  if (route === '/industries/b2b') {
    return <B2BPage />;
  }

  if (route === '/industries/omnichannel') {
    return <OmnichannelPage />;
  }

  if (route === '/industries/education') {
    return <EducationPage />;
  }

  if (route === '/case-studies/women-child-care-5x-acquisition') {
    return <WomenChildCareCaseStudyPage />;
  }

  if (route === '/case-studies/beauty-brand-cx-7x-engagement') {
    return <BeautyBrandCXCaseStudyPage />;
  }

  if (route === '/case-studies/eyecare-177-growth') {
    return <EyecareGrowthCaseStudyPage />;
  }

  if (route === '/case-studies/multi-city-oncology-4x-growth') {
    return <MultiCityOncologyGrowthCaseStudyPage />;
  }

  if (route === '/case-studies/5-hospital-booking-journey-5x-growth') {
    return <FiveHospitalBookingCaseStudyPage />;
  }

  if (route === '/ai-hub') {
    return <AIHubPage />;
  }

  if (route === '/insights') {
    return <InsightsPage />;
  }

  // Default Home Route
  return (
    <>
      {/* Introduction Sequence */}
      <Hero />
      <Chaos />
      <BrokenWorkflow />
      <TheBridge />
      
      {/* Solution Sequence */}
      <BigPromise />
      <HowItWorks />
      <PressureTest />
      <Constellation />
      
      {/* Evidence & Conclusion */}
      <Method />
      <Industries />
      <Proof />
      <RecapMontage />
      <Finale />
      
      <Footer />
    </>
  );
};

function App() {
  return (
    <AIModeProvider>
      <AssessmentProvider>
        <RouterProvider>
          <main className="w-full bg-[#F0F5FA] min-h-screen relative selection:bg-indigo-500 selection:text-white text-slate-900">
            <FilmOverlay />
            <AssessmentModal />
            <WeaddoAIChatMode />
            <PageContent />
          </main>
        </RouterProvider>
      </AssessmentProvider>
    </AIModeProvider>
  );
}

export default App;
