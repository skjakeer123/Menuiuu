import React, { useState, useEffect, useRef } from 'react';
// Mock Data for policies (Expanded to include at least 5 for each type)
const policiesData = [
  // Health Policies (5 total)
  {
    id: 'health-cocure',
    type: 'Health',
    company: 'Cocure Insurance',
    name: 'Cocure Health Plan',
    shortDescription: 'Comprehensive health coverage for individuals and families.',
    priceRange: '5,000 - 20,000 / year',
    benefits: [
      'Cashless hospitalization across 10,000+ hospitals.',
      'Pre & post hospitalization expenses covered.',
      'No-claim bonus up to 50% for claim-free years.',
      'Maternity benefits after 2-year waiting period.',
      'Free annual health check-ups.',
    ],
    exclusions: [
      'Pre-existing diseases for the first 3 years.',
      'Treatment of HIV/AIDS.',
      'Injuries from hazardous activities.',
      'Cosmetic treatments and dental procedures.',
    ],
    eligibility: [
      'Age: 18-65 years.',
      'Renewable up to 80 years.',
      'Individual and Family Floater options.',
    ],
    rating: 4.5,
    reviewsCount: 1200
  },
  {
    id: 'health-primecare',
    type: 'Health',
    company: 'PrimeCare Health',
    name: 'PrimeCare Family Floater',
    shortDescription: 'Flexible health plan covering entire family under one policy.',
    priceRange: '8,000 - 30,000 / year',
    benefits: [
        'Coverage for self, spouse, children, and parents.',
        'No medical check-up required for young applicants.',
        'Daily hospital cash benefit.',
        'Alternative treatment coverage (AYUSH).',
    ],
    exclusions: [
        'First 30 days waiting period for non-accidental claims.',
        'Specific diseases waiting period (e.g., hernia, cataracts).',
    ],
    eligibility: [
        'Family members within specified age limits.',
    ],
    rating: 4.4,
    reviewsCount: 800
  },
  {
    id: 'health-medishield',
    type: 'Health',
    company: 'MediShield Plus',
    name: 'MediShield Platinum',
    shortDescription: 'Premium health insurance with international coverage options.',
    priceRange: '15,000 - 50,000 / year',
    benefits: [
      'International emergency medical assistance.',
      'Annual health check-ups and wellness programs.',
      'Critical illness cover with lump sum payout.',
      'Option for no-claim bonus protection.',
      'Dental and optical benefits.',
    ],
    exclusions: [
      'Self-inflicted injuries.',
      'War and nuclear perils.',
      'Hazardous sports injuries.',
    ],
    eligibility: [
      'Age: 0-70 years (children covered from 90 days).',
      'Lifelong renewability.',
    ],
    rating: 4.8,
    reviewsCount: 650
  },
  {
    id: 'health-guardian',
    type: 'Health',
    company: 'Guardian Health',
    name: 'Guardian Family Care',
    shortDescription: 'Affordable family health plan with extensive network.',
    priceRange: '7,000 - 25,000 / year',
    benefits: [
      'Cashless treatment in over 8,000 hospitals.',
      'Free second opinion for critical illnesses.',
      'Room rent waiver up to certain limits.',
      'Domiciliary hospitalization cover.',
    ],
    exclusions: [
      'Alcohol/drug-related conditions.',
      'Adventure sports injuries.',
      'Obesity and weight control treatments.',
    ],
    eligibility: [
      'Age: 18-60 years for adults, 3 months-25 years for children.',
      'Renewal up to 75 years.',
    ],
    rating: 4.2,
    reviewsCount: 1050
  },
  {
    id: 'health-star',
    type: 'Health',
    company: 'Star Health',
    name: 'Star Comprehensive Plan',
    shortDescription: 'Wide coverage with add-on benefits for complete health protection.',
    priceRange: '6,000 - 22,000 / year',
    benefits: [
      'Automatic restoration of sum insured.',
      'Delivery expenses (normal and caesarean).',
      'Organ donor expenses.',
      'Ambulance charges covered.',
    ],
    exclusions: [
      'External congenital anomalies.',
      'Sexually transmitted diseases.',
      'Sterility and infertility treatments.',
    ],
    eligibility: [
      'Age: 18-65 years (individual), 91 days-25 years (children).',
      'Lifelong renewal option.',
    ],
    rating: 4.6,
    reviewsCount: 1500
  },
  // Term Policies (5 total)
  {
    id: 'term-lifeshield',
    type: 'Term',
    company: 'Life Shield Insurance',
    name: 'Life Shield Term Plan',
    shortDescription: 'Financial security for your loved ones up to age 65.',
    priceRange: '10,000 - 30,000 / year',
    benefits: [
      'High sum assured at affordable premiums.',
      'Death benefit paid as lump sum.',
      'Critical illness rider available.',
      'Accidental death benefit rider.',
      'Tax benefits under Section 80C and 10(10D).',
    ],
    exclusions: [
      'Suicide within the first 12 months.',
      'Fraudulent claims.',
    ],
    eligibility: [
      'Age: 18-60 years.',
      'Policy term up to 65 years of age.',
    ],
    rating: 4.7,
    reviewsCount: 950
  },
  {
    id: 'term-familysecure',
    type: 'Term',
    company: 'SecureLife Solutions',
    name: 'Family Secure Term Plan',
    shortDescription: 'Ensures long-term financial stability for your family.',
    priceRange: '12,000 - 40,000 / year',
    benefits: [
      'Flexible premium payment options.',
      'Increased cover at key life stages (marriage, childbirth).',
      'Option to receive maturity benefit (Return of Premium).',
      'Terminal illness benefit.',
    ],
    exclusions: [
      'Self-inflicted injury.',
      'Participation in criminal activities.',
    ],
    eligibility: [
      'Age: 20-55 years.',
      'Policy term up to 75 years.',
    ],
    rating: 4.6,
    reviewsCount: 1100
  },
  {
    id: 'term-futureprotect',
    type: 'Term',
    company: 'FutureProtect Life',
    name: 'FutureProtect Income Plan',
    shortDescription: 'Provides regular income to your family in your absence.',
    priceRange: '8,000 - 28,000 / year',
    benefits: [
      'Monthly income payout to beneficiaries.',
      'Increasing income option to beat inflation.',
      'Waiver of premium on disability.',
      'Accelerated death benefit.',
    ],
    exclusions: [
      'Acts of terrorism (specific conditions apply).',
      'Consumption of illegal drugs.',
    ],
    eligibility: [
      'Age: 21-50 years.',
      'Policy term: 10-40 years.',
    ],
    rating: 4.5,
    reviewsCount: 720
  },
  {
    id: 'term-digitalsecure',
    type: 'Term',
    company: 'Digital Secure Insurance',
    name: 'Digital Term Assurance',
    shortDescription: 'Online-only term plan with competitive rates and easy application.',
    priceRange: '7,000 - 25,000 / year',
    benefits: [
      'Simplified underwriting process.',
      'Option to customize sum assured.',
      'Paperless application process.',
      'Claim assistance 24/7 online.',
    ],
    exclusions: [
      'Hazardous occupation related death.',
      'Pre-existing critical illnesses (declaration required).',
    ],
    eligibility: [
      'Age: 18-58 years.',
      'Policy term up to 85 years.',
    ],
    rating: 4.3,
    reviewsCount: 1800
  },
  {
    id: 'term-maxshield',
    type: 'Term',
    company: 'MaxShield Life',
    name: 'MaxShield Cover Plus',
    shortDescription: 'High coverage term plan with return of premium at maturity.',
    priceRange: '15,000 - 50,000 / year',
    benefits: [
      'Return of premium paid if policyholder survives term.',
      'Enhanced cover for accidental death.',
      'Tax-free maturity benefit.',
      'Guaranteed additions for long-term policies.',
    ],
    exclusions: [
      'Death during military service (specific clauses).',
      'Participation in riots or civil commotion.',
    ],
    eligibility: [
      'Age: 25-60 years.',
      'Policy term: 15-30 years.',
    ],
    rating: 4.9,
    reviewsCount: 1300
  },
  // Motor Policies (5 total)
  {
    id: 'motor-driveprotect',
    type: 'Motor',
    company: 'DriveProtect Insurance',
    name: 'DriveProtect Comprehensive',
    shortDescription: 'All-round protection for your car against damage and theft.',
    priceRange: '3,000 - 15,000 / year',
    benefits: [
      'Damage to own vehicle covered.',
      'Third-party liability cover.',
      'Personal accident cover for owner-driver.',
      '24/7 roadside assistance.',
      'Cashless garage network.',
    ],
    exclusions: [
      'Wear and tear.',
      'Driving without a valid license.',
      'Damage due to war or nuclear risk.',
    ],
    eligibility: [
      'Valid driving license required.',
      'Vehicle registration required.',
    ],
    rating: 4.3,
    reviewsCount: 2500
  },
  {
    id: 'motor-two-wheeler',
    type: 'Motor',
    company: 'SpeedSafe Insurance',
    name: 'Two-Wheeler Protect',
    shortDescription: 'Essential insurance for your motorcycle or scooter.',
    priceRange: '1,500 - 5,000 / year',
    benefits: [
      'Mandatory third-party liability cover.',
      'Own damage cover for accidents and natural calamities.',
      'Theft protection.',
      'Personal accident cover for owner-driver.',
    ],
    exclusions: [
      'Consequential loss.',
      'Mechanical or electrical breakdown.',
      'Driving under influence of alcohol/drugs.',
    ],
    eligibility: [
      'Valid driving license.',
      'Valid vehicle registration.',
    ],
    rating: 4.1,
    reviewsCount: 1500
  },
  {
    id: 'motor-roadguard',
    type: 'Motor',
    company: 'RoadGuard General',
    name: 'RoadGuard Car Shield',
    shortDescription: 'Extensive car insurance with zero depreciation add-on.',
    priceRange: '4,000 - 18,000 / year',
    benefits: [
      'Zero depreciation cover (bumper-to-bumper).',
      'No-claim bonus protection.',
      'Engine protector add-on.',
      'Key replacement cover.',
    ],
    exclusions: [
      'General aging and wear and tear.',
      'Electrical/mechanical breakdown.',
      'Driving for illegal purposes.',
    ],
    eligibility: [
      'Private cars, up to 5 years old for zero depreciation.',
      'Valid vehicle documents.',
    ],
    rating: 4.6,
    reviewsCount: 1900
  },
  {
    id: 'motor-autocare',
    type: 'Motor',
    company: 'AutoCare Insurance',
    name: 'AutoCare Supreme',
    shortDescription: 'Premium motor insurance with personalized services.',
    priceRange: '5,000 - 25,000 / year',
    benefits: [
      'Customizable add-ons (tyre protect, return to invoice).',
      'Dedicated claim manager.',
      'Hybrid/electric vehicle specific coverage.',
      'Daily car allowance during repairs.',
    ],
    exclusions: [
      'Consequential damages.',
      'Loss due to war or invasion.',
      'Driving without a valid PUC certificate.',
    ],
    eligibility: [
      'All types of registered private vehicles.',
      'Regular maintenance records.',
    ],
    rating: 4.7,
    reviewsCount: 1100
  },
  {
    id: 'motor-speedster',
    type: 'Motor',
    company: 'Speedster Insurance',
    name: 'Speedster Bike Shield',
    shortDescription: 'Specialized insurance for high-performance motorcycles.',
    priceRange: '2,500 - 10,000 / year',
    benefits: [
      'Protection against theft and total loss.',
      'Riding gear cover add-on.',
      'Pillion rider personal accident cover.',
      'Instant policy issuance online.',
    ],
    exclusions: [
      'Damage due to racing or rallies.',
      'Modifications not endorsed on RC.',
      'Overloading the vehicle.',
    ],
    eligibility: [
      'All registered two-wheelers.',
      'Compliance with RTO rules.',
    ],
    rating: 4.2,
    reviewsCount: 850
  }
];
// TopBar Component - Displays header, back button, title, and utility icons
const TopBar = ({ showBackButton, onBackClick, title, showAuthButtons, isChatScreen, isChatSidebarOpen, onToggleChatSidebar, onLoginClick, onSignUpClick, onMenuClick, isShowingComparisonScreen }) => {
  return (
    <div className={`fixed top-0 left-0 right-0 p-4 bg-white shadow-sm text-sm text-gray-700 flex items-center z-10 w-full rounded-b-xl`}>
      {/* Left section: Hamburger for chat, or Back for other screens */}
      <div className="flex items-center">
        {isChatScreen ? (
          <button onClick={onToggleChatSidebar} className="p-1 mr-2 text-gray-600 hover:bg-gray-200 rounded-full transition-colors duration-200">
            {/* Hamburger Icon */}
            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          </button>
        ) : (
          showBackButton && (
            <button onClick={onBackClick} className="p-1 mr-2 text-gray-600 hover:bg-gray-200 rounded-full transition-colors duration-200">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
              </svg>
            </button>
          )
        )}
        {/* Conditional Back button for Chat screen when sidebar is CLOSED */}
        {isChatScreen && !isChatSidebarOpen && showBackButton && (
          <button onClick={onBackClick} className="p-1 mr-2 text-gray-600 hover:bg-gray-200 rounded-full transition-colors duration-200">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
              </svg>
          </button>
        )}
        {/* Branding/Title - always aligns with the visible elements on the left */}
        <div className={`flex items-baseline`}>
          {isChatScreen ? (
            <>
              <h1 className="text-xl font-bold text-blue-600">✓ PolicyAdvise</h1>
              <span className="text-xs text-gray-500 ml-1">2.5 Flash</span>
            </>
          ) : (
            title ? (
              <span className="text-base font-medium text-gray-800 flex-grow">{title}</span>
            ) : (
              <h1 className="text-xl font-bold text-blue-600">✓ PolicyAdvise</h1>
            )
          )}
        </div>
      </div>
      {/* Right section: Auth Buttons (only on home) and Menu Button (only on chat screen) */}
      <div className="flex items-center space-x-2 ml-auto">
        {showAuthButtons && (
          <>
            <button
              onClick={onLoginClick}
              className="px-4 py-2 text-blue-600 border border-blue-600 rounded-lg hover:bg-blue-50 transition-colors duration-200 text-sm font-medium"
            >
              Log In
            </button>
            <button
              onClick={onSignUpClick}
              className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors duration-200 text-sm font-medium"
            >
              Sign Up
            </button>
          </>
        )}
        {isChatScreen && ( // Menu button only on chat screen
          <button
            onClick={onMenuClick}
            className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors duration-200 text-sm font-medium ml-2"
          >
            Menu
          </button>
        )}
      </div>
    </div>
  );
};
// ScreenWrapper Component - Provides consistent padding and centering for screens
const ScreenWrapper = ({ children, isCentered = false, maxWidthClass = 'max-w-md', backgroundColor = 'bg-white' }) => (
  <div className={`flex flex-col flex-grow w-full rounded-xl shadow-lg border border-gray-200 p-6 sm:p-8 ${maxWidthClass} mx-auto ${isCentered ? 'justify-center items-center' : ''} ${backgroundColor}`}>
    {children}
  </div>
);
// HomeScreen Component - The main landing page resembling a typical insurance website homepage
const HomeScreen = ({ onGetPlansClick }) => {
  return (
    <div className="flex flex-col h-full bg-white w-full max-w-5xl mx-auto rounded-xl shadow-lg border border-gray-200 overflow-y-auto">
      {/* Hero Section */}
      <div className="bg-gradient-to-r from-cyan-600 to-cyan-800 text-white p-8 sm:p-12 rounded-t-xl text-center">
        <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4 leading-tight">
          Your Journey to the <br className="sm:hidden"/>Right Insurance Starts Here
        </h1>
        <p className="text-base sm:text-lg mb-6 max-w-2xl mx-auto">
          Unbiased advice, tailored plans, and easy comparisons for all your insurance needs.
        </p>
      </div>
      {/* New Section: Why Insurance Matters */}
      <div className="p-6 sm:p-8">
        <h2 className="text-2xl sm:text-3xl font-semibold text-gray-800 mb-6 text-center">Why Insurance Matters</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-center max-w-4xl mx-auto">
          <div className="p-4 bg-gray-100 rounded-xl shadow-md">
            <h3 className="font-semibold text-xl mb-2 text-blue-700">Financial Security</h3>
            <p className="text-gray-700 text-base">
              Insurance provides a safety net, protecting you and your loved ones from unforeseen financial burdens due to illness, accidents, or other unfortunate events.
            </p>
          </div>
          <div className="p-4 bg-gray-100 rounded-xl shadow-md">
            <h3 className="font-semibold text-xl mb-2 text-green-700">Peace of Mind</h3>
            <p className="text-gray-700 text-base">
              Knowing you're covered allows you to live without constant worry about potential risks, fostering a sense of security and well-being.
            </p>
          </div>
          <div className="p-4 bg-gray-100 rounded-xl shadow-md">
            <h3 className="font-semibold text-xl mb-2 text-purple-700">Asset Protection</h3>
            <p className="text-gray-700 text-base">
              From your car to your home, insurance helps safeguard your valuable assets against damage, theft, and other risks, ensuring you don't lose everything.
            </p>
          </div>
          <div className="p-4 bg-gray-100 rounded-xl shadow-md">
            <h3 className="font-semibold text-xl mb-2 text-red-700">Fulfilling Legal Requirements</h3>
            <p className="text-gray-700 text-base">
              Many types of insurance, like motor insurance, are legally mandated, ensuring you comply with regulations and avoid penalties while being protected.
            </p>
          </div>
        </div>
      </div>
      {/* "Get Plans" button */}
      <div className="p-6 sm:p-8 text-center bg-gray-50 mt-8 mb-8 rounded-xl shadow-inner border border-gray-100">
        <button
          onClick={onGetPlansClick}
          className={`font-bold py-3 px-8 rounded-full shadow-lg transition duration-300 ease-in-out transform hover:scale-105 focus:outline-none focus:ring-4
            bg-blue-600 hover:bg-blue-700 text-white focus:ring-blue-300`}
        >
          Next
        </button>
      </div>
      {/* Why Choose PolicyAdvise Section */}
      <div className="bg-blue-50 p-6 sm:p-8 mt-8 rounded-b-xl">
        <h2 className="text-2xl sm:text-3xl font-semibold text-gray-800 mb-6 text-center">Why Choose PolicyAdvise?</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-center">
          <div className="p-4 bg-white rounded-xl shadow-md">
            <h3 className="font-semibold text-lg mb-2">Unbiased Advice</h3>
            <p className="text-gray-600 text-sm">We provide impartial insights, helping you choose without pressure.</p>
          </div>
          <div className="p-4 bg-white rounded-xl shadow-md">
            <h3 className="font-semibold text-lg mb-2">Easy Comparison</h3>
            <p className="text-gray-600 text-sm">Compare policies from top insurers side-by-side with ease.</p>
          </div>
          <div className="p-4 bg-white rounded-xl shadow-md">
            <h3 className="font-semibold text-lg mb-2">Personalized Plans</h3>
            <p className="text-gray-600 text-sm">Find plans tailored exactly to your unique needs and budget.</p>
          </div>
        </div>
      </div>
      {/* Footer */}
      <footer className="bg-gray-800 text-white p-6 mt-8 rounded-b-xl text-center">
        <p className="text-sm">&copy; {new Date().getFullYear()} PolicyAdvise. All rights reserved.</p>
        <div className="flex justify-center space-x-4 mt-2 text-sm">
          <span className="hover:underline cursor-pointer" onClick={() => {}}>About Us</span>
          <span className="hover:underline cursor-pointer" onClick={() => {}}>Contact</span>
          <span className="hover:underline cursor-pointer" onClick={() => {}}>Privacy Policy</span>
        </div>
      </footer>
    </div>
  );
};
// SelectionScreen Component - New intermediate screen for Policy Type and Budget selection
const SelectionScreen = ({ 
  onSelectPolicyType, 
  selectedPolicyType, 
  onSelectBudget, 
  selectedBudget, 
  onBack, 
  onGetPlans,
  isMenuMode,
  onCancelMenuMode,
  showPolicyListing,
  scrollToPolicyListing,
  policiesToCompare
}) => {
  // Derive dynamic values from selectedBudget
  const ensureAmount = selectedBudget ? (parseInt(selectedBudget) * 100).toLocaleString('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 }) : '5,00,000';
  const monthlyPremium = selectedBudget ? (parseInt(selectedBudget) / 12).toLocaleString('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 }) : '417';
  const totalCoverAmount = selectedBudget ? (parseInt(selectedBudget) * 1000).toLocaleString('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 }) : '50,00,000';
  
  // Scroll to policy listing when component mounts if requested
  useEffect(() => {
    if (scrollToPolicyListing && showPolicyListing) {
      const timer = setTimeout(() => {
        const element = document.getElementById('policy-listing-section');
        if (element) {
          element.scrollIntoView({ behavior: 'smooth' });
        }
      }, 100);
      return () => clearTimeout(timer);
    }
  }, [scrollToPolicyListing, showPolicyListing]);
  
  return (
    <div className="flex flex-col h-full bg-white w-full max-w-5xl mx-auto rounded-xl shadow-lg border border-gray-200 overflow-y-auto">
      {/* Floating Cancel Button - only shown in menu mode */}
      {isMenuMode && (
        <button
          onClick={onCancelMenuMode}
          className="fixed top-4 right-4 z-50 p-2 bg-white rounded-full shadow-md hover:bg-gray-100 transition-colors duration-200"
          title="Cancel"
        >
          <svg className="w-6 h-6 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>
      )}
      
      <div className="p-6 sm:p-8">
        <h2 className="text-2xl sm:text-3xl font-semibold text-gray-800 mb-6 text-center">
          Customize Your Plan
        </h2>
        
        {/* Show policy count when in menu mode */}
        {isMenuMode && policiesToCompare.length > 0 && (
          <p className="text-center text-gray-600 mb-4">
            {policiesToCompare.length} policy(s) selected.
          </p>
        )}
        
        {/* Adjusted button sizes here */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-2">
          {['Health', 'Term', 'Motor'].map((type) => (
            <button
              key={type}
              onClick={() => onSelectPolicyType(type)}
              className={`flex flex-col items-center p-3 rounded-xl shadow-md transition duration-300 ease-in-out transform hover:-translate-y-1 focus:outline-none focus:ring-2
                ${selectedPolicyType === type
                  ? 'bg-yellow-400 border-yellow-500 text-yellow-900 shadow-lg ring-yellow-300'
                  : 'bg-gray-100 hover:bg-gray-200 text-gray-800 focus:ring-blue-400'
                }`}
            >
              {type === 'Health' && (
                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-blue-600 mb-1" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                </svg>
              )}
              {type === 'Term' && (
                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-green-600 mb-1" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3-.895 3-2-1.343-2-3-2zM12 14c-1.657 0-3 .895-3 2s1.343 2 3 2 3-.895 3-2-1.343-2-3-2z" />
                  <path strokeLinecap="round" strokeLinejoin="round" d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
                </svg>
              )}
              {type === 'Motor' && (
                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-red-600 mb-1" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M3 4a1 1 0 011-1h16a1 1 0 011 1v2.586a1 1 0 01-.293.707l-6.414 6.414a1 1 0 00-.293.707V17l-4 4v-6.586a1 1 0 00-.293-.707L3.293 7.293A1 1 0 013 6.586V4z" />
                </svg>
              )}
              <span className="text-base font-semibold text-gray-800">{type}</span>
            </button>
          ))}
        </div>
      </div>
      
      {/* Budget Selection Section */}
      <div className="p-6 sm:p-8 text-center bg-gray-50 mt-8 mb-8 rounded-xl shadow-inner border border-gray-100">
        <h2 className="text-2xl sm:text-3xl font-semibold text-gray-800 mb-6">Select Your Budget</h2>
        <div className="max-w-lg mx-auto">
          <p className="text-xl font-bold text-gray-800 mb-4">{parseInt(selectedBudget).toLocaleString('en-IN') || '5,000'}</p>
          <input
            type="range"
            min="5000"
            max="50000"
            step="5000"
            value={selectedBudget || 5000}
            onChange={(e) => onSelectBudget(e.target.value)}
            className={`w-full h-2 rounded-lg appearance-none cursor-pointer bg-blue-400`}
            style={{ '--thumb-color': '#3B82F6' }}
          />
          <div className="flex justify-between text-sm text-gray-600 mt-2">
            <span>5,000</span>
            <span>50,000</span>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mt-8 text-gray-800">
            <div className="p-3 bg-white rounded-xl shadow-sm border border-gray-200">
              <p className="font-semibold text-sm">Ensure</p>
              <p className="text-lg font-bold text-blue-600">{ensureAmount}</p>
            </div>
            <div className="p-3 bg-white rounded-xl shadow-sm border border-gray-200">
              <p className="font-semibold text-sm">Monthly</p>
              <p className="text-lg font-bold text-blue-600">{monthlyPremium}</p>
            </div>
            <div className="p-3 bg-white rounded-xl shadow-sm border border-gray-200">
              <p className="font-semibold text-sm">Total Cover</p>
              <p className="text-lg font-bold text-blue-600">{totalCoverAmount}</p>
            </div>
          </div>
        </div>
      </div>
      
      {/* Modified button section */}
      <div className="p-6 sm:p-8 border-t border-gray-200 flex justify-center rounded-b-xl">
        <button
          onClick={onGetPlans}
          disabled={!selectedPolicyType || !selectedBudget}
          className={`font-bold py-2 px-6 rounded-xl shadow-lg transition duration-300 ease-in-out transform hover:scale-105 focus:outline-none focus:ring-4
            ${selectedPolicyType && selectedBudget ? 'bg-blue-600 hover:bg-blue-700 text-white focus:ring-blue-300' : 'bg-gray-300 text-gray-500 cursor-not-allowed'}`}
        >
          Get Plans
        </button>
      </div>
    </div>
  );
};
// SignUpScreen Component - User registration page
const SignUpScreen = ({ onBack, onLoginClick }) => (
  <ScreenWrapper>
    <div className="w-full flex items-center mb-8">
      {/* Back button specific to this screen */}
      <button onClick={onBack} className="p-2 mr-4 text-gray-600 hover:bg-gray-200 rounded-full transition-colors duration-200">
        <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
        </svg>
      </button>
      <h1 className="text-3xl sm:text-4xl font-semibold text-gray-800 text-center flex-grow">
        Sign Up
      </h1>
    </div>
    <div className="flex flex-col items-center flex-grow justify-center w-full space-y-4">
      {/* Input for Name */}
      <input
        type="text"
        placeholder="Name"
        className="w-full max-w-xs p-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-400 font-inter"
      />
      {/* Input for Password */}
      <input
        type="password"
        placeholder="Password"
        className="w-full max-w-xs p-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-400 font-inter"
      />
      {/* Forgot Password link */}
      <a href="javascript:void(0)" className="text-blue-600 text-sm hover:underline self-end max-w-xs w-full text-right font-inter">
        Forgot Password?
      </a>
    </div>
    <div className="w-full max-w-xs flex flex-col items-center mt-8">
      <button
        className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 px-8 rounded-xl shadow-lg transition duration-300 ease-in-out transform hover:scale-105 focus:outline-none focus:ring-4 focus:ring-blue-300 w-full mb-4"
      >
        Sign Up
      </button>
      <button
        onClick={onLoginClick}
        className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 px-8 rounded-xl shadow-lg transition duration-300 ease-in-out transform hover:scale-105 focus:outline-none focus:ring-4 focus:ring-blue-300 w-full"
      >
        Log in
      </button>
    </div>
  </ScreenWrapper>
);
// LoginScreen Component - User login page
const LoginScreen = ({ onBack, onSignUpClick }) => (
  <ScreenWrapper>
    <div className="w-full flex items-center mb-8">
      {/* Back button specific to this screen */}
      <button onClick={onBack} className="p-2 mr-4 text-gray-600 hover:bg-gray-200 rounded-full transition-colors duration-200">
        <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
        </svg>
      </button>
      <h1 className="text-3xl sm:text-4xl font-semibold text-gray-800 text-center flex-grow">
        Log In
      </h1>
    </div>
    <div className="flex flex-col items-center flex-grow justify-center w-full space-y-4">
      {/* Input for Email */}
      <input
        type="email"
        placeholder="Email"
        className="w-full max-w-xs p-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-400 font-inter"
      />
      {/* Input for Password */}
      <input
        type="password"
        placeholder="Password"
        className="w-full max-w-xs p-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-400 font-inter"
      />
      {/* Forgot Password link */}
      <a href="javascript:void(0)" className="text-blue-600 text-sm hover:underline self-end max-w-xs w-full text-right font-inter">
        Forgot Password?
      </a>
    </div>
    <div className="w-full max-w-xs flex flex-col items-center mt-8">
      <button
        className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 px-8 rounded-xl shadow-lg transition duration-300 ease-in-out transform hover:scale-105 focus:outline-none focus:ring-4 focus:ring-blue-300 w-full mb-4"
      >
        Log In
      </button>
      <button
        onClick={onSignUpClick}
        className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 px-8 rounded-xl shadow-lg transition duration-300 ease-in-out transform hover:scale-105 focus:outline-none focus:ring-4 focus:ring-blue-300 w-full"
      >
        Sign Up
      </button>
    </div>
  </ScreenWrapper>
);
// ChatHistorySidebar Component - Displays only the 'New Chat' option and a close button
const ChatHistorySidebar = ({ isOpen, onNewChat, onToggleChatSidebar }) => {
  return (
    <div className={`fixed inset-y-0 left-0 w-64 bg-white shadow-xl z-20 flex flex-col rounded-r-xl border-r border-gray-200 transition-transform duration-300 ease-in-out ${isOpen ? 'translate-x-0' : '-translate-x-full'}`}>
      <div className="p-4 border-b border-gray-200 flex justify-between items-center">
        <div className="flex items-baseline">
          <h2 className="text-2xl font-bold text-blue-600">✓ PolicyAdvise</h2>
          <span className="text-xs text-gray-500 ml-1">2.5 Flash</span>
        </div>
        <button onClick={onToggleChatSidebar} className="p-1 text-gray-600 hover:bg-gray-200 rounded-full transition-colors duration-200">
          {/* Close Icon (X) */}
          <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>
      </div>
      <div className="p-4 flex-grow overflow-y-auto">
        <button
          onClick={onNewChat}
          className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded-xl shadow-md mb-4 transition duration-200"
        >
          + New chat
        </button>
      </div>
    </div>
  );
};
// PolicyCard Component - Reusable component for displaying individual policy summaries
const PolicyCard = ({ policy, onViewDetails, onCompareClick, isSelectedForComparison, disableCompareButton }) => (
  <div className={`bg-white rounded-xl shadow-md p-3 border ${isSelectedForComparison ? 'border-orange-400 ring-2 ring-orange-200' : 'border-gray-200'} hover:shadow-lg transition-shadow duration-200`}>
    {/* Main content with dynamic right alignment */}
    <div className="flex justify-between items-start">
      {/* Left side - Policy details */}
      <div className="flex-1 pr-6">
        <h2 className="text-lg font-semibold text-gray-800 mb-1">{policy.name}</h2>
        <p className="text-gray-600 text-sm mb-1">{policy.company}</p>
        <p className="text-gray-600 text-sm">{policy.shortDescription}</p>
      </div>
      
      {/* Right side - Price and reviews moved more to the left */}
      <div className="flex flex-col items-end text-right min-w-[90px] ml-4">
        <div className="text-sm text-gray-700 mb-2">
          <div className="font-medium">Price: {policy.priceRange}</div>
        </div>
        <div className="flex flex-col items-end">
          <div className="text-sm text-yellow-500 mb-1">
            {'★'.repeat(Math.floor(policy.rating))}
            {policy.rating % 1 !== 0 && '★'}
          </div>
          <div className="text-xs text-gray-600">({policy.reviewsCount} reviews)</div>
        </div>
      </div>
    </div>
    
    {/* Centered action buttons */}
    <div className="flex justify-center space-x-3 mt-4">
      <button
        onClick={() => onViewDetails(policy.id)}
        className="bg-blue-100 text-blue-700 py-2 px-4 rounded-lg hover:bg-blue-200 transition-colors duration-200 text-sm font-medium"
      >
        View Details
      </button>
      <button
        onClick={() => onCompareClick(policy)}
        disabled={disableCompareButton && !isSelectedForComparison}
        className={`py-2 px-4 rounded-lg transition-colors duration-200 text-sm font-medium
          ${isSelectedForComparison
            ? 'bg-orange-500 text-white hover:bg-orange-600 shadow-md'
            : disableCompareButton && !isSelectedForComparison
              ? 'bg-gray-300 text-gray-500 cursor-not-allowed'
              : 'bg-green-100 text-green-700 hover:bg-green-200'
          }`}
      >
        {isSelectedForComparison ? 'Selected' : 'Compare'}
      </button>
    </div>
  </div>
);
// PolicyListingScreen Component - Displays a list of recommended policy options
const PolicyListingScreen = React.forwardRef(({ 
  onBack, 
  onViewDetails, 
  policyType, 
  onSelectPolicyType, 
  showCancelButton, 
  onCancel, 
  onUploadDocument, 
  onCompareClick, 
  comparisonFeedback, 
  policiesToCompare, 
  onClearComparison, 
  onInitiateSelectedComparison 
}, ref) => {
    // State for sorting options
    const [sortOption, setSortOption] = useState('rating-high');
    
    // Filter policies based on the policyType prop
    const filteredPolicies = policiesData.filter(policy => policy.type === policyType);
    
    // Sort policies based on selected sort option
    const sortedPolicies = [...filteredPolicies].sort((a, b) => {
        switch(sortOption) {
            case 'price-low':
                // Extract minimum price from priceRange string and compare
                const aMinPrice = parseInt(a.priceRange.split('-')[0].replace(/[^\d]/g, ''));
                const bMinPrice = parseInt(b.priceRange.split('-')[0].replace(/[^\d]/g, ''));
                return aMinPrice - bMinPrice;
            case 'price-high':
                const aMaxPrice = parseInt(a.priceRange.split('-')[1].replace(/[^\d]/g, ''));
                const bMaxPrice = parseInt(b.priceRange.split('-')[1].replace(/[^\d]/g, ''));
                return bMaxPrice - aMaxPrice;
            case 'rating-low':
                return a.rating - b.rating;
            case 'rating-high':
            default:
                return b.rating - a.rating;
        }
    });
    
    // Construct a dynamic title based on policyType
    const screenTitle = policyType ? `${policyType} Plans` : 'All Recommended Plans'; // Fallback for safety
    
    // Determine if compare buttons should be disabled
    const disableOtherCompareButtons = policiesToCompare.length >= 3;
    
    return (
        <div ref={ref} id="policy-listing-section" className="flex flex-col h-full bg-gray-50 w-full max-w-5xl mx-auto rounded-xl shadow-lg border border-gray-200 overflow-y-auto mt-8">
            <div className="flex-grow p-6 sm:p-8">
                <div className="flex flex-col sm:flex-row justify-between items-center mb-6">
                    <h1 className="text-3xl sm:text-4xl font-semibold text-gray-800 mb-4 sm:mb-0">
                        {screenTitle} {/* Dynamic title */}
                    </h1>
                    
                    {/* Sorting Options */}
                    <div className="flex items-center space-x-2">
                        <span className="text-gray-700 font-medium">Sort by:</span>
                        <select 
                            value={sortOption} 
                            onChange={(e) => setSortOption(e.target.value)}
                            className="px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
                        >
                            <option value="rating-high">Rating (High to Low)</option>
                            <option value="rating-low">Rating (Low to High)</option>
                            <option value="price-low">Price (Low to High)</option>
                            <option value="price-high">Price (High to Low)</option>
                        </select>
                    </div>
                </div>
                
                {comparisonFeedback && (
                    <div className="mb-6 p-3 bg-blue-100 text-blue-800 rounded-lg text-center font-medium flex justify-between items-center">
                        <span>{comparisonFeedback}</span>
                        {policiesToCompare.length > 0 && ( // Show clear button only if at least one policy is selected
                            <button
                                onClick={onClearComparison}
                                className="ml-4 px-3 py-1 bg-gray-200 text-gray-700 text-sm rounded-md hover:bg-gray-300 transition-colors duration-200"
                            >
                                Clear All
                            </button>
                        )}
                    </div>
                )}
                
                {policyType && filteredPolicies.length > 0 && (
                    <p className="text-gray-600 mb-8">
                      Here are some recommended {policyType.toLowerCase()} policies that might match your needs.
                    </p>
                )}
                
                {/* Policy Cards Grid - Vertical Column Layout */}
                <div className="flex flex-col gap-6">
                    {sortedPolicies.map((policy) => (
                        <PolicyCard
                            key={policy.id}
                            policy={policy}
                            onViewDetails={onViewDetails}
                            onCompareClick={onCompareClick}
                            isSelectedForComparison={policiesToCompare.some(p => p.id === policy.id)}
                            disableCompareButton={disableOtherCompareButtons} // Pass the new prop
                        />
                    ))}
                </div>
                
                {/* This div now ALWAYS contains the explanatory text and the upload button.
                    The text itself is now UNCONDITIONAL, appearing for all scenarios where policyType is set. */}
                <div className="mt-10 text-center">
                    {policyType && ( // Display this message if a policy type is selected
                        <p className="text-gray-700 text-lg font-semibold mb-4">
                            Your required policy not found. Please upload your document here.
                        </p>
                    )}
                    {!policyType && ( // Display this message if no policy type is selected
                        <p className="text-gray-500 text-lg mb-4">Please select a policy type and budget to see plans.</p>
                    )}
                    {/* Upload Document Button - Always visible on this screen */}
                    <button
                        onClick={onUploadDocument}
                        className="bg-purple-600 hover:bg-purple-700 text-white font-bold py-3 px-8 rounded-full shadow-lg transition duration-300 ease-in-out transform hover:scale-105 focus:outline-none focus:ring-4 focus:ring-purple-300"
                    >
                        Upload Policy Document
                    </button>
                </div>
            </div>
            
            {/* Floating comparison bar */}
            {policiesToCompare.length > 0 && (
                <div className="fixed bottom-6 left-1/2 transform -translate-x-1/2 bg-white p-4 shadow-lg border border-gray-200 rounded-xl flex justify-center items-center space-x-4 z-30">
                    <button
                        onClick={onInitiateSelectedComparison}
                        disabled={policiesToCompare.length < 1}
                        className={`font-bold py-3 px-8 rounded-xl shadow-lg transition duration-300 ease-in-out transform hover:scale-105 focus:outline-none focus:ring-4
                            ${policiesToCompare.length >= 1 ? 'bg-orange-500 hover:bg-orange-600 text-white focus:ring-orange-300 shadow-xl' : 
                                'bg-gray-300 text-gray-500 cursor-not-allowed'}`}
                    >
                        Compare ({policiesToCompare.length})
                    </button>
                    <button
                        onClick={onClearComparison}
                        className="font-bold py-2 px-6 rounded-xl shadow-md transition duration-300 ease-in-out transform hover:scale-105 focus:outline-none focus:ring-4 bg-gray-200 text-gray-700 hover:bg-gray-300 focus:ring-gray-300"
                    >
                        Clear All
                    </button>
                </div>
            )}
        </div>
    );
});
// PolicyAdvisorChat Component - Simulates a chat interface with a policy advisor
const PolicyAdvisorChat = ({ 
  messages, 
  onSendMessage, 
  initialBotMessageText, 
  onMenuClick,
  selectedPolicyType,
  setSelectedPolicyType,
  policiesToCompare,
  onClearComparison,
  onInitiateSelectedComparison,
  onViewDetails,
  onCompareClick
}) => {
  const [inputMessage, setInputMessage] = useState('');
  const chatEndRef = React.useRef(null);
  
  useEffect(() => {
    // Scroll to the bottom of the chat when new messages arrive
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);
  
  const handleSend = () => {
    if (inputMessage.trim() === '') return;
    onSendMessage(inputMessage, 'user'); // Send user message to App
    setInputMessage('');
    // Simulate bot response directly in the component, or propagate to App for more complex logic
    setTimeout(() => {
      const botResponseText = `Thank you for asking about "${inputMessage}". I'm here to help with your policy questions. What else can I assist with?`;
      onSendMessage(botResponseText, 'bot'); // Send bot response to App
    }, 1000);
  };
  
  // Function to get suggested questions based on context
  const getSuggestedQuestions = () => {
    // If we have policies for comparison
    if (policiesToCompare.length > 0) {
      if (policiesToCompare.length === 1) {
        return [
          `What are the key benefits of ${policiesToCompare[0].name}?`,
          "How does this policy compare to others?",
          "What exclusions should I be aware of?",
          "Is this policy good for my situation?"
        ];
      } else if (policiesToCompare.length === 2) {
        return [
          "What are the main differences between these policies?",
          "Which one offers better value for money?",
          "How do their coverage levels compare?",
          "Which policy has better customer reviews?"
        ];
      } else {
        return [
          "Which of these policies offers the best coverage?",
          "How do the premiums compare across these policies?",
          "Are there any significant exclusions I should know about?",
          "Which policy would you recommend for my situation?"
        ];
      }
    }
    
    // If we have a selected policy type
    if (selectedPolicyType) {
      switch(selectedPolicyType) {
        case 'Health':
          return [
            "What health coverage options are available?",
            "How do I choose the right health insurance plan?",
            "What factors affect health insurance premiums?",
            "Can you explain deductibles and copays?"
          ];
        case 'Term':
          return [
            "How much term life insurance do I need?",
            "What factors affect term life insurance premiums?",
            "What's the difference between term and whole life insurance?",
            "How do I choose the right policy term?"
          ];
        case 'Motor':
          return [
            "What factors affect car insurance premiums?",
            "What coverage options are available?",
            "How do I choose the right deductible?",
            "What discounts are available for car insurance?"
          ];
        default:
          return [
            "What types of insurance do I need?",
            "How do I choose the right insurance policy?",
            "What factors affect insurance premiums?",
            "Can you explain the terms and conditions?"
          ];
      }
    }
    
    // Default questions if no specific context
    return [
      "What types of insurance do I need?",
      "How do I choose the right insurance policy?",
      "What factors affect insurance premiums?",
      "Can you explain the terms and conditions?"
    ];
  };
  
  const suggestedQuestions = getSuggestedQuestions();
  
  return (
    <div className="flex flex-col h-full bg-slate-50 flex-grow rounded-xl shadow-lg border border-gray-200 relative min-h-[calc(100vh-6rem)]">
      {/* Regular Chat Interface */}
      <div className="flex flex-col items-center justify-end flex-grow p-4 min-h-0 pb-8">
        <div className="w-full max-w-2xl">
        <h1 className="text-3xl font-semibold text-gray-800 mb-6 text-center">Hello, Policy Advisor</h1>
          {messages.length === 0 && (
            <p className="text-lg text-gray-600 mb-8 text-center max-w-md">
                {initialBotMessageText}
            </p>
        )}
          <div className="p-4 overflow-y-auto space-y-4 w-full">
          {messages.map((message) => (
            <div
              key={message.id}
              className={`flex ${message.sender === 'user' ? 'justify-end' : 'justify-start'}`}
            >
              <div
                className={`p-4 rounded-xl max-w-[80%] break-words shadow-sm
                  ${message.sender === 'user'
                    ? 'bg-blue-600 text-white shadow-md'
                    : 'bg-gray-100 text-gray-800'
                  }`}
              >
                {message.text}
              </div>
            </div>
          ))}
            <div ref={chatEndRef} />
        </div>
      </div>
      </div>
      
      {/* Suggested Questions Section */}
      {messages.length <= 1 && (
        <div className="px-4 py-3 bg-white border-t border-gray-200">
          <p className="text-sm text-gray-600 mb-2 text-center">Suggested questions:</p>
          <div className="flex flex-wrap justify-center gap-2">
            {suggestedQuestions.map((question, index) => (
              <button
                key={index}
                onClick={() => {
                  setInputMessage(question);
                  handleSend();
                }}
                className="text-sm bg-blue-50 hover:bg-blue-100 text-blue-700 py-1 px-3 rounded-full transition-colors duration-200"
              >
                {question}
              </button>
            ))}
          </div>
        </div>
      )}
      
            {/* Input bar for new messages */}
      <div className="p-4 pb-32 bg-slate-50 border-t border-gray-200 flex justify-center rounded-b-xl">
        <div className="w-full max-w-2xl flex items-center border border-gray-300 rounded-2xl bg-white shadow-sm px-2 py-2">
          <button className="p-2 text-gray-500 hover:bg-gray-100 rounded-full transition-colors duration-200">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
            </svg>
          </button>
          <span className="text-gray-500 font-medium text-sm mr-2">Tools</span>
          <input
            type="text"
            placeholder="Ask Policy Advisor..."
            value={inputMessage}
            onChange={(e) => setInputMessage(e.target.value)}
            onKeyPress={(e) => {
              if (e.key === 'Enter') {
                handleSend();
              }
            }}
            className="flex-grow p-2 rounded-2xl focus:outline-none bg-transparent font-inter"
          />
          {inputMessage.trim() ? (
            <button
              onClick={handleSend}
              className="bg-blue-600 text-white p-2 rounded-full hover:bg-blue-700 transition duration-200 ml-2"
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
              </svg>
            </button>
          ) : (
            <button className="p-2 text-gray-500 hover:bg-gray-100 rounded-full transition-colors duration-200 ml-2">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M19 11a7 7 0 01-7 7m0 0a7 7 0 01-7-7m7 7v4m0 0H8m4 0h4m-4-8a4 4 0 11-8 0v2m8-2a4 4 0 108 0v2M5 19l2-2m-2 2l-2-2m7-10l-2-2m2 2l2-2" />
              </svg>
            </button>
          )}
        </div>
      </div>
    </div>
  );
};
// MenuComparisonScreen Component - Shows when menu button is clicked from chat screen
const MenuComparisonScreen = ({ onBackToChat, onCompareAnother, selectedPolicies, policyType }) => {
  return (
    <div className="flex flex-col h-full bg-gray-50 w-full max-w-4xl mx-auto rounded-xl shadow-lg border border-gray-200 overflow-y-auto relative">
      {/* Floating Cancel Button */}
      <button
        onClick={onBackToChat}
        className="fixed top-4 right-4 z-50 p-2 bg-white rounded-full shadow-md hover:bg-gray-100 transition-colors duration-200"
        title="Cancel"
      >
        <svg className="w-6 h-6 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
        </svg>
      </button>
      
      <div className="flex-grow p-6 sm:p-8">
        <h1 className="text-3xl sm:text-4xl font-semibold text-gray-800 mb-6 text-center">Compare Another Document</h1>
        
        <div className="bg-white rounded-xl shadow-md p-8 mb-8">
          <div className="text-center mb-8">
            <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <svg className="w-10 h-10 text-green-600" fill="currentColor" viewBox="0 0 24 24">
                <path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z"/>
              </svg>
            </div>
            <h2 className="text-2xl font-semibold text-gray-800 mb-2">Current Comparison Complete</h2>
            <p className="text-gray-600 mb-6">You've successfully compared your policies. Would you like to compare another document?</p>
          </div>
          
          {/* Show currently selected policies */}
          {selectedPolicies && selectedPolicies.length > 0 && (
            <div className="mb-8">
              <h3 className="text-lg font-semibold text-gray-800 mb-4 text-center">
                {policyType || 'Selected'} Plans
              </h3>
              <div className="text-center mb-2 text-sm text-gray-600">
                {selectedPolicies.length} policy(s) selected for comparison.
              </div>
              <div className="grid gap-4 max-h-64 overflow-y-auto">
                {selectedPolicies.map((policy, index) => (
                  <div key={policy.id} className="bg-gray-50 rounded-lg p-4 border border-gray-200">
                    <div className="flex justify-between items-start">
                      <div className="flex-1">
                        <h4 className="font-semibold text-gray-800">{policy.name}</h4>
                        <p className="text-sm text-gray-600">{policy.company}</p>
                        <p className="text-sm text-gray-600">{policy.shortDescription}</p>
                      </div>
                      <div className="text-right ml-4">
                        <div className="text-sm text-gray-700 mb-1">Price: {policy.priceRange}</div>
                        <div className="text-sm text-yellow-500 mb-1">
                          {'★'.repeat(Math.floor(policy.rating))}
                          {policy.rating % 1 !== 0 && '★'}
                        </div>
                        <div className="text-xs text-gray-500">({policy.reviewsCount.toLocaleString()} reviews)</div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
          
          <div className="flex justify-center">
            <button
              onClick={onCompareAnother}
              className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 px-8 rounded-xl shadow-lg transition duration-300 ease-in-out transform hover:scale-105 focus:outline-none focus:ring-4 focus:ring-blue-300"
            >
              Compare Another Document
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
// UploadDocumentScreen Component - New screen for uploading policy documents
const UploadDocumentScreen = ({ onBack, onDocumentUpload }) => {
    const [selectedFile, setSelectedFile] = useState(null);
    const [uploading, setUploading] = useState(false);
    const [uploadMessage, setUploadMessage] = useState('');
    
    const handleFileChange = (event) => {
        if (event.target.files && event.target.files[0]) {
            setSelectedFile(event.target.files[0]);
            setUploadMessage('');
        }
    };
    
    const handleUpload = () => {
        if (!selectedFile) {
            setUploadMessage('Please select a file to upload.');
            return;
        }
        setUploading(true);
        setUploadMessage('Uploading...');
        // Simulate file upload (e.g., to a server)
        setTimeout(() => {
            setUploading(false);
            setUploadMessage(`"${selectedFile.name}" uploaded successfully! Analyzing document...`);
            // In a real app, you would send the file to a backend for processing
            // For now, we simulate success and then call a callback
            setTimeout(() => {
                onDocumentUpload(selectedFile.name); // Callback to parent
            }, 2000);
        }, 3000);
    };
    
    return (
        <ScreenWrapper isCentered={true} maxWidthClass="max-w-xl">
            <h1 className="text-3xl sm:text-4xl font-semibold text-gray-800 mb-6 text-center">
                Upload Policy Document
            </h1>
            <p className="text-lg text-gray-600 mb-8 text-center">
                Upload your existing policy document (PDF, DOCX) to get a tailored recommendation.
            </p>
            <div className="flex flex-col items-center justify-center p-6 bg-gray-50 border border-gray-200 rounded-xl shadow-inner w-full max-w-md">
                <input
                    type="file"
                    accept=".pdf,.doc,.docx"
                    onChange={handleFileChange}
                    className="block w-full text-sm text-gray-500
                               file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0
                               file:text-sm file:font-semibold
                               file:bg-blue-600 file:text-white
                               hover:file:bg-blue-700 mb-4"
                />
                {selectedFile && (
                    <p className="text-gray-700 text-sm mb-4 text-center">Selected file: <span className="font-medium">{selectedFile.name}</span></p>
                )}
                {uploadMessage && (
                    <p className={`text-sm mb-4 ${uploadMessage.includes('successfully') ? 'text-green-600' : 'text-red-600'}`}>
                        {uploadMessage}
                    </p>
                )}
                <button
                    onClick={handleUpload}
                    disabled={!selectedFile || uploading}
                    className={`font-bold py-3 px-8 rounded-xl shadow-lg transition duration-300 ease-in-out transform hover:scale-105 focus:outline-none focus:ring-4
                        ${selectedFile && !uploading ? 'bg-blue-600 hover:bg-blue-700 text-white focus:ring-blue-300' : 'bg-gray-300 text-gray-500 cursor-not-allowed'}`}
                >
                    {uploading ? 'Processing...' : 'Analyze Document'}
                </button>
            </div>
            <button
                onClick={onBack}
                className="mt-8 px-4 py-2 text-gray-600 border border-gray-300 rounded-lg hover:bg-gray-100 transition-colors duration-200 text-sm font-medium"
            >
                Back to Plans
            </button>
        </ScreenWrapper>
    );
};
// PolicyDetailScreen Component - Displays specific details about a selected policy
const PolicyDetailScreen = ({ policy, onBack, onTalkToAdvisor, onCompareWithExternal, comparisonFeedback, policiesToCompareCount }) => {
  // Move the useEffect outside of the conditional return
  useEffect(() => {
    // Scroll to the top when this component mounts (i.e., new screen navigation)
    window.scrollTo(0, 0);
  }, []);
  
  if (!policy) {
    return (
        <div className="flex flex-col h-full bg-gray-50 w-full max-w-3xl mx-auto rounded-xl shadow-lg border border-gray-200">
            <div className="flex-grow p-6 overflow-y-auto">
                <h1 className="text-3xl sm:text-4xl font-semibold text-gray-800 mb-6 text-center">Policy Not Found</h1>
                <p className="text-center text-gray-600">The policy you are looking for does not exist.</p>
            </div>
        </div>
    );
  }
  
  return (
    <div className="flex flex-col h-full bg-gray-50 w-full max-w-4xl mx-auto rounded-xl shadow-lg border border-gray-200 overflow-y-auto">
      <div className="flex-grow p-6 sm:p-8">
        <h1 className="text-3xl sm:text-4xl font-semibold text-gray-800 mb-6 text-center">Policy Details</h1>
        <h2 className="text-xl sm:text-2xl font-bold text-gray-700 mb-4 text-center">{policy.name} ({policy.company})</h2>
        <p className="text-gray-600 text-center mb-6 italic">{policy.shortDescription}</p>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
          <div className="bg-white p-5 rounded-xl shadow-md border border-gray-200">
            <h3 className="text-lg sm:text-xl font-semibold text-gray-800 mb-3 flex items-center">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-blue-500 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
                Key Benefits
            </h3>
            <ul className="list-disc list-inside text-gray-600 space-y-2 ml-4">
              {policy.benefits.map((benefit, index) => (
                <li key={index}>{benefit}</li>
              ))}
            </ul>
          </div>
          <div className="bg-white p-5 rounded-xl shadow-md border border-gray-200">
            <h3 className="text-lg sm:text-xl font-semibold text-gray-800 mb-3 flex items-center">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-red-500 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M10 14l2-2m0 0l2-2m-2 2l-2-2m2 2l2 2m7-2a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
                Exclusions
            </h3>
            <ul className="list-disc list-inside text-gray-600 space-y-2 ml-4">
              {policy.exclusions.map((exclusion, index) => (
                <li key={index}>{exclusion}</li>
              ))}
            </ul>
          </div>
        </div>
        <div className="bg-white p-5 rounded-xl shadow-md border border-gray-200 mb-8">
          <h3 className="text-lg sm:text-xl font-semibold text-gray-800 mb-3 flex items-center">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-purple-500 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" /></svg>
            Eligibility Criteria
          </h3>
          <ul className="list-disc list-inside text-gray-600 space-y-2 ml-4">
            {policy.eligibility.map((criterion, index) => (
              <li key={index}>{criterion}</li>
            ))}
          </ul>
        </div>
        {comparisonFeedback && (
            <p className="text-center text-sm mt-4 p-2 bg-yellow-100 text-yellow-800 rounded-md">
                {comparisonFeedback}
            </p>
        )}
        {/* Call to Action Buttons */}
        <div className="text-center mt-8 space-y-4 flex flex-col sm:flex-row justify-center sm:space-y-0 sm:space-x-4">
            {/* Removed Back to List button */}
            {/* Removed Compare button */}
            <button
                onClick={() => onTalkToAdvisor(policy)}
                className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 px-6 rounded-xl shadow-lg transition duration-300 ease-in-out transform hover:scale-105 focus:outline-none focus:ring-4 focus:ring-blue-300"
            >
                Get Unbiased Advice
            </button>
            <button
                onClick={() => onCompareWithExternal(policy.id)} // New button
                className="bg-purple-600 hover:bg-purple-700 text-white font-bold py-3 px-6 rounded-xl shadow-lg transition duration-300 ease-in-out transform hover:scale-105 focus:outline-none focus:ring-4 focus:ring-purple-300"
            >
                Compare with External Document
            </button>
        </div>
      </div>
    </div>
  );
};
// PolicyComparisonModal Component (replaces PolicyComparisonScreen for modal display)
const PolicyComparisonModal = ({ policies, onClose, onTalkToAdvisorAboutComparison }) => {
    if (!policies || policies.length < 1) {
        return (
            <div className="fixed inset-0 bg-gray-800 bg-opacity-75 flex items-center justify-center p-4 z-50">
                <div className="bg-white rounded-xl shadow-2xl p-6 max-w-lg w-full text-center">
                    <p className="text-lg text-red-600 mb-4">No policies selected for comparison. Please select at least one policy.</p>
                    <button
                        onClick={onClose}
                        className="mt-4 bg-blue-600 hover:bg-blue-700 text-white font-bold py-2 px-6 rounded-xl shadow-lg transition duration-300 ease-in-out"
                    >
                        Close
                    </button>
                </div>
            </div>
        );
    }
    const policiesToDisplay = policies.slice(0, 3);
    
    // Function to render a row for a common feature
    const renderFeatureRow = (featureName, renderValue) => (
        <tr className="border-t border-gray-200">
            {/* Feature column - bigger and bolder */}
            <td className="py-4 px-6 font-bold text-gray-800 text-lg sticky left-0 bg-white z-[2] w-[400px]">
                {featureName}
            </td>
            {policiesToDisplay.map((policy, index) => (
                <td key={policy.id} className="py-3 px-4 border-l border-gray-200 text-center text-sm w-[calc((100%-400px)/3)]">
                    {renderValue(policy, index)}
                </td>
            ))}
        </tr>
    );
    
    // Function to render a row for a list feature
    const renderListFeatureRow = (featureName, allItems, itemProperty) => (
        <>
            <tr className="bg-gray-100 border-t border-gray-300">
                <td colSpan={policiesToDisplay.length + 1} className="py-4 px-6 text-xl font-bold text-blue-700 sticky left-0 bg-gray-100 z-[2] w-[400px]">
                    {featureName}
                </td>
            </tr>
            {allItems.map((item, itemIndex) => (
                <tr key={`${featureName.toLowerCase()}-${itemIndex}`} className="border-t border-gray-200">
                    <td className="py-3 px-6 font-semibold text-gray-700 text-base sticky left-0 bg-white z-[2] w-[400px]">
                        {item}
                    </td>
                    {policiesToDisplay.map(policy => (
                        <td key={policy.id} className="py-3 px-4 border-l border-gray-200 text-center text-sm w-[calc((100%-400px)/3)]">
                            {policy[itemProperty].includes(item) ?
                                <span className="text-green-500 font-bold text-sm">✓ </span> :
                                <span className="text-gray-400 text-sm">- </span>
                            }
                        </td>
                    ))}
                </tr>
            ))}
        </>
    );
    
    // Collect all unique benefits, exclusions, and eligibilities
    const allBenefits = [...new Set(policiesToDisplay.flatMap(p => p.benefits))].sort();
    const allExclusions = [...new Set(policiesToDisplay.flatMap(p => p.exclusions))].sort();
    const allEligibility = [...new Set(policiesToDisplay.flatMap(p => p.eligibility))].sort();
    
    return (
        <div className="fixed inset-0 bg-gray-800 bg-opacity-75 flex items-center justify-center p-4 z-50">
            <div className="bg-white rounded-xl shadow-2xl p-6 w-full h-full flex flex-col">
                <div className="flex justify-between items-center border-b pb-3 mb-4">
                    <h2 className="text-2xl font-bold text-gray-900 text-lg">Policy Comparison</h2>
                    <button onClick={onClose} className="text-gray-500 hover:text-gray-700">
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                            <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                        </svg>
                    </button>
                </div>
                <div className="overflow-auto flex-grow relative mb-4">
                    <table className="min-w-full bg-white">
                        <thead>
                            <tr className="bg-blue-600 text-white text-left text-sm uppercase tracking-wider sticky top-0 z-10">
                                {/* Feature column header - bigger and bolder */}
                                <th className="py-4 px-6 rounded-tl-xl w-[400px] sticky left-0 bg-blue-600 z-[3] text-lg font-bold">Feature</th>
                                {policiesToDisplay.map(policy => (
                                    <th key={policy.id} className="py-3 px-4 border-l border-blue-500 w-[calc((100%-400px)/3)] text-sm">
                                        {policy.name} ({policy.company})
                                    </th>
                                ))}
                            </tr>
                        </thead>
                        <tbody>
                            {renderFeatureRow("Type", (policy) => policy.type)}
                            {renderFeatureRow("Short Description", (policy) => <span className="text-sm">{policy.shortDescription}</span>)}
                            {renderFeatureRow("Price Range", (policy) => policy.priceRange)}
                            {renderFeatureRow("Rating", (policy) => `${policy.rating} ★`)}
                            {renderFeatureRow("Reviews", (policy) => policy.reviewsCount.toLocaleString())}
                            {renderListFeatureRow("Benefits", allBenefits, "benefits")}
                            {renderListFeatureRow("Exclusions", allExclusions, "exclusions")}
                            {renderListFeatureRow("Eligibility", allEligibility, "eligibility")}
                        </tbody>
                    </table>
                </div>
                <div className="flex justify-center space-x-4 border-t pt-4 mt-auto">
                </div>
            </div>
        </div>
    );
};
// PolicyComparisonScreen Component - Full screen comparison page
const PolicyComparisonScreen = ({ policies, onBack, onTalkToAdvisorAboutComparison, onCancel }) => {
    if (!policies || policies.length === 0) {
        return (
            <div className="flex flex-col h-full bg-gray-50 w-full max-w-6xl mx-auto rounded-xl shadow-lg border border-gray-200 overflow-y-auto">
                <div className="flex-grow p-6 sm:p-8">
                    <h1 className="text-3xl sm:text-4xl font-semibold text-gray-800 mb-6 text-center">Policy Comparison</h1>
                    <p className="text-lg text-gray-600 mb-4 text-center">No policies selected for comparison.</p>
                    <p className="text-gray-600 mb-8 text-center">Please select policies from the list to compare them here.</p>
                    <div className="text-center">
                            <button
                            onClick={onBack}
                            className="mt-4 bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 px-8 rounded-xl shadow-lg transition duration-300 ease-in-out transform hover:scale-105 focus:outline-none focus:ring-4 focus:ring-blue-300"
                        >
                            Go Back
                            </button>
                        </div>
                    </div>
            </div>
        );
    }
    const policiesToDisplay = policies.slice(0, 3);
    
    // Function to render a row for a common feature
    const renderFeatureRow = (featureName, renderValue) => (
        <tr className="border-t border-gray-200">
            {/* Feature column - consistent styling */}
            <td className="py-4 px-6 text-gray-800 text-sm sticky left-0 bg-white z-[2] w-[450px]">
                {featureName}
            </td>
            {policiesToDisplay.map((policy, index) => (
                <td key={policy.id} className="py-3 px-4 border-l border-gray-200 text-center text-sm w-[calc((100%-450px)/3)]">
                    {renderValue(policy, index)}
                </td>
            ))}
        </tr>
    );
    
    // Function to render a row for a list feature
    const renderListFeatureRow = (featureName, allItems, itemProperty) => (
        <>
            <tr className="bg-gray-100 border-t border-gray-300">
                <td colSpan={policiesToDisplay.length + 1} className="py-4 px-6 text-sm text-gray-800 sticky left-0 bg-gray-100 z-[2] w-[450px] font-semibold">
                    {featureName}
                </td>
            </tr>
            {allItems.map((item, itemIndex) => (
                <tr key={`${featureName.toLowerCase()}-${itemIndex}`} className="border-t border-gray-200">
                    <td className="py-3 px-6 text-gray-800 text-sm sticky left-0 bg-white z-[2] w-[450px]">
                        {item}
                    </td>
                    {policiesToDisplay.map(policy => (
                        <td key={policy.id} className="py-3 px-4 border-l border-gray-200 text-center text-sm w-[calc((100%-450px)/3)]">
                            {policy[itemProperty].includes(item) ?
                                <span className="text-green-500 font-bold text-sm">✓</span> :
                                <span className="text-gray-400 text-sm">-</span>
                            }
                        </td>
                    ))}
                </tr>
            ))}
        </>
    );
    
    // Collect all unique benefits, exclusions, and eligibilities
    const allBenefits = [...new Set(policiesToDisplay.flatMap(p => p.benefits))].sort();
    const allExclusions = [...new Set(policiesToDisplay.flatMap(p => p.exclusions))].sort();
    const allEligibility = [...new Set(policiesToDisplay.flatMap(p => p.eligibility))].sort();
    
    return (
        <div className="flex flex-col h-full bg-gray-50 w-full max-w-6xl mx-auto rounded-xl shadow-lg border border-gray-200 overflow-y-auto relative">
            {/* Floating Cancel Button */}
            <button
                onClick={onCancel}
                className="fixed top-4 right-4 z-50 p-2 bg-white rounded-full shadow-md hover:bg-gray-100 transition-colors duration-200"
                title="Cancel"
            >
                <svg className="w-6 h-6 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
            </button>
            
            <div className="flex-grow p-6 sm:p-8">
                <h1 className="text-3xl sm:text-4xl font-semibold text-gray-800 mb-6 text-center">Policy Comparison</h1>
                
                <div className="overflow-auto relative mb-4 bg-white rounded-xl shadow-md">
                        <table className="min-w-full bg-white">
                            <thead>
                                <tr className="bg-blue-600 text-white text-left text-sm uppercase tracking-wider sticky top-0 z-10">
                                    {/* Feature column header - consistent styling */}
                                    <th className="py-4 px-6 rounded-tl-xl w-[450px] sticky left-0 bg-blue-600 z-[3] text-sm">Feature</th>
                                {policiesToDisplay.map((policy, index) => (
                                        <th key={policy.id} className="py-3 px-4 border-l border-blue-500 w-[calc((100%-450px)/3)] text-sm">
                                        <div className="flex flex-col items-center">
                                            <span className="inline-block w-8 h-8 bg-white text-blue-600 text-sm font-bold rounded-full text-center leading-8 mb-2">
                                                {index + 1}
                                            </span>
                                            <div className="text-center">
                                                <div className="font-bold text-sm">{policy.name}</div>
                                                <div className="text-xs opacity-90 text-sm">({policy.company})</div>
                                            </div>
                                        </div>
                                        </th>
                                    ))}
                                </tr>
                            </thead>
                            <tbody>
                                {renderFeatureRow("Type", (policy) => policy.type)}
                                {renderFeatureRow("Short Description", (policy) => <span className="text-sm">{policy.shortDescription}</span>)}
                                {renderFeatureRow("Price Range", (policy) => policy.priceRange)}
                                {renderFeatureRow("Rating", (policy) => `${policy.rating} `)}
                                {renderFeatureRow("Reviews", (policy) => policy.reviewsCount.toLocaleString())}
                                {renderListFeatureRow("Benefits", allBenefits, "benefits")}
                                {renderListFeatureRow("Exclusions", allExclusions, "exclusions")}
                                {renderListFeatureRow("Eligibility", allEligibility, "eligibility")}
                            </tbody>
                        </table>
                    </div>
                <div className="text-center mt-8">
                    <button
                        onClick={() => onTalkToAdvisorAboutComparison(policiesToDisplay)}
                        className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 px-8 rounded-xl shadow-lg transition duration-300 ease-in-out transform hover:scale-105 focus:outline-none focus:ring-4 focus:ring-blue-300"
                    >
                        Get Unbiased Advice
                    </button>
                </div>
            </div>
            <button
                onClick={() => onTalkToAdvisorAboutComparison(policiesToDisplay)}
                className="fixed top-1/2 right-6 transform -translate-y-1/2 w-16 h-16 bg-blue-600 hover:bg-blue-700 text-white rounded-full shadow-lg hover:shadow-xl transition-all duration-300 ease-in-out transform hover:scale-110 focus:outline-none focus:ring-4 focus:ring-blue-300 z-50 flex items-center justify-center"
                title="Chat with AI Advisor"
            >
                <svg className="w-8 h-8" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M20 2H4c-1.1 0-1.99.9-1.99 2L2 22l4-4h14c1.1 0 2-.9 2-2V4c0-1.1-.9-2-2-2zm-2 12H6v-2h12v2zm0-3H6v-2h12v2zm0-3H6V6h12v2z"/>
                </svg>
            </button>
        </div>
    );
};
// CompareWithUploadScreen Component (for 2 internal + 1 external)
const CompareWithUploadScreen = ({ policiesToCompare, onBack, onUploadAndCompareAll, onSkipUploadAndCompareTwo }) => {
    const [selectedFile, setSelectedFile] = useState(null);
    const [uploading, setUploading] = useState(false);
    const [uploadMessage, setUploadMessage] = useState('');
    
    useEffect(() => {
        window.scrollTo(0, 0);
    }, []);
    
    const handleFileChange = (event) => {
        if (event.target.files && event.target.files[0]) {
            setSelectedFile(event.target.files[0]);
            setUploadMessage('');
        }
    };
    
    const handleUpload = () => {
        if (!selectedFile) {
            setUploadMessage('Please select a file to upload.');
            return;
        }
        setUploading(true);
        setUploadMessage('Uploading...');
        // Simulate file upload (e.g., to a server)
        setTimeout(() => {
            setUploading(false);
            setUploadMessage(`"${selectedFile.name}" uploaded successfully! Analyzing document...`);
            // In a real app, you would send the file to a backend for processing
            // For now, we simulate success and then call a callback
            setTimeout(() => {
                onUploadAndCompareAll(policiesToCompare, selectedFile.name); // Callback to parent
            }, 2000);
        }, 3000);
    };
    
    if (!policiesToCompare || policiesToCompare.length < 2) {
        return (
            <ScreenWrapper isCentered={true}>
                <p className="text-lg text-red-600">Error: Not enough policies selected for comparison.</p>
                <button onClick={onBack} className="mt-6 bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 px-8 rounded-xl shadow-lg transition duration-300 ease-in-out transform hover:scale-105 focus:outline-none focus:ring-4 focus:ring-blue-300">
                    Go Back
                </button>
            </ScreenWrapper>
        );
    }
    
    const policy1 = policiesToCompare[0];
    const policy2 = policiesToCompare[1];
    
    return (
        <div className="flex flex-col h-full bg-slate-50 w-full max-w-xl mx-auto rounded-xl shadow-lg border border-gray-200 overflow-y-auto">
            <div className="p-6 sm:p-8">
                <h1 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-6 text-center">
                    Compare Policies & Upload Document
                </h1>
                <p className="text-lg text-gray-600 mb-8 text-center">
                    You've selected these two policies for comparison:
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">
                    <div className="bg-white p-4 rounded-xl shadow-md border border-blue-200">
                        <h3 className="font-semibold text-lg text-blue-700">{policy1.name}</h3>
                        <p className="text-gray-600 text-sm">{policy1.company}</p>
                    </div>
                    <div className="bg-white p-4 rounded-xl shadow-md border border-blue-200">
                        <h3 className="font-semibold text-lg text-blue-700">{policy2.name}</h3>
                        <p className="text-gray-600 text-sm">{policy2.company}</p>
                    </div>
                </div>
                <div className="p-6 bg-gray-100 border border-gray-200 rounded-xl shadow-inner w-full">
                    <h2 className="text-xl font-semibold text-gray-800 mb-4 text-center">
                        Want to compare with an existing policy?
                    </h2>
                    <p className="text-gray-600 mb-6 text-center">
                        Upload your external policy document (PDF, DOCX) here.
                    </p>
                    <input
                        type="file"
                        accept=".pdf,.doc,.docx"
                        onChange={handleFileChange}
                        className="block w-full text-sm text-gray-500
                                   file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0
                                   file:text-sm file:font-semibold
                                   file:bg-blue-600 file:text-white
                                   hover:file:bg-blue-700 mb-4"
                    />
                    {selectedFile && (
                        <p className="text-gray-700 text-sm mb-4 text-center">Selected file: <span className="font-medium">{selectedFile.name}</span></p>
                    )}
                    {uploadMessage && (
                        <p className={`text-sm mb-4 text-center ${uploadMessage.includes('successfully') ? 'text-green-600' : 'text-red-600'}`}>
                            {uploadMessage}
                        </p>
                    )}
                    <button
                        onClick={handleUpload}
                        disabled={!selectedFile || uploading}
                        className={`font-bold py-3 px-8 rounded-xl shadow-lg transition duration-300 ease-in-out transform hover:scale-105 focus:outline-none focus:ring-4 w-full
                            ${selectedFile && !uploading ? 'bg-blue-600 hover:bg-blue-700 text-white focus:ring-blue-300' : 'bg-gray-300 text-gray-500 cursor-not-allowed'}`}
                    >
                        {uploading ? 'Processing...' : 'Upload & Compare All'}
                    </button>
                </div>
                <div className="text-center mt-8">
                    <button
                        onClick={() => onSkipUploadAndCompareTwo(policiesToCompare)}
                        className="font-bold py-3 px-6 rounded-xl shadow-lg transition duration-300 ease-in-out transform hover:scale-105 focus:outline-none focus:ring-4 bg-gray-200 text-gray-700 hover:bg-gray-300 focus:ring-gray-300"
                    >
                        Skip & Go Back
                    </button>
                </div>
            </div>
        </div>
    );
};
// NEW: CompareOneWithUploadScreen Component (for 1 internal + 1 external)
const CompareOneWithUploadScreen = ({ policyToCompare, onBack, onUploadAndCompareOne, onSkipAndGoBack }) => {
    const [selectedFile, setSelectedFile] = useState(null);
    const [uploading, setUploading] = useState(false);
    const [uploadMessage, setUploadMessage] = useState('');
    
    useEffect(() => {
        window.scrollTo(0, 0);
    }, []);
    
    const handleFileChange = (event) => {
        if (event.target.files && event.target.files[0]) {
            setSelectedFile(event.target.files[0]);
            setUploadMessage('');
        }
    };
    
    const handleUpload = () => {
        if (!selectedFile) {
            setUploadMessage('Please select a file to upload.');
            return;
        }
        setUploading(true);
        setUploadMessage('Uploading...');
        setTimeout(() => {
            setUploading(false);
            setUploadMessage(`"${selectedFile.name}" uploaded successfully! Analyzing document...`);
            setTimeout(() => {
                onUploadAndCompareOne(policyToCompare, selectedFile.name);
            }, 2000);
        }, 3000);
    };
    
    if (!policyToCompare) {
        return (
            <ScreenWrapper isCentered={true}>
                <p className="text-lg text-red-600">Error: No policy selected for comparison.</p>
                <button onClick={onBack} className="mt-6 bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 px-8 rounded-xl shadow-lg transition duration-300 ease-in-out transform hover:scale-105 focus:outline-none focus:ring-4 focus:ring-blue-300">
                    Go Back
                </button>
            </ScreenWrapper>
        );
    }
    
    return (
        <div className="flex flex-col h-full bg-slate-50 w-full max-w-xl mx-auto rounded-xl shadow-lg border border-gray-200 overflow-y-auto">
            <div className="p-6 sm:p-8">
                <h1 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-6 text-center">
                    Compare Policy with External Document
                </h1>
                <p className="text-lg text-gray-600 mb-8 text-center">
                    You've selected this policy to compare:
                </p>
                <div className="bg-white p-4 rounded-xl shadow-md border border-blue-200 mb-8 text-center">
                    <h3 className="font-semibold text-lg text-blue-700">{policyToCompare.name}</h3>
                    <p className="text-gray-600 text-sm">{policyToCompare.company}</p>
                </div>
                <div className="p-6 bg-gray-100 border border-gray-200 rounded-xl shadow-inner w-full">
                    <h2 className="text-xl font-semibold text-gray-800 mb-4 text-center">
                        Upload the external policy document
                    </h2>
                    <p className="text-gray-600 mb-6 text-center">
                        Upload your external policy document (PDF, DOCX) here to compare with "{policyToCompare.name}".
                    </p>
                    <input
                        type="file"
                        accept=".pdf,.doc,.docx"
                        onChange={handleFileChange}
                        className="block w-full text-sm text-gray-500
                                   file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0
                                   file:text-sm file:font-semibold
                                   file:bg-blue-600 file:text-white
                                   hover:file:bg-blue-700 mb-4"
                    />
                    {selectedFile && (
                        <p className="text-gray-700 text-sm mb-4 text-center">Selected file: <span className="font-medium">{selectedFile.name}</span></p>
                    )}
                    {uploadMessage && (
                        <p className={`text-sm mb-4 text-center ${uploadMessage.includes('successfully') ? 'text-green-600' : 'text-red-600'}`}>
                            {uploadMessage}
                        </p>
                    )}
                    <button
                        onClick={handleUpload}
                        disabled={!selectedFile || uploading}
                        className={`font-bold py-3 px-8 rounded-xl shadow-lg transition duration-300 ease-in-out transform hover:scale-105 focus:outline-none focus:ring-4 w-full
                            ${selectedFile && !uploading ? 'bg-blue-600 hover:bg-blue-700 text-white focus:ring-blue-300' : 'bg-gray-300 text-gray-500 cursor-not-allowed'}`}
                    >
                        {uploading ? 'Processing...' : 'Upload & Compare'}
                    </button>
                </div>
                <div className="text-center mt-8">
                    <button
                        onClick={onSkipAndGoBack}
                        className="font-bold py-3 px-6 rounded-xl shadow-lg transition duration-300 ease-in-out transform hover:scale-105 focus:outline-none focus:ring-4 bg-gray-200 text-gray-700 hover:bg-gray-300 focus:ring-gray-300"
                    >
                        Skip & Go Back
                    </button>
                </div>
            </div>
        </div>
    );
};
// Main App component that orchestrates all screens and navigation
const App = () => {
  const [currentScreen, setCurrentScreen] = useState('home');
  const [selectedPolicyType, setSelectedPolicyType] = useState(null);
  const [selectedBudget, setSelectedBudget] = useState('5000'); // Default budget set to match slider min
  const [selectedPolicyId, setSelectedPolicyId] = useState(null);
  const [isFromChatMenu, setIsFromChatMenu] = useState(false); // New state to track if we came from the chat menu
  const [showPolicyListingBelowSelection, setShowPolicyListingBelowSelection] = useState(false); // State for dynamic listing
  const [uploadedPolicyFileName, setUploadedPolicyFileName] = useState(null); // New state for uploaded file info
  const [policiesToCompare, setPoliciesToCompare] = useState([]); // State to hold policies for comparison (can be 1, 2, or 0)
  const [comparisonFeedback, setComparisonFeedback] = useState(''); // Feedback for comparison selection
  const [showComparisonModal, setShowComparisonModal] = useState(false); // New state for modal
  const [showComparisonScreen, setShowComparisonScreen] = useState(false); // New state for full screen comparison
  const [showMenuComparisonScreen, setShowMenuComparisonScreen] = useState(false);
  const [cameFromComparisonScreen, setCameFromComparisonScreen] = useState(false); // Track if we came from comparison screen
  const [showPolicyListingOverlay, setShowPolicyListingOverlay] = useState(false); // New state for policy listing overlay
  const [isMenuSelectionMode, setIsMenuSelectionMode] = useState(false); // New state for menu selection mode
  const [comparisonSource, setComparisonSource] = useState(null); // 'menu' or 'listing'
  const [scrollToPolicyListing, setScrollToPolicyListing] = useState(false); // New state to control scrolling
  const policyListingRef = useRef(null); // Ref for the PolicyListingScreen
  const initialChatId = 'chat-initial-' + Date.now();
  
  // Generate initial bot message based on whether a policy type is already selected
  const getInitialBotMessageText = (policyType, policiesForChat = [], uploadedDocName = null) => { // Now accepts an array of policies and optional uploaded doc
    if (policiesForChat.length === 2 && uploadedDocName) {
      const [policy1, policy2] = policiesForChat;
      return `Hello! I see you're comparing "${policy1.name}", "${policy2.name}", and your uploaded document "${uploadedDocName}". What would you like to know about these policies?`;
    } else if (policiesForChat.length === 2) {
      const [policy1, policy2] = policiesForChat;
      return `Hello! I see you're comparing "${policy1.name}" and "${policy2.name}". What would you like to know about these two policies?`;
    } else if (policiesForChat.length === 1 && uploadedDocName) { // New condition for 1 internal + 1 external
        const policy = policiesForChat[0];
        return `Hello! I see you're comparing "${policy.name}" and your uploaded document "${uploadedDocName}". What would you like to know about these two?`;
    }
    else if (policiesForChat.length === 1) {
      const policy = policiesForChat[0];
      return `Hello! I'm your Policy Advisor. You're viewing "${policy.name}". What would you like to know about this policy?`;
    }
    return policyType
      ? `Hello! I'm your Policy Advisor. I can help you with ${policyType.toLowerCase()} insurance decisions. What would you like to know about ${policyType} policies with a budget around ${parseInt(selectedBudget).toLocaleString('en-IN')}?`
      : `Hello! I'm your Policy Advisor. I can help you with insurance decisions. What types of policies are you interested in?`;
  };
  
  const [chatHistories, setChatHistories] = useState([
    { id: initialChatId, title: 'New Chat', messages: [{ id: 1, text: getInitialBotMessageText(null), sender: 'bot' }] } // Default initial message
  ]);
  const [currentChatId, setCurrentChatId] = useState(initialChatId);
  const [isChatSidebarOpen, setIsChatSidebarOpen] = useState(false); // Default to closed
  
  // Effect to update the initial message if selectedPolicyType or selectedBudget changes
  useEffect(() => {
    // Only update if we are on the initial chat and it has only one bot message
    if (currentChatId === initialChatId && chatHistories.find(chat => chat.id === initialChatId)?.messages.length === 1 && chatHistories.find(chat => chat.id === initialChatId)?.messages[0].sender === 'bot') {
      const updatedInitialBotMessageText = selectedPolicyType
        ? `Hello! I'm your Policy Advisor. I can help you with ${selectedPolicyType.toLowerCase()} insurance decisions. What would you like to know about ${selectedPolicyType} policies with a budget around ${parseInt(selectedBudget).toLocaleString('en-IN')}?`
        : `Hello! I'm your Policy Advisor. I can help you with insurance decisions. What types of policies are you interested in?`;
      setChatHistories(prevHistories => prevHistories.map(chat =>
        chat.id === initialChatId
          ? { ...chat, messages: [{ id: 1, text: updatedInitialBotMessageText, sender: 'bot' }] }
          : chat
      ));
    }
  }, [selectedPolicyType, selectedBudget, currentChatId, initialChatId, chatHistories]); // Added dependencies
  
  // Chat-related functions
  const handleNewChat = (policiesForChat = [], uploadedDocName = null) => { // Now accepts an array of policies and optional uploaded doc
    const newChatId = 'chat-' + Date.now();
    const newChatSession = {
      id: newChatId,
      title: 'New Chat', // Will be updated by first user message
      messages: [{ id: 1, text: getInitialBotMessageText(selectedPolicyType, policiesForChat, uploadedDocName), sender: 'bot' }] // New chats start with default bot message
    };
    setChatHistories((prev) => [...prev, newChatSession]);
    setCurrentChatId(newChatId);
    // Sidebar remains open for this design
  };
  
  const handleNewMessage = (message, sender) => {
    setChatHistories((prevHistories) =>
      prevHistories.map((chat) =>
        chat.id === currentChatId
          ? {
              ...chat,
              messages: [...chat.messages, { id: chat.messages.length + 1, text: message, sender }],
              // Update title if it's the first user message in a new chat or if title is generic
              title: chat.title === 'New Chat' && sender === 'user' ? message.substring(0, 30) + (message.length > 30 ? '...' : '') : chat.title
            }
          : chat
      )
    );
  };
  
  // Navigation function to change the current screen
  const navigateTo = (screenName, data = null, preservePolicies = false) => {
    // Only clear policies if not preserving them
    if (!preservePolicies) {
      setPoliciesToCompare([]);
      setComparisonFeedback('');
    }
    
    setCurrentScreen(screenName);
    // Only scroll to top if not directly showing listing below selection
    if (screenName !== 'selectionScreen' || (screenName === 'selectionScreen' && !showPolicyListingBelowSelection)) {
        window.scrollTo(0, 0);
    }
    if (screenName === 'policyDetails' && data) {
      setSelectedPolicyId(data); // Set policy ID for details
    } else if (screenName === 'policyListing' && data) {
      setSelectedPolicyType(data); // Set policy type for listings
    } else if (screenName === 'policyComparison' && data?.policies) {
        setPoliciesToCompare(data.policies); // Set policies for comparison screen
    } else if (screenName === 'compareWithUploadScreen' && data?.policies) { // New navigation for upload screen (2 internal + 1 external)
        setPoliciesToCompare(data.policies);
    } else if (screenName === 'compareOneWithUploadScreen' && data?.policy) { // New navigation for upload screen (1 internal + 1 external)
        setPoliciesToCompare([data.policy]); // Store the single policy for context
    }
  };
  
  // Determines the title to display in the TopBar for the current screen
  const getScreenTitle = () => {
    // Check if menu comparison screen is showing
    if (showMenuComparisonScreen) {
      return 'Compare Another Document';
    }
    
    // Check if comparison screen is showing
    if (showComparisonScreen) {
      return 'Policy Comparison';
    }
    
    switch (currentScreen) {
      case 'home': return '';
      case 'selectionScreen': return 'Customize Your Plan'; // New title for selection screen
      case 'signUp': return 'Sign Up';
      case 'policyAdvisorChat': return '';
      case 'policyListing': return selectedPolicyType ? `${selectedPolicyType} Plans` : 'All Recommended Plans'; // Changed to reflect all policies if no type selected
      case 'policyDetails': return 'Policy Details';
      case 'login': return 'Log In';
      case 'uploadDocument': return 'Upload Policy Document'; // New title for upload screen
      case 'policyComparison': return 'Policy Comparison';
      case 'compareWithUploadScreen': return 'Compare Policies & Upload Document'; // New title
      case 'compareOneWithUploadScreen': return 'Compare Policy with External Document'; // New title
      default: return '';
    }
  };
  
  // Check if we're showing the comparison screen
  const isShowingComparisonScreen = showComparisonScreen || showMenuComparisonScreen;
  
  // Determines if the back button should be shown based on current screen logic
  const showBackButtonForScreen = () => {
    // Show back button specifically for selectionScreen, but hide for home/auth screens
    if (currentScreen === 'home' || currentScreen === 'signUp' || currentScreen === 'login') {
      return false;
    }
    // Also show back button when comparison screen is visible
    if (isShowingComparisonScreen) {
      return true;
    }
    return true; // For other screens, generally show back button
  };
  
  // Determines if the auth buttons should be shown in the TopBar
  const showAuthButtonsForScreen = () => {
    return currentScreen === 'home';
  };
  
  // Missing handler functions
  const handleBackFromMenuComparison = () => {
    setShowMenuComparisonScreen(false);
  };
  
  const handleBackFromComparison = () => {
    setShowComparisonScreen(false);
    
    // Get the policy type from the first policy in the comparison
    const policyType = policiesToCompare.length > 0 ? policiesToCompare[0].type : selectedPolicyType;
    setSelectedPolicyType(policyType);
    
    // Navigate to selection screen with policy listing visible, just like when clicking menu button
    setCurrentScreen('selectionScreen');
    setShowPolicyListingBelowSelection(true);
    setIsMenuSelectionMode(true); // This ensures menu mode is active
    setComparisonSource('menu');
    
    // Keep the policies that were compared selected in the comparison state
    setComparisonFeedback(`${policiesToCompare.length} policy(s) selected for comparison.`);
    
    // Scroll to the policy listing section
    requestAnimationFrame(() => {
        if (policyListingRef.current) {
            policyListingRef.current.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
    });
  };
  
  const handleCancelFromComparison = () => {
    setShowComparisonScreen(false);
    // Go directly to the chat screen without preserving any comparison state
    setCurrentScreen('policyAdvisorChat');
    // Clear comparison state
    setPoliciesToCompare([]);
    setComparisonFeedback('');
    setComparisonSource(null);
  };
  
  const handleUploadAndCompareAll = (policies, fileName) => {
    setUploadedPolicyFileName(fileName);
    navigateTo('policyAdvisorChat');
    handleNewChat(policies, fileName);
  };
  
  const handleSkipUploadAndCompareTwo = (policies) => {
    navigateTo('policyAdvisorChat');
    handleNewChat(policies);
  };
  
  const handleUploadAndCompareOne = (policy, fileName) => {
    setUploadedPolicyFileName(fileName);
    navigateTo('policyAdvisorChat');
    handleNewChat([policy], fileName);
  };
  
  const handleSkipAndGoBackFromOneUpload = () => {
    navigateTo('policyAdvisorChat');
    handleNewChat(policiesToCompare);
  };
  
  const handleGetPlansFromHome = () => {
    navigateTo('selectionScreen');
  };
  
  const handleMenuClick = () => {
    // When in bot screen, directly show the selection screen with policy listing
    if (currentScreen === 'policyAdvisorChat') {
      // Go directly to the plans page (listing) from chat
      setIsMenuSelectionMode(false);
      setIsFromChatMenu(true);
      setComparisonSource('menu');
      // Ensure the listing shows the type of previously selected policies (so they appear highlighted)
      const policyTypeToShow = policiesToCompare.length > 0
        ? policiesToCompare[0].type
        : (selectedPolicyType || 'Health');
      setSelectedPolicyType(policyTypeToShow);

      // Navigate to dedicated plans page while preserving policies
      navigateTo('policyListing', null, true);
      
      // Ensure we maintain the previously selected policies
      if (policiesToCompare.length > 0) {
        setComparisonFeedback(`${policiesToCompare.length} policy(s) selected.`);
      }
    } else {
      // Existing behavior for other screens
      setIsMenuSelectionMode(true);
      setComparisonSource('menu');
      // Ensure the listing shows the type of previously selected policies (so they appear highlighted)
      const policyTypeToShow = policiesToCompare.length > 0
        ? policiesToCompare[0].type
        : (selectedPolicyType || 'Health');
      setSelectedPolicyType(policyTypeToShow);

      navigateTo('selectionScreen', null, true);
      setShowPolicyListingBelowSelection(true);
      setScrollToPolicyListing(true);
      
      if (policiesToCompare.length > 0) {
        setComparisonFeedback(`${policiesToCompare.length} policy(s) selected.`);
      }
    }
  };
  
  const handleCancelMenuMode = () => {
    setIsMenuSelectionMode(false);
    setCurrentScreen('policyAdvisorChat');
    setShowPolicyListingBelowSelection(false);
  };
  
  const handleCompareAnotherFromMenu = () => {
    setShowMenuComparisonScreen(false);
    setIsMenuSelectionMode(true);
    setCurrentScreen('selectionScreen');
    setShowPolicyListingBelowSelection(true);
  };
  
  const handleInitiateComparisonFromBot = () => {
    setShowPolicyListingOverlay(false);
    setShowComparisonScreen(true);
    // Clear policiesToCompare after comparison is initiated
    setPoliciesToCompare([]);
  };
  
  // Handler for main plans screen - goes to comparison table
  const handleInitiateSelectedComparison = () => {
    setComparisonSource('listing');
    setShowComparisonScreen(true);
  };
  
  // Handler for menu overlay - goes to bot screen for discussion
  const handleInitiateComparisonFromMenu = () => {
    // Close the menu overlay and go to bot screen for discussion
    setShowPolicyListingOverlay(false);
    // Start a new chat with the selected policies for discussion
    handleChatWithPoliciesContext(policiesToCompare);
  };
  
  const handleCompareWithExternal = (policyId) => {
    const policy = policiesData.find(p => p.id === policyId);
    if (policy) {
      setPoliciesToCompare([policy]);
      navigateTo('compareOneWithUploadScreen', { policy });
    }
  };
  
  const handleDocumentUploadSuccess = (fileName) => {
    setUploadedPolicyFileName(fileName);
    navigateTo('policyAdvisorChat');
    handleNewChat([], fileName);
  };
  
  const handleCloseComparisonModal = () => {
    setShowComparisonModal(false);
  };
  
  // Handles back button clicks, navigating to the previous logical screen
  const handleBackClick = () => {
    // Check if menu comparison screen should be shown first
    if (showMenuComparisonScreen) {
      handleBackFromMenuComparison();
      return;
    }
    
    // Check if comparison screen should be showing
    if (showComparisonScreen) {
      handleBackFromComparison();
      return;
    }
    
    // If in menu selection mode, go back to chat but preserve selected policies
    if (isMenuSelectionMode) {
      handleCancelMenuMode();
      return;
    }
    
    switch (currentScreen) {
      case 'selectionScreen':
        // If listing was shown below, hide it first, otherwise go to home
        if (showPolicyListingBelowSelection) {
            setShowPolicyListingBelowSelection(false);
            window.scrollTo(0, 0); // Scroll to top of SelectionScreen
        } else {
            navigateTo('home');
        }
        break;
      case 'policyListing': // This case is specifically for direct menu navigation now
        navigateTo('selectionScreen'); // Go back to selection screen
        setShowPolicyListingBelowSelection(false); // Ensure dynamic listing is hidden
        break;
      case 'policyDetails':
        // If coming from dynamic listing, we should go back to selection screen with listing visible
        navigateTo('selectionScreen'); // Keep currentScreen as selectionScreen
        setShowPolicyListingBelowSelection(true); // Ensure listing reappears
        setSelectedPolicyId(null); // Clear selected policy detail
        // Scroll to the policy listing section
        requestAnimationFrame(() => { // Use requestAnimationFrame to ensure ref is ready
            if (policyListingRef.current) {
                policyListingRef.current.scrollIntoView({ behavior: 'smooth', block: 'start' });
            } else {
                window.scrollTo(0, document.body.scrollHeight); // Fallback to bottom
            }
        });
        break;
      case 'policyAdvisorChat':
        // If came from CompareOneWithUploadScreen, go back there
        if (policiesToCompare.length === 1 && uploadedPolicyFileName) {
            const policy = policiesToCompare[0];
            navigateTo('compareOneWithUploadScreen', { policy });
            setUploadedPolicyFileName(null);
            setPoliciesToCompare([]); // Clear after navigation
        }
        // If came from CompareWithUploadScreen, go back there
        else if (policiesToCompare.length === 2 && uploadedPolicyFileName) { // From 3-way comparison chat
            navigateTo('compareWithUploadScreen', { policies: policiesToCompare });
            setUploadedPolicyFileName(null); // Clear uploaded file
            setPoliciesToCompare([]); // Clear after navigation
        } else if (policiesToCompare.length === 2) { // From 2-way comparison chat
            // This is a bit tricky: if we went directly to chat from listing for 2-way, there's no comparison screen.
            // For now, let's go back to listing (which clears policiesToCompare)
            navigateTo('selectionScreen');
            setShowPolicyListingBelowSelection(true);
            setPoliciesToCompare([]);
        } else if (selectedPolicyId) { // From single policy detail chat
          navigateTo('policyDetails', selectedPolicyId);
        } else if (selectedPolicyType && selectedBudget) { // If selections were made, go back to selection screen with listing visible
          navigateTo('selectionScreen');
          setShowPolicyListingBelowSelection(true);
          // Scroll to the policy listing section
            requestAnimationFrame(() => {
                if (policyListingRef.current) {
                    policyListingRef.current.scrollIntoView({ behavior: 'smooth', block: 'start' });
                } else {
                    window.scrollTo(0, document.body.scrollHeight); // Fallback to bottom
                }
            });
        } else { // Fallback to home
            navigateTo('home');
        }
        break;
      case 'uploadDocument':
          navigateTo('selectionScreen'); // Go back to the selection screen after upload
          setShowPolicyListingBelowSelection(true); // Ensure policy listing below appears
          break;
      case 'policyComparison': // This screen is no longer directly navigated to for simple comparisons
            navigateTo('selectionScreen'); // Go back to the selection screen with listing shown
            setShowPolicyListingBelowSelection(true);
            setPoliciesToCompare([]); // Clear comparison state
            setComparisonFeedback(''); // Clear feedback
            break;
      case 'comparisonScreen': // New case for full screen comparison
            setShowComparisonScreen(false);
            if (showPolicyListingBelowSelection) {
                setShowPolicyListingBelowSelection(true);
            } else {
                navigateTo('selectionScreen');
            }
            break;
      case 'compareWithUploadScreen': // Back from upload screen (2 internal + 1 external) goes to policy listing
          navigateTo('selectionScreen');
          setShowPolicyListingBelowSelection(true);
          setPoliciesToCompare([]); // Clear selected policies if backing out of upload flow
          setComparisonFeedback('');
          break;
      case 'compareOneWithUploadScreen': // Back from upload screen (1 internal + 1 external) goes to policy details
          const singlePolicy = policiesToCompare[0]; // Get the single policy from the state
          navigateTo('policyDetails', singlePolicy.id);
          setPoliciesToCompare([]); // Clear policies after navigation
          setUploadedPolicyFileName(null);
          break;
      case 'signUp':
        navigateTo('home');
        break;
      case 'login':
        navigateTo('home');
        break;
      default:
        navigateTo('home'); // Fallback to home screen
    }
  };
  
  const handleGetPlansFromSelection = () => {
    // When "Get Plans" is clicked from the SelectionScreen, show the policy listing below it
    setIsFromChatMenu(false); // Ensure this flag is false for regular flow
    // IMPORTANT CHANGE: Do not set to 'All'. Use the selectedPolicyType from the state.
    setShowPolicyListingBelowSelection(true); // Show the listing
    // Scroll down to the newly revealed PolicyListingScreen
    requestAnimationFrame(() => {
        if (policyListingRef.current) {
            policyListingRef.current.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
    });
    // No navigation change, stay on 'selectionScreen' but render listing below
  }
  
  const handleCompareClick = (policyObjectToCompare) => {
      setPoliciesToCompare(prev => {
          const isAlreadySelected = prev.some(p => p.id === policyObjectToCompare.id);
          if (isAlreadySelected) {
              const newList = prev.filter(p => p.id !== policyObjectToCompare.id);
              setComparisonFeedback(newList.length > 0 ? `${newList.length} policy(s) selected.` : '');
              return newList;
          } else {
              // Allow up to 3 policies for comparison
              if (prev.length < 3) {
                  const newList = [...prev, policyObjectToCompare];
                  setComparisonFeedback(`${newList.length} policy(s) selected.`);
                  return newList;
              } else {
                  setComparisonFeedback("You can compare a maximum of 3 policies. Please deselect one to add another.");
                  return prev;
              }
          }
      });
  };
  
  const handleClearComparison = () => {
      setPoliciesToCompare([]);
      setComparisonFeedback('');
  };
  
  const handleChatWithPoliciesContext = (policies, uploadedDocName = null) => { // Renamed function and added uploadedDocName
        let message = '';
        if (policies.length === 2 && uploadedDocName) {
            message = `I would like to discuss comparing "${policies[0].name}", "${policies[1].name}", and my uploaded document "${uploadedDocName}". Can you help me understand the differences and recommend which one is better for my needs?`;
        } else if (policies.length === 2) {
            message = `I would like to discuss comparing "${policies[0].name}" and "${policies[1].name}". Can you help me understand the differences and recommend which one is better for my needs?`;
        } else if (policies.length === 1 && uploadedDocName) { // New message for 1 internal + 1 external
            message = `I would like to discuss comparing "${policies[0].name}" and my uploaded document "${uploadedDocName}". Can you help me understand the differences and recommend which one is better for my needs?`;
        } else if (policies.length === 1) {
            message = `I would like to discuss "${policies[0].name}". Can you tell me more about its benefits and how it compares to other policies?`;
        } else {
            message = `I'm looking for general advice on insurance policies. Can you help me?`;
        }
        handleNewChat(policies, uploadedDocName); // Start a new chat with context
        handleNewMessage(message, 'user'); // Send the user's question
        navigateTo('policyAdvisorChat');
        setPoliciesToCompare([]); // Clear policies after initiating chat
        setUploadedPolicyFileName(null); // Clear uploaded file after initiating chat
        setCameFromComparisonScreen(true); // Set flag to indicate we came from comparison screen
    };
    
  // currentPolicy needs to be defined at the top level of the App component
  const currentPolicy = selectedPolicyId ? policiesData.find(p => p.id === selectedPolicyId) : null;
  
  // Renders the appropriate screen component based on currentScreen state
  const renderScreen = () => {
    // Check if menu comparison screen should be shown first (overrides other screens)
    if (showMenuComparisonScreen) {
      return (
        <MenuComparisonScreen
          onBackToChat={handleBackFromMenuComparison}
          onCompareAnother={handleCompareAnotherFromMenu}
          selectedPolicies={policiesToCompare}
          policyType={selectedPolicyType}
        />
      );
    }
    
    // Check if comparison screen should be shown (overrides other screens)
    if (showComparisonScreen) {
      return (
        <PolicyComparisonScreen
          policies={policiesToCompare}
          onBack={handleBackFromComparison}
          onCancel={handleCancelFromComparison}
          onTalkToAdvisorAboutComparison={(policies) => {
            handleChatWithPoliciesContext(policies);
            setShowComparisonScreen(false); // Close screen after initiating chat
          }}
        />
      );
    }
    
    switch (currentScreen) {
      case 'home':
        return (
          <HomeScreen
            onGetPlansClick={handleGetPlansFromHome}
          />
        );
      case 'selectionScreen':
        return (
          <>
            <SelectionScreen
              onSelectPolicyType={setSelectedPolicyType}
              selectedPolicyType={selectedPolicyType}
              onSelectBudget={setSelectedBudget} // Fixed: Pass the setter function
              selectedBudget={selectedBudget}
              onBack={handleBackClick}
              onGetPlans={handleGetPlansFromSelection}
              isMenuMode={isMenuSelectionMode} // Pass menu mode state
              onCancelMenuMode={handleCancelMenuMode}
              showPolicyListing={showPolicyListingBelowSelection}
              scrollToPolicyListing={scrollToPolicyListing}
              policiesToCompare={policiesToCompare}
            />
            {/* Always show policy listing when in menu mode */}
            {(showPolicyListingBelowSelection || isMenuSelectionMode) && selectedPolicyType && (
                <PolicyListingScreen
                  ref={policyListingRef}
                  onBack={handleBackClick}
                  onViewDetails={(id) => navigateTo('policyDetails', id)}
                  policyType={selectedPolicyType} // Now passes the specific selected type
                  onSelectPolicyType={setSelectedPolicyType}
                  showCancelButton={isMenuSelectionMode} // Show cancel button only in menu mode
                  onCancel={() => {
                      setIsMenuSelectionMode(false);
                      setCurrentScreen('policyAdvisorChat');
                      setShowPolicyListingBelowSelection(false);
                  }}
                  onUploadDocument={() => navigateTo('uploadDocument')} // Pass new handler
                  onCompareClick={handleCompareClick} // Pass the compare handler
                  comparisonFeedback={comparisonFeedback}
                  policiesToCompare={policiesToCompare}
                  onClearComparison={handleClearComparison} // Pass clear comparison handler
                  onInitiateSelectedComparison={handleInitiateSelectedComparison} // New handler for selected comparison
                />
            )}
            {showComparisonModal && (
                <PolicyComparisonModal
                    policies={policiesToCompare}
                    onClose={handleCloseComparisonModal}
                    onTalkToAdvisorAboutComparison={(policies) => {
                        handleChatWithPoliciesContext(policies);
                        handleCloseComparisonModal(); // Close modal after initiating chat
                    }}
                />
            )}
          </>
        );
      case 'signUp':
        return <SignUpScreen onBack={handleBackClick} onLoginClick={() => navigateTo('login')} />;
      case 'policyAdvisorChat':
        const currentChatData = chatHistories.find(chat => chat.id === currentChatId);
        return (
          <div className="flex h-full w-full">
            <ChatHistorySidebar
              isOpen={isChatSidebarOpen}
              onNewChat={handleNewChat}
              onToggleChatSidebar={() => setIsChatSidebarOpen(prev => !prev)}
            />
            <PolicyAdvisorChat
              messages={currentChatData ? currentChatData.messages : []}
              initialBotMessageText={getInitialBotMessageText(selectedPolicyType, policiesToCompare, uploadedPolicyFileName)}
              onSendMessage={handleNewMessage}
              onMenuClick={handleMenuClick}
              selectedPolicyType={selectedPolicyType}
              setSelectedPolicyType={setSelectedPolicyType}
              policiesToCompare={policiesToCompare}
              onClearComparison={handleClearComparison}
              onInitiateSelectedComparison={handleInitiateComparisonFromMenu}
              onViewDetails={(id) => navigateTo('policyDetails', id)}
              onCompareClick={handleCompareClick}
            />
          </div>
        );
      case 'policyListing': // This case is now specifically for direct menu navigation
        return <PolicyListingScreen
          onBack={handleBackClick}
          onViewDetails={(id) => navigateTo('policyDetails', id)}
          policyType={selectedPolicyType}
          onSelectPolicyType={setSelectedPolicyType}
          showCancelButton={isFromChatMenu} // Show cancel button when coming from chat menu
          onCancel={() => navigateTo('policyAdvisorChat')} // Go back to chat when cancel is clicked
          onUploadDocument={() => navigateTo('uploadDocument')} // Pass new handler
          onCompareClick={handleCompareClick} // Pass the compare handler
          comparisonFeedback={comparisonFeedback}
          policiesToCompare={policiesToCompare}
          onClearComparison={handleClearComparison} // Pass clear comparison handler
          onInitiateSelectedComparison={handleInitiateSelectedComparison} // New handler for selected comparison
        />;
      case 'policyDetails':
        return <PolicyDetailScreen
            policy={currentPolicy} // currentPolicy is now defined at App level
            onBack={handleBackClick}
            onTalkToAdvisor={(policy) => handleChatWithPoliciesContext([policy])} // Pass the policy to the new handler
            onCompareWithExternal={handleCompareWithExternal} // New handler
            comparisonFeedback={comparisonFeedback}
            policiesToCompareCount={policiesToCompare.length}
        />;
      case 'uploadDocument': // New case for upload screen (single general upload)
        return <UploadDocumentScreen
            onBack={handleBackClick}
            onDocumentUpload={handleDocumentUploadSuccess}
        />;
      case 'policyComparison': // This screen is no longer directly navigated to for simple comparisons
            return (
                <ScreenWrapper isCentered={true}>
                    <p className="text-lg text-red-600">This comparison screen is no longer directly accessible. Please use the modal from the policy listing.</p>
                    <button onClick={handleBackClick} className="mt-6 bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 px-8 rounded-xl shadow-lg transition duration-300 ease-in-out transform hover:scale-105 focus:outline-none focus:ring-4 focus:ring-blue-300">
                        Go Back
                    </button>
                </ScreenWrapper>
            );
      case 'compareWithUploadScreen': // Screen for 2 internal + 1 external
          return <CompareWithUploadScreen
            policiesToCompare={policiesToCompare}
            onBack={handleBackClick}
            onUploadAndCompareAll={handleUploadAndCompareAll}
            onSkipUploadAndCompareTwo={handleSkipUploadAndCompareTwo}
          />;
      case 'compareOneWithUploadScreen': // Screen for 1 internal + 1 external
          const policyForOneUpload = policiesToCompare[0];
          return <CompareOneWithUploadScreen
            policyToCompare={policyForOneUpload}
            onBack={handleBackClick}
            onUploadAndCompareOne={handleUploadAndCompareOne}
            onSkipAndGoBack={handleSkipAndGoBackFromOneUpload}
          />;
      default:
        return <HomeScreen onGetPlansClick={handleGetPlansFromHome} />;
    }
  };
  
  const handleCancelPolicyListing = () => {
    setShowPolicyListingOverlay(false);
    setPoliciesToCompare([]);
    setComparisonFeedback('');
  };
  
  return (
    <div className="min-h-screen bg-gray-50 flex flex-col items-center font-inter text-gray-800">
      {/* Tailwind CSS CDN Script - This is now placed globally in the HTML for consistent loading */}
      <script src="https://cdn.tailwindcss.com"></script>
      <style>
        {`
          @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap');
          body { font-family: 'Inter', sans-serif; }
          /* Custom slider thumb styles */
          input[type="range"]::-webkit-slider-thumb {
            -webkit-appearance: none;
            appearance: none;
            width: 20px;
            height: 20px;
            border-radius: 50%;
            background: var(--thumb-color);
            cursor: pointer;
            box-shadow: 0 0 2px rgba(0,0,0,0.3);
            margin-top: -8px; /* Center thumb vertically */
          }
          input[type="range"]::-moz-range-thumb {
            width: 20px;
            height: 20px;
            border-radius: 50%;
            background: var('--thumb-color');
            cursor: pointer;
            box-shadow: 0 0 2px rgba(0,0,0,0.3);
          }
        `}
      </style>
      
      {/* TopBar component, always rendered but conditionally shows elements */}
      <TopBar
        showBackButton={showBackButtonForScreen()}
        onBackClick={handleBackClick}
        title={getScreenTitle()}
        showAuthButtons={showAuthButtonsForScreen()}
        onLoginClick={() => navigateTo('login')}
        onSignUpClick={() => navigateTo('signUp')}
        isChatScreen={currentScreen === 'policyAdvisorChat'}
        onToggleChatSidebar={() => setIsChatSidebarOpen(prev => !prev)}
        onMenuClick={handleMenuClick}
        isShowingComparisonScreen={isShowingComparisonScreen}
      />
      
      {/* Main content area, adjusts margin-top to account for the fixed TopBar and handles scrolling */}
      <div className={`flex-grow w-full mt-16 flex flex-col ${
          currentScreen === 'policyAdvisorChat' && isChatSidebarOpen ? 'ml-64' : ''
      } ${
          currentScreen !== 'policyAdvisorChat' ? 'p-4 sm:p-6 md:p-8' : 'h-[calc(100vh-4rem)]' // Increased height for chat screen
      }`}>
        {renderScreen()}
      </div>
    </div>
  );
};
export default App;