import { useState, useEffect } from 'react';
import { Call, CallSummary } from '../types/Call';
import { loadCalls, saveCalls, generateId } from '../utils/storage';

export const useCalls = () => {
  const [calls, setCalls] = useState<Call[]>([]);

  useEffect(() => {
    setCalls(loadCalls());
  }, []);

  useEffect(() => {
    saveCalls(calls);
  }, [calls]);

  const addCall = (callData: Omit<Call, 'id' | 'createdAt' | 'updatedAt'>) => {
    const newCall: Call = {
      ...callData,
      id: generateId(),
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };
    setCalls(prev => [newCall, ...prev]);
  };

  const updateCall = (id: string, callData: Omit<Call, 'id' | 'createdAt' | 'updatedAt'>) => {
    setCalls(prev => prev.map(call => 
      call.id === id 
        ? { ...call, ...callData, updatedAt: new Date().toISOString() }
        : call
    ));
  };

  const deleteCall = (id: string) => {
    setCalls(prev => prev.filter(call => call.id !== id));
  };

  const getTodaysSummary = (): CallSummary => {
    const today = new Date().toDateString();
    const todaysCalls = calls.filter(call => 
      new Date(call.createdAt).toDateString() === today
    );

    const summary: CallSummary = {
      total: todaysCalls.length,
      pending: 0,
      resolved: 0,
      investigating: 0,
      provinces: {}
    };

    todaysCalls.forEach(call => {
      summary[call.status]++;
      summary.provinces[call.province] = (summary.provinces[call.province] || 0) + 1;
    });

    return summary;
  };

  return {
    calls,
    addCall,
    updateCall,
    deleteCall,
    getTodaysSummary
  };
};