"use client"
import React from 'react'
import backgroundDark from '@/components/backgroundDark';
import backgroundLight from '@/components/backgroundLight';
import { useState, useEffect, useRef } from 'react';
import "@/styles/main.css";
import { Ballet, Italianno, Pattaya } from 'next/font/google';
import typewritter from '@/components/typewritter';
import Celebration, { CelebrationMethods } from '@/components/Celebration';

const signature = Ballet({
    subsets: ['latin'],
});

const Mandeep_name = Italianno({
    subsets: ['latin'],
    weight: '400',
});

const Mandeep_other_name = Pattaya({
    subsets: ['latin'],
    weight: '400',
});

const Page = () => {
    const [darkMode, setDarkMode] = useState(true);
    const [mounted, setMounted] = useState(false);
    const audioRef = useRef<HTMLAudioElement>(null);
    const [hasScrolledToSecondSection, setHasScrolledToSecondSection] = useState(false);
    const [hasScrolledToThirdSection, setHasScrolledToThirdSection] = useState(false);

    const celebrationRef = useRef<CelebrationMethods>(null);

    const triggerCelebration = () => {
        celebrationRef.current?.trigger();
    };

    useEffect(() => {
        setMounted(true);
        const currentHour = new Date().getHours();
        if (currentHour >= 20 || currentHour < 6) {
            setDarkMode(true);
        } else {
            setDarkMode(false);
        }
    }, []);

    useEffect(() => {
        if (audioRef.current) {
            audioRef.current.volume = 0.5; // Set volume to 50%
            audioRef.current.play().catch((error) => {
                console.warn("Audio playback failed:", error);
            })
        }
    }, []);

    useEffect(() => {
        const handleScroll = () => {
            const SecondSectionElement = document.getElementById('SecondSection');
            const ThirdSectionElement = document.getElementById('ThirdSection');
            if (SecondSectionElement) {
                const rect = SecondSectionElement.getBoundingClientRect();
                const isVisible = rect.top <= window.innerHeight * 0.2;
                setHasScrolledToSecondSection(isVisible);
            }

            if (ThirdSectionElement) {
                const rect = ThirdSectionElement.getBoundingClientRect();
                const isVisible = rect.top <= window.innerHeight * 0.2;
                setHasScrolledToThirdSection(isVisible);
                if (isVisible) {
                    // for (let i = 0; i < 10; i++) {
                    //     setTimeout(() => {
                    //         if (celebrationRef.current) {
                    //             celebrationRef.current.trigger();
                    //         }
                    //     }, i * 1000);
                    // }
                    triggerCelebration();
                }
            }
        };

        window.addEventListener('scroll', handleScroll);
        handleScroll();
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    if (!mounted) {
        return null;
    }

    return (
        <>
            <div className='Main relative'>
                <div className={`sticky inset-0 ${hasScrolledToThirdSection ? "dimOpacity" : ""}`}>
                    {darkMode ? backgroundDark() : backgroundLight()}
                </div>
                <div className='relative mt-[-100vh]'>
                    <section className='firstSection'>
                        <div className={`${signature.className} signature_custom`}>GS</div>
                        <div className='name'>
                            <div className='HB_text'>{typewritter("Happy Birthday My dear Respected Mam")}</div>
                            <h1 className={`${Mandeep_name.className} mandeep_name`}>{typewritter("Mandeep Sharma")}</h1>
                            <div>{typewritter("I hope that GOD fulfills all of your wishes")}</div>
                        </div>
                    </section>
                    <section id='SecondSection' className='secondSection'>
                        <div>
                            {hasScrolledToSecondSection ?
                                <div>
                                    <div className='poetry'>
                                        {typewritter("In halls where quiet wisdom grows,")}
                                        {typewritter("A brighter light than morning glows.")}
                                        {typewritter("She guides with truth, so calm, so clear—")}
                                        {typewritter("My teacher kind, my mentor dear.")}
                                        <br />
                                        {typewritter("Her words, like streams, so gently flow,")}
                                        {typewritter("They teach me all I need to know.")}
                                        {typewritter("Through foolish talk and childish ways,")}
                                        {typewritter("She bears it all, yet never sways.")}
                                        <br />
                                        {typewritter("She hears the noise inside my mind,")}
                                        {typewritter("And answers softly, always kind.")}
                                        {typewritter("No scolding voice, no angry tone—")}
                                        {typewritter("She helps me stand, she makes me own.")}
                                        <br />
                                        {typewritter("When I fall short or lose my way,")}
                                        {typewritter("She shows the light, she doesn’t stray.")}
                                        {typewritter("Her lessons shape both heart and head,")}
                                        {typewritter("With wisdom in each word she’s said.")}
                                        <br />
                                        {typewritter("One day I felt too weak to rise,")}
                                        {typewritter("She saw the worry in my eyes.")}
                                        <br />
                                        {typewritter("She picks the call when no one would,")}
                                        {typewritter("She listens more than others could.")}
                                        {typewritter("She hears my dreams, both big and small,")}
                                        {typewritter("And never makes me feel too small.")}
                                        <br />
                                        {typewritter("So gentle, yet so firm and wise—")}
                                        {typewritter("With calm and stars behind her eyes.")}
                                        <br />
                                        {typewritter("No crown she wears, no grand display,")}
                                        {typewritter("Yet royalty walks in her way.")}
                                        <div className={`${Mandeep_name.className} text-[30px]`}>
                                            {typewritter("Mandeep Sharma")}
                                        </div>
                                        {typewritter("— grace refined,")}
                                        {typewritter("A rarer soul, you’ll never find.")}
                                    </div>
                                </div>
                                : <p>............</p>}
                        </div>
                    </section>
                    <section id="ThirdSection" className='thirdSection'>
                        <div>
                            {hasScrolledToThirdSection ?
                                <div className='flexContainer'>
                                    <div className={`CelebrationText ${Mandeep_other_name.className}`}>
                                        {typewritter("I wish you the happiest birthday, my dearest and most respected Ma’am.")}
                                        {typewritter(" MANDEEP SHARMA.")}
                                    </div>
                                </div> : <div></div>}
                            <Celebration ref={celebrationRef} />
                        </div>
                    </section>
                </div>
                <div>
                    <audio ref={audioRef} src="/music/background.mp3" loop autoPlay hidden />
                </div>
            </div>
        </>
    )
}

export default Page
