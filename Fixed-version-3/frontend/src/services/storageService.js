import { sampleCampaignsList, defaultManiFitnessCampaign } from '../data/mockCampaigns.js';

const STORAGE_KEY_CAMPAIGNS = 'adpilot_campaigns_v1';
const STORAGE_KEY_SETTINGS = 'adpilot_settings_v1';
const STORAGE_KEY_ACTIVE_ID = 'adpilot_active_campaign_id_v1';

export const storageService = {
  getCampaigns() {
    try {
      const stored = localStorage.getItem(STORAGE_KEY_CAMPAIGNS);
      if (!stored) {
        // Initialize with sample list
        localStorage.setItem(STORAGE_KEY_CAMPAIGNS, JSON.stringify(sampleCampaignsList));
        return sampleCampaignsList;
      }
      return JSON.parse(stored);
    } catch (e) {
      console.error('Error reading campaigns from localStorage:', e);
      return sampleCampaignsList;
    }
  },

  getCampaignById(id) {
    const campaigns = this.getCampaigns();
    const found = campaigns.find(c => c.id === id);
    return found || defaultManiFitnessCampaign;
  },

  saveCampaign(campaign) {
    try {
      const campaigns = this.getCampaigns();
      const index = campaigns.findIndex(c => c.id === campaign.id);
      let updated;
      if (index >= 0) {
        updated = [...campaigns];
        updated[index] = { ...campaign, lastUpdated: new Date().toISOString() };
      } else {
        updated = [campaign, ...campaigns];
      }
      localStorage.setItem(STORAGE_KEY_CAMPAIGNS, JSON.stringify(updated));
      localStorage.setItem(STORAGE_KEY_ACTIVE_ID, campaign.id);
      return updated;
    } catch (e) {
      console.error('Error saving campaign:', e);
      return this.getCampaigns();
    }
  },

  duplicateCampaign(id) {
    const campaign = this.getCampaignById(id);
    const duplicated = {
      ...campaign,
      id: `camp-${Date.now()}`,
      businessName: `${campaign.businessName} (Copy)`,
      createdAt: new Date().toISOString(),
      lastUpdated: new Date().toISOString(),
    };
    this.saveCampaign(duplicated);
    return duplicated;
  },

  deleteCampaign(id) {
    try {
      const campaigns = this.getCampaigns();
      const updated = campaigns.filter(c => c.id !== id);
      localStorage.setItem(STORAGE_KEY_CAMPAIGNS, JSON.stringify(updated));
      return updated;
    } catch (e) {
      console.error('Error deleting campaign:', e);
      return this.getCampaigns();
    }
  },

  getActiveCampaignId() {
    return localStorage.getItem(STORAGE_KEY_ACTIVE_ID) || defaultManiFitnessCampaign.id;
  },

  setActiveCampaignId(id) {
    localStorage.setItem(STORAGE_KEY_ACTIVE_ID, id);
  },

  getSettings() {
    try {
      const stored = localStorage.getItem(STORAGE_KEY_SETTINGS);
      if (stored) return JSON.parse(stored);
    } catch (e) {}
    return {
      currency: 'INR',
      currencySymbol: '₹',
      defaultLocation: 'India',
      beginnerMode: true,
      darkMode: true,
      autoExplainJargon: true,
      enableAnimations: true
    };
  },

  saveSettings(settings) {
    try {
      localStorage.setItem(STORAGE_KEY_SETTINGS, JSON.stringify(settings));
    } catch (e) {
      console.error('Error saving settings:', e);
    }
  },

  resetAllData() {
    localStorage.setItem(STORAGE_KEY_CAMPAIGNS, JSON.stringify(sampleCampaignsList));
    localStorage.setItem(STORAGE_KEY_ACTIVE_ID, defaultManiFitnessCampaign.id);
    return sampleCampaignsList;
  }
};
