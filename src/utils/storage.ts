import { Call } from '../types/Call';

const STORAGE_KEY = 'call-manager-data';

export const loadCalls = (): Call[] => {
  try {
    const data = localStorage.getItem(STORAGE_KEY);
    return data ? JSON.parse(data) : [];
  } catch (error) {
    console.error('Error loading calls:', error);
    return [];
  }
};

export const saveCalls = (calls: Call[]): void => {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(calls));
  } catch (error) {
    console.error('Error saving calls:', error);
  }
};

export const generateId = (): string => {
  return Date.now().toString(36) + Math.random().toString(36).substr(2);
};