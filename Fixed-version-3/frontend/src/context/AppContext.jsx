import React, { createContext, useContext, useState, useEffect } from 'react';
import { storageService } from '../services/storageService';
import { defaultManiFitnessCampaign } from '../data/mockCampaigns';

const AppContext = createContext(null);

export function AppProvider({ children }) {
  const [campaigns, setCampaigns] = useState(() => storageService.getCampaigns());
  const [activeCampaignId, setActiveCampaignId] = useState(() => storageService.getActiveCampaignId());
  const [settings, setSettings] = useState(() => storageService.getSettings());
  const [beginnerMode, setBeginnerMode] = useState(() => storageService.getSettings().beginnerMode ?? true);
  const [toast, setToast] = useState(null);
  const [isGenerating, setIsGenerating] = useState(false);
  const [generationFormTemp, setGenerationFormTemp] = useState(null);

  // Active campaign object
  const activeCampaign = campaigns.find(c => c.id === activeCampaignId) || campaigns[0] || defaultManiFitnessCampaign;

  // Persist settings changes
  useEffect(() => {
    storageService.saveSettings({ ...settings, beginnerMode });
  }, [settings, beginnerMode]);

  const showToast = (message, type = 'success') => {
    setToast({ message, type, id: Date.now() });
    setTimeout(() => {
      setToast(prev => (prev?.id ? null : prev));
    }, 3500);
  };

  const hideToast = () => setToast(null);

  const selectActiveCampaign = (id) => {
    storageService.setActiveCampaignId(id);
    setActiveCampaignId(id);
  };

  const saveNewCampaign = (newCampaign) => {
    const updated = storageService.saveCampaign(newCampaign);
    setCampaigns(updated);
    setActiveCampaignId(newCampaign.id);
    showToast(`Campaign for "${newCampaign.businessName}" generated successfully!`, 'success');
  };

  const updateActiveCampaign = (updatedFields) => {
    if (!activeCampaign) return;
    const updated = { ...activeCampaign, ...updatedFields, lastUpdated: new Date().toISOString() };
    const updatedList = storageService.saveCampaign(updated);
    setCampaigns(updatedList);
    showToast('Campaign updated', 'info');
  };

  const duplicateCampaign = (id) => {
    const duplicated = storageService.duplicateCampaign(id);
    const updated = storageService.getCampaigns();
    setCampaigns(updated);
    setActiveCampaignId(duplicated.id);
    showToast(`Duplicated as "${duplicated.businessName}"`, 'success');
    return duplicated;
  };

  const deleteCampaign = (id) => {
    const updated = storageService.deleteCampaign(id);
    setCampaigns(updated);
    if (activeCampaignId === id) {
      const nextActive = updated[0]?.id || defaultManiFitnessCampaign.id;
      setActiveCampaignId(nextActive);
      storageService.setActiveCampaignId(nextActive);
    }
    showToast('Campaign deleted', 'info');
  };

  const toggleBeginnerMode = () => {
    setBeginnerMode(prev => {
      const next = !prev;
      showToast(next ? 'Beginner Mode ON: Marketing tooltips enabled' : 'Beginner Mode OFF', 'info');
      return next;
    });
  };

  const updateSettings = (newSettings) => {
    const updated = { ...settings, ...newSettings };
    setSettings(updated);
    storageService.saveSettings(updated);
    showToast('Settings saved successfully', 'success');
  };

  const resetAllData = () => {
    const reset = storageService.resetAllData();
    setCampaigns(reset);
    setActiveCampaignId(defaultManiFitnessCampaign.id);
    showToast('Reset to demo campaigns', 'info');
  };

  return (
    <AppContext.Provider
      value={{
        campaigns,
        activeCampaign,
        activeCampaignId,
        selectActiveCampaign,
        saveNewCampaign,
        updateActiveCampaign,
        duplicateCampaign,
        deleteCampaign,
        beginnerMode,
        toggleBeginnerMode,
        setBeginnerMode,
        settings,
        updateSettings,
        toast,
        showToast,
        hideToast,
        resetAllData,
        isGenerating,
        setIsGenerating,
        generationFormTemp,
        setGenerationFormTemp
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
}
