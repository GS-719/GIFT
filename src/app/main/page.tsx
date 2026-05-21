<<<<<<< HEAD
'use client';

import { useEffect, useRef, useState } from 'react';
import confetti from 'canvas-confetti';

interface ScrollElement {
  id: string;
  element: HTMLElement | null;
  revealed: boolean;
}

export default function Home() {
  const scrollElements = useRef<ScrollElement[]>([]);
  const [displayedText, setDisplayedText] = useState('');
  const [displayedParagraph, setDisplayedParagraph] = useState('');
  const [displayedCelebration, setDisplayedCelebration] = useState('');
  const video1Ref = useRef<HTMLVideoElement>(null);
  const video2Ref = useRef<HTMLVideoElement>(null);
  const titleRef = useRef<HTMLDivElement>(null);

  const titleText = 'Welcome Miss. Mandeep Sharma Mam';
  const paragraphText = `There are moments in life that quietly change everything — and meeting you was one of mine. You walked into my life not just as a teacher, but as someone who truly saw me, even on the days I couldn't see myself. When I was lost, you didn't just point me to the right path — you walked beside me until I found my footing. When I doubted myself, your belief in me was stronger than my fear.
What moves me most is that you never had to do any of this. You chose to. You chose kindness when you could have been indifferent. You chose patience when I tested it. You chose to pour your heart into shaping not just my mind, but my character — and that is something no examination, no certificate, no achievement can ever fully capture.
The values you've silently taught me — to be honest, to be compassionate, to keep going — live in me every single day, long after the lessons are over. You have no idea how many times your words have echoed in my head exactly when I needed them most.
On your birthday, I don't just want to celebrate the day you were born — I want to celebrate the extraordinary person you have grown into, and the irreplaceable difference you have made in my life. The world is genuinely better because you are in it, and my world is immeasurably better because you are in mine.
With all the gratitude my heart can hold — thank you. For everything seen, and everything unseen. Happy Birthday, Mam.`;
  const celebrationText = 'Happy Birthday Mam';

  // Typewriter effect hook
  useEffect(() => {
    let index = 0;
    const interval = setInterval(() => {
      if (index < titleText.length) {
        setDisplayedText(titleText.slice(0, index + 1));
        index++;
      } else {
        clearInterval(interval);
      }
    }, 80);
    return () => clearInterval(interval);
  }, []);

  // Intersection Observer for scroll-triggered elements
  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const id = entry.target.id;

          if (id === 'video1' && video1Ref.current) {
            video1Ref.current.play();
          }
          if (id === 'video2' && video2Ref.current) {
            video2Ref.current.play();
          }
          if (id === 'paragraph-section') {
            typewriteText(paragraphText, setDisplayedParagraph);
          }
          if (id === 'celebration-section') {
            typewriteText(celebrationText, setDisplayedCelebration);
            triggerConfetti();
          }
        }
      });
    }, { threshold: 0.5 });

    document.querySelectorAll('[data-observe]').forEach((el) => {
      observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  const typewriteText = (
    text: string,
    setDisplayedText: (text: string) => void
  ) => {
    let index = 0;
    const interval = setInterval(() => {
      if (index < text.length) {
        setDisplayedText(text.slice(0, index + 1));
        index++;
      } else {
        clearInterval(interval);
      }
    }, 80);
  };

  const triggerConfetti = () => {
    const duration = 3000;
    const animationEnd = Date.now() + duration;

    const randomInRange = (min: number, max: number) => {
      return Math.random() * (max - min) + min;
    };

    const interval = setInterval(() => {
      const timeLeft = animationEnd - Date.now();

      if (timeLeft <= 0) {
        return clearInterval(interval);
      }

      confetti({
        particleCount: 50,
        angle: randomInRange(55, 125),
        spread: randomInRange(50, 70),
        origin: { x: randomInRange(0.1, 0.9), y: 0.5 },
        gravity: randomInRange(0.5, 1.5),
        scalar: randomInRange(0.5, 1.5),
        drift: randomInRange(-2, 2),
      });
    }, 250);
  };

  return (
    <main className="relative w-full overflow-x-hidden bg-black">
      {/* Background Music */}
      <audio
        src="./music.mp3"
        autoPlay
        loop
        muted={false}
        controls={false}
      />
      {/* Sticky Background */}
      <div
        className="fixed inset-0 w-full h-screen bg-cover bg-center bg-no-repeat z-0"
        style={{
          backgroundImage: 'url(/bg-image.jpg)',
          backgroundAttachment: 'fixed',
        }}
      >
        {/* Dark overlay for better text readability */}
        <div className="absolute inset-0 bg-black/40" />
      </div>

      {/* Content Container */}
      <div className="relative z-10 w-full">
        {/* Section 1: Title with Typewriter Effect */}
        <section className="relative w-full h-screen flex items-center justify-center px-4 md:px-8">
          <div
            ref={titleRef}
            className="text-center max-w-4xl mx-auto"
          >
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold text-white mb-6 text-balance leading-tight">
              {displayedText}
              <span className="animate-pulse">|</span>
            </h1>
            <p className="text-lg md:text-xl text-gray-200 text-balance">
              Scroll to discover more
            </p>
          </div>
        </section>

        {/* Section 2: First Video */}
        <section
          id="video1"
          data-observe
          className="relative w-full min-h-screen flex items-center justify-center px-4 md:px-8 py-12"
        >
          <div className="w-full max-w-3xl">
            <div className="rounded-2xl overflow-hidden shadow-2xl">
              <video
                ref={video1Ref}
                className="w-full h-auto bg-black"
                loop
                muted
              >
                <source src="https://youtube.com/shorts/Uf2UNiQ0cv0?feature=share" type="video/mp4" />
                Your browser does not support the video tag.
              </video>
            </div>
            <p className="text-center text-white text-lg mt-6">
              MEMORIES
            </p>
          </div>
        </section>

        {/* Section 3: Second Video */}
        <section
          id="video2"
          data-observe
          className="relative w-full min-h-screen flex items-center justify-center px-4 md:px-8 py-12"
        >
          <div className="w-full max-w-3xl">
            <div className="rounded-2xl overflow-hidden shadow-2xl">
              <video
                ref={video2Ref}
                className="w-full h-auto bg-black"
                loop
                muted
              >
                <source src="./video_2.mp4" type="video/mp4" />
                Your browser does not support the video tag.
              </video>
            </div>
            <p className="text-center text-white text-lg mt-6">
              MEMORIES
            </p>
          </div>
        </section>

        {/* Section 4: Paragraph with Typewriter */}
        <section
          id="paragraph-section"
          data-observe
          className="relative w-full min-h-screen flex items-center justify-center px-4 md:px-8 py-12"
        >
          <div className="max-w-2xl mx-auto">
            <p className="text-xl md:text-2xl text-white text-center leading-relaxed text-balance">
              {displayedParagraph}
              <span className="animate-pulse">|</span>
            </p>
          </div>
        </section>

        {/* Section 5: Celebration with Confetti */}
        <section
          id="celebration-section"
          data-observe
          className="relative w-full min-h-screen flex items-center justify-center px-4 md:px-8 py-12"
        >
          <div className="text-center">
            <h2 className="text-5xl md:text-7xl lg:text-8xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-yellow-400 via-pink-500 to-purple-600 text-balance">
              {displayedCelebration}
              <span className="animate-pulse">|</span>
            </h2>
            <p className="text-xl text-gray-300 mt-8">
              Happy Birthday my dear and respected mam Mandeep Sharma
            </p>
          </div>
        </section>

        {/* Final spacer for breathing room */}
        <section className="relative w-full h-screen flex items-center justify-center px-4">
          <p className="text-center text-gray-400 text-lg">
            Thank you so much
          </p>
        </section>
      </div>
    </main>
  );
}
=======
'use client';

import { useEffect, useRef, useState } from 'react';
import confetti from 'canvas-confetti';

interface ScrollElement {
  id: string;
  element: HTMLElement | null;
  revealed: boolean;
}

export default function Home() {
  const scrollElements = useRef<ScrollElement[]>([]);
  const [displayedText, setDisplayedText] = useState('');
  const [displayedParagraph, setDisplayedParagraph] = useState('');
  const [displayedCelebration, setDisplayedCelebration] = useState('');
  const video1Ref = useRef<HTMLVideoElement>(null);
  const video2Ref = useRef<HTMLVideoElement>(null);
  const titleRef = useRef<HTMLDivElement>(null);

  const titleText = 'Welcome Miss. Mandeep Sharma Mam';
  const paragraphText = `There are moments in life that quietly change everything — and meeting you was one of mine. You walked into my life not just as a teacher, but as someone who truly saw me, even on the days I couldn't see myself. When I was lost, you didn't just point me to the right path — you walked beside me until I found my footing. When I doubted myself, your belief in me was stronger than my fear.
What moves me most is that you never had to do any of this. You chose to. You chose kindness when you could have been indifferent. You chose patience when I tested it. You chose to pour your heart into shaping not just my mind, but my character — and that is something no examination, no certificate, no achievement can ever fully capture.
The values you've silently taught me — to be honest, to be compassionate, to keep going — live in me every single day, long after the lessons are over. You have no idea how many times your words have echoed in my head exactly when I needed them most.
On your birthday, I don't just want to celebrate the day you were born — I want to celebrate the extraordinary person you have grown into, and the irreplaceable difference you have made in my life. The world is genuinely better because you are in it, and my world is immeasurably better because you are in mine.
With all the gratitude my heart can hold — thank you. For everything seen, and everything unseen. Happy Birthday, Mam.`;
  const celebrationText = 'Happy Birthday Mam';

  // Typewriter effect hook
  useEffect(() => {
    let index = 0;
    const interval = setInterval(() => {
      if (index < titleText.length) {
        setDisplayedText(titleText.slice(0, index + 1));
        index++;
      } else {
        clearInterval(interval);
      }
    }, 80);
    return () => clearInterval(interval);
  }, []);

  // Intersection Observer for scroll-triggered elements
  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const id = entry.target.id;

          if (id === 'video1' && video1Ref.current) {
            video1Ref.current.play();
          }
          if (id === 'video2' && video2Ref.current) {
            video2Ref.current.play();
          }
          if (id === 'paragraph-section') {
            typewriteText(paragraphText, setDisplayedParagraph);
          }
          if (id === 'celebration-section') {
            typewriteText(celebrationText, setDisplayedCelebration);
            triggerConfetti();
          }
        }
      });
    }, { threshold: 0.5 });

    document.querySelectorAll('[data-observe]').forEach((el) => {
      observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  const typewriteText = (
    text: string,
    setDisplayedText: (text: string) => void
  ) => {
    let index = 0;
    const interval = setInterval(() => {
      if (index < text.length) {
        setDisplayedText(text.slice(0, index + 1));
        index++;
      } else {
        clearInterval(interval);
      }
    }, 80);
  };

  const triggerConfetti = () => {
    const duration = 3000;
    const animationEnd = Date.now() + duration;

    const randomInRange = (min: number, max: number) => {
      return Math.random() * (max - min) + min;
    };

    const interval = setInterval(() => {
      const timeLeft = animationEnd - Date.now();

      if (timeLeft <= 0) {
        return clearInterval(interval);
      }

      confetti({
        particleCount: 50,
        angle: randomInRange(55, 125),
        spread: randomInRange(50, 70),
        origin: { x: randomInRange(0.1, 0.9), y: 0.5 },
        gravity: randomInRange(0.5, 1.5),
        scalar: randomInRange(0.5, 1.5),
        drift: randomInRange(-2, 2),
      });
    }, 250);
  };

  return (
    <main className="relative w-full overflow-x-hidden bg-black">
      {/* Background Music */}
      <audio
        src="./music.mp3"
        autoPlay
        loop
        muted={false}
        controls={false}
      />
      {/* Sticky Background */}
      <div
        className="fixed inset-0 w-full h-screen bg-cover bg-center bg-no-repeat z-0"
        style={{
          backgroundImage: 'url(/bg-image.jpg)',
          backgroundAttachment: 'fixed',
        }}
      >
        {/* Dark overlay for better text readability */}
        <div className="absolute inset-0 bg-black/40" />
      </div>

      {/* Content Container */}
      <div className="relative z-10 w-full">
        {/* Section 1: Title with Typewriter Effect */}
        <section className="relative w-full h-screen flex items-center justify-center px-4 md:px-8">
          <div
            ref={titleRef}
            className="text-center max-w-4xl mx-auto"
          >
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold text-white mb-6 text-balance leading-tight">
              {displayedText}
              <span className="animate-pulse">|</span>
            </h1>
            <p className="text-lg md:text-xl text-gray-200 text-balance">
              Scroll to discover more
            </p>
          </div>
        </section>

        {/* Section 2: First Video */}
        <section
          id="video1"
          data-observe
          className="relative w-full min-h-screen flex items-center justify-center px-4 md:px-8 py-12"
        >
          <div className="w-full max-w-3xl">
            <div className="rounded-2xl overflow-hidden shadow-2xl">
              <video
                ref={video1Ref}
                className="w-full h-auto bg-black"
                loop
                muted
              >
                <source src="./video_1.mp4" type="video/mp4" />
                Your browser does not support the video tag.
              </video>
            </div>
            <p className="text-center text-white text-lg mt-6">
              MEMORIES
            </p>
          </div>
        </section>

        {/* Section 3: Second Video */}
        <section
          id="video2"
          data-observe
          className="relative w-full min-h-screen flex items-center justify-center px-4 md:px-8 py-12"
        >
          <div className="w-full max-w-3xl">
            <div className="rounded-2xl overflow-hidden shadow-2xl">
              <video
                ref={video2Ref}
                className="w-full h-auto bg-black"
                loop
                muted
              >
                <source src="./video_2.mp4" type="video/mp4" />
                Your browser does not support the video tag.
              </video>
            </div>
            <p className="text-center text-white text-lg mt-6">
              MEMORIES
            </p>
          </div>
        </section>

        {/* Section 4: Paragraph with Typewriter */}
        <section
          id="paragraph-section"
          data-observe
          className="relative w-full min-h-screen flex items-center justify-center px-4 md:px-8 py-12"
        >
          <div className="max-w-2xl mx-auto">
            <p className="text-xl md:text-2xl text-white text-center leading-relaxed text-balance">
              {displayedParagraph}
              <span className="animate-pulse">|</span>
            </p>
          </div>
        </section>

        {/* Section 5: Celebration with Confetti */}
        <section
          id="celebration-section"
          data-observe
          className="relative w-full min-h-screen flex items-center justify-center px-4 md:px-8 py-12"
        >
          <div className="text-center">
            <h2 className="text-5xl md:text-7xl lg:text-8xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-yellow-400 via-pink-500 to-purple-600 text-balance">
              {displayedCelebration}
              <span className="animate-pulse">|</span>
            </h2>
            <p className="text-xl text-gray-300 mt-8">
              Happy Birthday my dear and respected mam Mandeep Sharma
            </p>
          </div>
        </section>

        {/* Final spacer for breathing room */}
        <section className="relative w-full h-screen flex items-center justify-center px-4">
          <p className="text-center text-gray-400 text-lg">
            Thank you so much
          </p>
        </section>
      </div>
    </main>
  );
}
>>>>>>> 5d995ef3a1ee5e19ef5dd720a1233d1866160b29
