import { RFMData } from "@/types";

const randomInt = (min: number, max: number) => Math.floor(Math.random() * (max - min + 1)) + min;

const calculatePercentileScore = (value: number, sortedValues: number[], reverse = false): number => {
  if (sortedValues.length === 0) return 1;
  
  let index = sortedValues.findIndex(v => value <= v);
  if (index === -1) index = sortedValues.length;
  
  const percentile = index / sortedValues.length;
  const score = Math.min(Math.floor(percentile * 5) + 1, 5);
  
  return reverse ? (6 - score) : score;
};

export const generateMockData = (): RFMData[] => {
  const data: RFMData[] = [];
  for (let i = 1; i <= 100; i++) {
    data.push({
      id: i,
      recency: randomInt(1, 100),
      frequency: randomInt(1, 100),
      monetary: randomInt(100, 1000),
    });
  }
  return data;
};

export const normalizeData = (data: RFMData[]): RFMData[] => {
  if (data.length === 0) return [];
  
  const sortedFreq = [...data.map(d => d.frequency)].sort((a, b) => a - b);
  const sortedMon = [...data.map(d => d.monetary)].sort((a, b) => a - b);
  const sortedRec = [...data.map(d => d.recency)].sort((a, b) => a - b);

  return data.map(d => ({
    ...d,
    frequencyScore: calculatePercentileScore(d.frequency, sortedFreq),
    monetaryScore: calculatePercentileScore(d.monetary, sortedMon),
    recencyScore: calculatePercentileScore(d.recency, sortedRec, true),
  }));
};

export const normalizeRecency = (data: RFMData[]): RFMData[] => {
  if (data.length === 0) return [];
  
  const sortedRec = [...data.map(d => d.recency)].sort((a, b) => a - b);

  return data.map(d => ({
    ...d,
    recencyScore: calculatePercentileScore(d.recency, sortedRec, true),
  }));
};