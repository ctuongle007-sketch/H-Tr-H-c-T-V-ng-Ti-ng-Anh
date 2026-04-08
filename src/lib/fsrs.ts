import { FSRSData } from '../types';

export const INITIAL_EASE = 2.5;
export const MIN_EASE = 1.3;

export function schedule(data: FSRSData, rating: 1 | 2 | 3 | 4): FSRSData {
  let { interval, repetition, ease } = data;

  if (rating >= 3) { // Good or Easy
    if (repetition === 0) {
      interval = 1;
    } else if (repetition === 1) {
      interval = 6;
    } else {
      interval = Math.round(interval * ease);
    }
    repetition += 1;
  } else { // Again or Hard
    repetition = 0;
    interval = 1;
  }

  // Adjust ease
  if (rating === 1) ease -= 0.2;
  if (rating === 2) ease -= 0.15;
  if (rating === 4) ease += 0.15;
  
  ease = Math.max(MIN_EASE, ease);

  const nextReview = Date.now() + interval * 24 * 60 * 60 * 1000;

  return {
    ...data,
    interval,
    repetition,
    ease,
    nextReview
  };
}

export function createInitialFSRS(wordId: string): FSRSData {
  return {
    wordId,
    interval: 0,
    repetition: 0,
    ease: INITIAL_EASE,
    nextReview: Date.now()
  };
}
