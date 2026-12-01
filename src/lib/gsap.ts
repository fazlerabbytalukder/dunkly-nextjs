'use client';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SplitText } from 'gsap/SplitText';
import { useGSAP } from '@gsap/react';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger, SplitText, useGSAP);
  // shared animation code targets elements that only exist on some pages
  gsap.config({ nullTargetWarn: false });
}

export { gsap, ScrollTrigger, SplitText, useGSAP };
