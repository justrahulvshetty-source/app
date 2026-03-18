// app/page.jsx
'use client';

import { useState, useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

// Register GSAP Plugin
if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

// ============================================================================
// MAIN PAGE COMPONENT
// ============================================================================
export default function TrashTrackLanding() {
  return (
    <main className="bg-charcoal-900 text-softwhite min-h-screen font-sans selection:bg-accentblue selection:text-white overflow-x-hidden">
      <HeroSection />
      <RageScroll />
      <TheFlip />
      <WaitlistEngine />
    </main>
  );
}

// ============================================================================
// SECTION 1: HERO (THE HOOK)
// ============================================================================
function HeroSection() {
  return (
    <section className="relative h-screen flex flex-col justify-center items-center text-center px-6 overflow-hidden bg-charcoal-900">
      <div className="absolute inset-0 z-0 opacity-40 bg-[url('/assets/hero-bangalore-gate.jpg')] bg-cover bg-center parallax-bg"></div>
      <div className="absolute inset-0 bg-gradient-to-b from-transparent to-charcoal-900 z-10"></div>
      
      <div className="z-20 max-w-2xl mt-20">
        <h1 className="text-5xl md:text-7xl font-bold tracking-tighter mb-4 animate-fade-in-up">Missed it. Again.</h1>
        <p className="text-xl md:text-2xl text-mutedgrey font-light animate-fade-in-up delay-100">
          You were right there. It just… didn’t matter.
        </p>
      </div>
    </section>
  );
}

// ============================================================================
// SECTION 2: RAGE SCROLL (THE PROBLEM)
// ============================================================================
function RageScroll() {
  const containerRef = useRef(null);

  const scenes = [
    { text: "You waited 40 minutes in chappals.", img: "/assets/rage-1.jpg" },
    { text: "It came after you left.", img: "/assets/rage-2.jpg" },
    { text: "Your garbage is still at the door.", img: "/assets/rage-3.jpg" },
    { text: "You asked the watchman. He said 'coming, sir.'", img: "/assets/rage-4.jpg" },
    { text: "That was 3 days ago.", img: "/assets/rage-5.jpg" },
    { text: "You got a reference number. It solved nothing.", img: "/assets/rage-6.jpg" },
    { text: "The smell is winning.", img: "/assets/rage-7.jpg" }
  ];

  useEffect(() => {
    let ctx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top top",
          end: "+=5000", 
          scrub: 1.2,    
          pin: true,     
        }
      });

      for (let i = 1; i < scenes.length; i++) {
        tl.fromTo(`.rage-bg-${i}`, 
          { opacity: 0, scale: 1.05, filter: "blur(10px)" },
          { opacity: 1, scale: 1, filter: "blur(0px)", duration: 1, ease: "power2.inOut" },
          `scene${i}`
        );

        tl.to(`.rage-text-${i - 1}`, 
          { opacity: 0, y: -20, duration: 0.5, ease: "power3.in" },
          `scene${i}-=0.5`
        );

        tl.fromTo(`.rage-text-${i}`, 
          { opacity: 0, y: 20 },
          { opacity: 1, y: 0, duration: 0.5, ease: "power3.out" },
          `scene${i}`
        );
      }
      tl.to({}, { duration: 1.5 }); // Final hold
    }, containerRef);
    return () => ctx.revert(); // Cleanup
  }, []);

  return (
    <section ref={containerRef} className="relative h-screen w-full overflow-hidden bg-charcoal-900">
      <div className="absolute inset-0 w-full h-full">
        {scenes.map((scene, i) => (
          <div 
            key={i} className={`rage-bg-${i} absolute inset-0 w-full h-full bg-cover bg-center`}
            style={{ backgroundImage: `url(${scene.img})`, zIndex: i, opacity: i === 0 ? 1 : 0 }}
          />
        ))}
      </div>

      <div className="absolute inset-0 z-40 bg-gradient-to-t from-black/80 via-black/40 to-black/20 mix-blend-multiply pointer-events-none"></div>
      
      {/* Cinematic Grain */}
      <div className="absolute inset-0 z-50 opacity-[0.03] pointer-events-none" 
           style={{ backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.65' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")` }}>
      </div>

      <div className="absolute inset-0 z-50 flex items-center justify-center px-6 pointer-events-none">
        <div className="relative w-full max-w-3xl flex flex-col items-center justify-center">
          {scenes.map((scene, i) => (
            <h2 key={i} className={`rage-text-${i} absolute text-4xl md:text-5xl lg:text-6xl font-semibold tracking-tight text-center text-softwhite leading-tight w-full`}
                style={{ opacity: i === 0 ? 1 : 0, transform: i === 0 ? 'translateY(0)' : 'translateY(20px)' }}>
              {scene.text}
              {i === scenes.length - 1 && (
                <span className="block mt-8 text-lg font-light text-mutedgrey tracking-wide">
                  If this feels too real… you’re not alone.
                </span>
              )}
            </h2>
          ))}
        </div>
      </div>

      {/* Share Trigger Before Signup */}
      <div className="absolute bottom-12 left-0 right-0 z-50 flex justify-center pointer-events-auto opacity-80 hover:opacity-100 transition-opacity">
        <a href={`https://wa.me/?text=${encodeURIComponent("Bro this is literally our building problem 😂 This thing tells you when the garbage truck is coming. trashtrack.in")}`}
           target="_blank" rel="noopener noreferrer"
           className="bg-charcoal-800/80 backdrop-blur-md border border-charcoal-700 text-softwhite text-sm px-6 py-3 rounded-full flex items-center gap-2 shadow-lg hover:bg-charcoal-700 transition-colors">
          <span>😤</span> Send this to your flatmate
        </a>
      </div>
    </section>
  );
}

// ============================================================================
// SECTION 3: THE FLIP (THE SOLUTION)
// ============================================================================
function TheFlip() {
  const containerRef = useRef(null);
  const phoneRef = useRef(null);

  useEffect(() => {
    let ctx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: { trigger: containerRef.current, start: "top top", end: "+=4000", scrub: 1, pin: true }
      });

      tl.fromTo('.flip-text-1', { opacity: 0, y: 30 }, { opacity: 1, y: 0, duration: 1, ease: "power2.out" })
        .to('.flip-text-1', { opacity: 0, y: -20, duration: 0.8, delay: 0.5 })
        .fromTo(phoneRef.current, { opacity: 0, scale: 0.8, y: 50 }, { opacity: 1, scale: 1, y: 0, duration: 1, ease: "power3.out" }, "-=0.5");

      tl.fromTo('.whatsapp-notif', { opacity: 0, y: -20 }, { opacity: 1, y: 0, duration: 0.5, ease: "back.out(1.7)" })
        .to({}, { duration: 1 })
        .to('.whatsapp-notif', { opacity: 0, y: -10, duration: 0.3 });

      tl.fromTo('.call-ui', { opacity: 0, scale: 0.95 }, { opacity: 1, scale: 1, duration: 0.5, ease: "power2.out" })
        .to('.call-pulse', { scale: 1.2, opacity: 0, repeat: 2, duration: 0.8 })
        .to({}, { duration: 1 })
        .to('.call-ui', { opacity: 0, duration: 0.3 });

      tl.fromTo('.map-ui', { opacity: 0 }, { opacity: 1, duration: 0.5 })
        .fromTo('.truck-icon', { y: 150, x: -50 }, { y: 0, x: 0, duration: 1.5, ease: "power1.inOut" })
        .to({}, { duration: 1 });

      tl.to(phoneRef.current, { scale: 20, opacity: 0, duration: 1.5, ease: "power2.in" }, "resolution")
        .fromTo('.resolution-bg', { opacity: 0, filter: "blur(10px)", scale: 1.1 }, { opacity: 1, filter: "blur(0px)", scale: 1, duration: 1.5, ease: "power2.out" }, "resolution-=0.5")
        .fromTo('.flip-text-final', { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 1, ease: "power2.out" });

    }, containerRef);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={containerRef} className="relative h-screen w-full overflow-hidden bg-charcoal-900 text-softwhite">
      <div className="resolution-bg absolute inset-0 w-full h-full bg-cover bg-center z-0 opacity-0" style={{ backgroundImage: "url('/assets/resolution-calm.jpg')" }}>
        <div className="absolute inset-0 bg-black/40"></div>
      </div>

      <div className="absolute inset-0 z-10 flex flex-col items-center justify-center pointer-events-none">
        <h2 className="flip-text-1 absolute text-4xl md:text-5xl lg:text-6xl font-semibold tracking-tight text-center px-6">
          What if your phone just… told you?
        </h2>

        <div ref={phoneRef} className="relative w-[300px] h-[600px] bg-black border-[8px] border-charcoal-700 rounded-[3rem] shadow-2xl overflow-hidden opacity-0 flex flex-col items-center pt-8">
          <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-tr from-transparent via-white/5 to-transparent z-50 pointer-events-none"></div>

          <div className="whatsapp-notif absolute top-10 w-[90%] bg-[#1c1c1e]/90 backdrop-blur-md p-4 rounded-2xl border border-white/10 shadow-lg flex items-center gap-3 z-40 opacity-0">
            <div className="w-10 h-10 bg-[#25D366] rounded-xl flex items-center justify-center flex-shrink-0"><span className="text-white text-xl">💬</span></div>
            <div className="text-left">
              <p className="font-semibold text-[15px] text-white leading-tight">TrashTrack</p>
              <p className="text-[13px] text-gray-300 leading-tight">Your truck is 3 mins away. Track live.</p>
            </div>
          </div>

          <div className="call-ui absolute inset-0 w-full h-full bg-black flex flex-col items-center justify-start pt-20 z-30 opacity-0">
            <div className="w-20 h-20 bg-charcoal-800 rounded-full mb-4 flex items-center justify-center text-3xl">🗑️</div>
            <h3 className="text-2xl font-light text-white mb-2">TrashTrack</h3>
            <p className="text-gray-400 text-sm">Incoming Audio Call</p>
            <div className="absolute bottom-20 flex gap-12">
              <div className="w-16 h-16 bg-[#FF3B30] rounded-full flex items-center justify-center"><span className="text-2xl transform rotate-[135deg]">📞</span></div>
              <div className="relative">
                <div className="call-pulse absolute inset-0 bg-[#34C759] rounded-full opacity-50"></div>
                <div className="relative w-16 h-16 bg-[#34C759] rounded-full flex items-center justify-center z-10"><span className="text-2xl">📞</span></div>
              </div>
            </div>
          </div>

          <div className="map-ui absolute inset-0 w-full h-full bg-[#0a0a0c] z-20 opacity-0 flex items-center justify-center overflow-hidden">
            <svg width="200" height="400" className="absolute opacity-30">
              <path d="M 50 400 L 50 200 L 150 200 L 150 50" fill="none" stroke="#2997FF" strokeWidth="4" strokeDasharray="8 8"/>
            </svg>
            <div className="truck-icon absolute w-10 h-10 bg-accentblue rounded-full shadow-[0_0_20px_rgba(41,151,255,0.5)] border-2 border-white flex items-center justify-center z-10 text-lg">🚛</div>
            <div className="absolute top-[35px] right-[40px] w-4 h-4 bg-white rounded-full shadow-[0_0_10px_rgba(255,255,255,0.8)]"></div>
          </div>
        </div>

        <h2 className="flip-text-final absolute text-3xl md:text-5xl font-light tracking-wide text-center z-20 opacity-0">Right on time.</h2>
      </div>
    </section>
  );
}

// ============================================================================
// SECTION 4 & 5: WAITLIST ENGINE (THE CONVERSION LOOP)
// ============================================================================
function WaitlistEngine() {
  const [step, setStep] = useState('phone'); 
  const [area, setArea] = useState('');

  const handlePhoneSubmit = (e) => {
    e.preventDefault();
    setStep('details'); 
  };

  const handleFinalSubmit = (e) => {
    e.preventDefault();
    setStep('loading');
    setTimeout(() => {
      setStep('success');
    }, 800);
  };

  const shareMessage = "Bro this is literally our building problem 😂 This thing tells you when the garbage truck is coming. I just signed up. trashtrack.in";
  const whatsappLink = `https://wa.me/?text=${encodeURIComponent(shareMessage)}`;

  return (
    <section className="py-40 px-6 bg-charcoal-900 text-softwhite min-h-screen flex flex-col justify-center items-center relative z-10">
      <div className="max-w-md w-full relative min-h-[450px]">
        
        {/* HEADER */}
        <div className={`text-center mb-10 transition-opacity duration-500 ${step === 'success' || step === 'loading' ? 'opacity-0' : 'opacity-100'}`}>
          <h2 className="text-4xl md:text-5xl font-semibold tracking-tight mb-4">Built for Bangalore.</h2>
          <p className="text-lg text-mutedgrey font-light mb-2">
            Know exactly when your garbage truck is coming. <br className="hidden md:block" />
            No waiting. No guessing.
          </p>
          <p className="text-sm text-charcoal-400 font-medium tracking-wide uppercase mt-4">Starts at ₹100/month</p>
        </div>

        {/* STEP 1: PHONE */}
        <div className={`transition-all duration-500 absolute w-full left-0 top-40 ${step === 'phone' ? 'opacity-100 translate-x-0 z-10' : 'opacity-0 -translate-x-8 pointer-events-none'}`}>
          <form onSubmit={handlePhoneSubmit} className="flex flex-col gap-4">
            <input type="tel" required placeholder="WhatsApp Number" 
              className="w-full bg-charcoal-800/50 border border-charcoal-700 rounded-2xl px-5 py-4 text-softwhite placeholder:text-mutedgrey focus:outline-none focus:border-accentblue transition-all" />
            <button type="submit" className="w-full bg-softwhite text-charcoal-900 font-semibold rounded-2xl px-5 py-4 hover:scale-[1.02] transition-transform">
              Continue
            </button>
          </form>
          <p className="text-center mt-6 text-sm text-mutedgrey">People from Whitefield, Sarjapur & HSR are already joining.</p>
        </div>

        {/* STEP 2: DETAILS */}
        <div className={`transition-all duration-500 absolute w-full left-0 top-40 ${step === 'details' ? 'opacity-100 translate-x-0 z-10 delay-200' : 'opacity-0 translate-x-8 pointer-events-none'}`}>
          <form onSubmit={handleFinalSubmit} className="flex flex-col gap-4">
            <input type="text" required placeholder="Name" 
              className="w-full bg-charcoal-800/50 border border-charcoal-700 rounded-2xl px-5 py-4 text-softwhite placeholder:text-mutedgrey focus:outline-none focus:border-accentblue transition-all" />
            <input type="text" required placeholder="Area / Apartment" onChange={(e) => setArea(e.target.value)}
              className="w-full bg-charcoal-800/50 border border-charcoal-700 rounded-2xl px-5 py-4 text-softwhite placeholder:text-mutedgrey focus:outline-none focus:border-accentblue transition-all" />
            <p className="text-xs text-accentblue/80 px-2 -mt-2">We’ll notify you when we launch in {area || 'your area'} first.</p>
            <button type="submit" className="w-full bg-softwhite text-charcoal-900 font-semibold rounded-2xl px-5 py-4 mt-2 hover:scale-[1.02] transition-transform">
              I'm done missing the truck
            </button>
          </form>
          <p className="text-center mt-6 text-xs text-charcoal-400 uppercase tracking-wider">Early access rolling out area by area.</p>
        </div>

        {/* LOADING STATE */}
        <div className={`transition-opacity duration-300 absolute inset-0 flex items-center justify-center ${step === 'loading' ? 'opacity-100 z-20' : 'opacity-0 pointer-events-none'}`}>
           <p className="text-accentblue text-lg animate-pulse font-medium tracking-wide">Securing your spot...</p>
        </div>

        {/* SUCCESS / SHARE LOOP */}
        <div className={`transition-all duration-700 absolute inset-0 w-full flex flex-col items-center justify-center text-center ${step === 'success' ? 'opacity-100 translate-y-0 delay-300 z-30' : 'opacity-0 -translate-y-8 pointer-events-none'}`}>
          <div className="w-16 h-16 bg-[#25D366]/10 rounded-full flex items-center justify-center mb-6">
            <span className="text-3xl">✅</span>
          </div>
          <h2 className="text-4xl font-semibold tracking-tight mb-4">You’re on the list.</h2>
          <p className="text-lg text-mutedgrey mb-10 px-4">Know someone who’s standing downstairs right now waiting?</p>
          <a href={whatsappLink} target="_blank" rel="noopener noreferrer"
            className="w-full bg-[#25D366] text-white font-semibold rounded-2xl px-5 py-4 flex items-center justify-center gap-3 hover:scale-[1.02] shadow-[0_0_20px_rgba(37,211,102,0.15)] transition-all">
            <span className="text-xl">💬</span> Share on WhatsApp
          </a>
          <p className="mt-8 text-sm text-softwhite bg-charcoal-800 py-2 px-4 rounded-full border border-charcoal-700">
            🔥 12 people from {area || 'your area'} have already joined.
          </p>
        </div>

      </div>
    </section>
  );
}