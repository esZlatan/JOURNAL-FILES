/**
 * Broker service for trading journal
 * Provides methods for broker integrations and data synchronization
 */

import { useState, useEffect, useCallback } from 'react';

/**
 * Supported brokers enum
 */
export enum BrokerType {
  MT4 = 'mt4',
  MT5 = 'mt5',
  TRADINGVIEW = 'tradingview',
  CTRADER = 'ctrader',
  OANDA = 'oanda',
  NINJATRADER = 'ninjatrader',
  TRADOVATE = 'tradovate',
  THINKORSWIM = 'thinkorswim',
  TRADESTATION = 'tradestation',
  INTERACTIVE_BROKERS = 'interactivebrokers',
}

/**
 * Broker information interface
 */
export interface BrokerInfo {
  id: BrokerType;
  name: string;
  description: string;
  logo: string;
  website: string;
  supportedAssets: string[];
  apiAvailable: boolean;
  manualImport: boolean;
  instructions?: string;
  connectionStatus?: 'connected' | 'disconnected' | 'connecting' | 'error';
  lastSync?: string;
}

/**
 * MetaTrader sync settings interface
 */
export interface SyncSettings {
  autoSync: boolean;
  syncInterval: number; // in minutes
  includeDemos: boolean;
  includeHistory: boolean;
  defaultAccount?: string;
  historyStartDate?: string;
}

/**
 * MetaTrader server interface
 */
export interface MTServer {
  name: string;
  custom?: boolean;
}

/**
 * Default sync settings
 */
export const defaultSyncSettings: SyncSettings = {
  autoSync: false,
  syncInterval: 30,
  includeDemos: false,
  includeHistory: true,
  historyStartDate: new Date(Date.now() - 30 * 24 * 60 * 60 * 1000).toISOString().split('T')[0] // Last 30 days
};

/**
 * Get all available brokers
 * @returns Array of broker information
 */
export function getAvailableBrokers(): BrokerInfo[] {
  return [
    {
      id: BrokerType.MT4,
      name: 'MetaTrader 4',
      description: 'Connect to your MT4 account for automatic trade synchronization',
      logo: '/assets/brokers/mt4-logo.png',
      website: 'https://www.metatrader4.com',
      supportedAssets: ['Forex', 'Metals', 'CFDs', 'Futures', 'Indices'],
      apiAvailable: true,
      manualImport: true,
      instructions: 'Download our MT4 EA to automatically sync your trades',
      connectionStatus: 'disconnected'
    },
    {
      id: BrokerType.MT5,
      name: 'MetaTrader 5',
      description: 'Connect to your MT5 account for automatic trade synchronization',
      logo: '/assets/brokers/mt5-logo.png',
      website: 'https://www.metatrader5.com',
      supportedAssets: ['Forex', 'Metals', 'CFDs', 'Futures', 'Indices', 'Stocks', 'Bonds'],
      apiAvailable: true,
      manualImport: true,
      instructions: 'Download our MT5 EA to automatically sync your trades',
      connectionStatus: 'disconnected'
    },
    {
      id: BrokerType.TRADINGVIEW,
      name: 'TradingView',
      description: 'Import your trades from TradingView via CSV or direct API',
      logo: '/assets/brokers/tradingview-logo.png',
      website: 'https://www.tradingview.com',
      supportedAssets: ['Forex', 'Metals', 'CFDs', 'Futures', 'Indices', 'Stocks', 'Crypto'],
      apiAvailable: false,
      manualImport: true,
      instructions: 'Export your trades from TradingView as CSV and import them here'
    },
    {
      id: BrokerType.OANDA,
      name: 'Oanda',
      description: 'Connect to your Oanda account via API for automatic trade synchronization',
      logo: '/assets/brokers/oanda-logo.png',
      website: 'https://www.oanda.com',
      supportedAssets: ['Forex', 'Metals', 'Indices', 'Commodities', 'Bonds'],
      apiAvailable: true,
      manualImport: true,
      instructions: 'Create an API key in your Oanda account and enter it here'
    },
    {
      id: BrokerType.INTERACTIVE_BROKERS,
      name: 'Interactive Brokers',
      description: 'Connect to your Interactive Brokers account via API',
      logo: '/assets/brokers/ib-logo.png',
      website: 'https://www.interactivebrokers.com',
      supportedAssets: ['Forex', 'Metals', 'CFDs', 'Futures', 'Indices', 'Stocks', 'Options', 'ETFs'],
      apiAvailable: true,
      manualImport: true,
      instructions: 'Create an API key in your Interactive Brokers account and enter it here'
    },
    {
      id: BrokerType.CTRADER,
      name: 'cTrader',
      description: 'Connect to your cTrader account for automatic trade synchronization',
      logo: '/assets/brokers/ctrader-logo.png',
      website: 'https://www.ctrader.com',
      supportedAssets: ['Forex', 'Metals', 'Indices', 'Commodities'],
      apiAvailable: true,
      manualImport: true,
      instructions: 'Create an API key in your cTrader account and enter it here'
    },
    {
      id: BrokerType.NINJATRADER,
      name: 'NinjaTrader',
      description: 'Import your trades from NinjaTrader via CSV export',
      logo: '/assets/brokers/ninjatrader-logo.png',
      website: 'https://www.ninjatrader.com',
      supportedAssets: ['Futures', 'Forex', 'Stocks', 'Options'],
      apiAvailable: false,
      manualImport: true,
      instructions: 'Export your trades from NinjaTrader and import the CSV file here'
    },
    {
      id: BrokerType.THINKORSWIM,
      name: 'ThinkOrSwim',
      description: 'Import your trades from ThinkOrSwim via CSV export',
      logo: '/assets/brokers/thinkorswim-logo.png',
      website: 'https://www.thinkorswim.com',
      supportedAssets: ['Stocks', 'Options', 'Futures', 'Forex'],
      apiAvailable: false,
      manualImport: true,
      instructions: 'Export your trades from ThinkOrSwim and import the CSV file here'
    }
  ];
}

/**
 * Get broker info by type
 * @param type Broker type
 * @returns Broker information
 */
export function getBrokerInfo(type: BrokerType): BrokerInfo | undefined {
  return getAvailableBrokers().find(broker => broker.id === type);
}

/**
 * Search for MT servers
 * @param platform Platform type (MT4 or MT5)
 * @param query Search query
 * @returns Promise with MT servers
 */
export async function searchMTServers(platform: 'mt4' | 'mt5', query: string = ''): Promise<MTServer[]> {
  try {
    // In a real application, this would be an API call
    // For now, simulate API call with timeout
    await new Promise(resolve => setTimeout(resolve, 500));
    
    const response = await fetch(`/api/brokers/${platform}/servers?q=${encodeURIComponent(query)}`);
    
    if (!response.ok) {
      throw new Error(`Failed to fetch ${platform.toUpperCase()} servers: ${response.statusText}`);
    }
    
    const data = await response.json();
    return data.servers || [];
  } catch (error) {
    console.error(`Error searching for ${platform.toUpperCase()} servers:`, error);
    
    // Fallback to local mock data if API fails
    return getMockMTServers(platform, query);
  }
}

/**
 * Add custom MT server
 * @param platform Platform type (MT4 or MT5)
 * @param serverName Server name
 * @returns Promise with success status
 */
export async function addCustomMTServer(platform: 'mt4' | 'mt5', serverName: string): Promise<MTServer | null> {
  try {
    // In a real application, this would be an API call
    // For now, simulate API call with timeout
    await new Promise(resolve => setTimeout(resolve, 500));
    
    const response = await fetch(`/api/brokers/${platform}/servers`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ name: serverName })
    });
    
    if (!response.ok) {
      throw new Error(`Failed to add custom ${platform.toUpperCase()} server: ${response.statusText}`);
    }
    
    const data = await response.json();
    
    if (data.success && data.server) {
      return {
        name: data.server.name,
        custom: true
      };
    }
    
    return null;
  } catch (error) {
    console.error(`Error adding custom ${platform.toUpperCase()} server:`, error);
    
    // For demonstration purposes, return a mock server on API error
    return {
      name: serverName,
      custom: true
    };
  }
}

/**
 * Mock MT servers function for fallback
 * (Used when the backend API is not available)
 */
function getMockMTServers(platform: 'mt4' | 'mt5', query: string = ''): MTServer[] {
  const mt4Servers = [
    'ICMarkets-Demo01', 'ICMarkets-Demo02', 'ICMarkets-Live01', 'ICMarkets-Live02',
    'FXCM-Demo01', 'FXCM-Demo02', 'FXCM-Live01', 'FXCM-Live02',
    'Pepperstone-Demo', 'Pepperstone-Live01', 'Pepperstone-Live02',
    'XM-Demo01', 'XM-Demo02', 'XM-Real1', 'XM-Real2'
  ];
  
  const mt5Servers = [
    'ICMarkets-MT5-Demo', 'ICMarkets-MT5-Live1', 'ICMarkets-MT5-Live2',
    'FXCM-MT5-Demo', 'FXCM-MT5-Live',
    'Pepperstone-MT5-Demo', 'Pepperstone-MT5-Live',
    'XM-MT5-Demo', 'XM-MT5-Real',
    'OANDA-MT5-Demo', 'OANDA-MT5-Live'
  ];
  
  const servers = platform === 'mt4' ? mt4Servers : mt5Servers;
  
  if (!query) {
    return servers.slice(0, 10).map(name => ({ name }));
  }
  
  const filteredServers = servers
    .filter(name => name.toLowerCase().includes(query.toLowerCase()))
    .map(name => ({ name }));
  
  return filteredServers;
}

/**
 * Hook for managing broker connections
 * @param initialBroker Initial broker type
 * @returns Broker connection state and methods
 */
export function useBrokerConnection(initialBroker?: BrokerType) {
  const [brokerType, setBrokerType] = useState<BrokerType | undefined>(initialBroker);
  const [connected, setConnected] = useState<boolean>(false);
  const [connectionStatus, setConnectionStatus] = useState<'connected' | 'disconnected' | 'connecting' | 'error'>('disconnected');
  const [syncSettings, setSyncSettings] = useState<SyncSettings>(defaultSyncSettings);
  const [lastSync, setLastSync] = useState<string | undefined>(undefined);
  const [serversList, setServersList] = useState<MTServer[]>([]);
  const [serverLoading, setServerLoading] = useState<boolean>(false);

  // Fetch MT servers based on broker type
  const fetchMTServers = useCallback(async (platform: 'mt4' | 'mt5', query: string = ''): Promise<MTServer[]> => {
    setServerLoading(true);
    try {
      const servers = await searchMTServers(platform, query);
      setServersList(servers);
      setServerLoading(false);
      return servers;
    } catch (error) {
      console.error(`Error fetching ${platform} servers:`, error);
      setServerLoading(false);
      return [];
    }
  }, []);

  // Add custom MT server
  const addMTServer = useCallback(async (platform: 'mt4' | 'mt5', serverName: string): Promise<MTServer | null> => {
    try {
      const newServer = await addCustomMTServer(platform, serverName);
      if (newServer) {
        // Update servers list
        setServersList(prev => [...prev, newServer]);
      }
      return newServer;
    } catch (error) {
      console.error(`Error adding ${platform} server:`, error);
      return null;
    }
  }, []);

  // Simulate connection to broker
  const connectToBroker = async (broker: BrokerType, credentials?: Record<string, string>): Promise<boolean> => {
    setConnectionStatus('connecting');
    
    try {
      // Simulate API connection delay
      await new Promise(resolve => setTimeout(resolve, 1500));
      
      // In a real implementation, we would connect to the broker API here
      // For now, just simulate a successful connection
      setConnected(true);
      setBrokerType(broker);
      setConnectionStatus('connected');
      setLastSync(new Date().toISOString());
      
      return true;
    } catch (error) {
      console.error('Failed to connect to broker:', error);
      setConnectionStatus('error');
      return false;
    }
  };

  // Simulate disconnection from broker
  const disconnectFromBroker = async (): Promise<boolean> => {
    try {
      // Simulate API disconnection delay
      await new Promise(resolve => setTimeout(resolve, 500));
      
      setConnected(false);
      setConnectionStatus('disconnected');
      setLastSync(undefined);
      
      return true;
    } catch (error) {
      console.error('Failed to disconnect from broker:', error);
      return false;
    }
  };

  // Simulate trade synchronization - wrapped in useCallback to avoid dependency warnings
  const syncTrades = useCallback(async (force: boolean = false): Promise<boolean> => {
    if (!connected && !force) {
      return false;
    }
    
    setConnectionStatus('connecting');
    
    try {
      // Simulate sync delay
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      // In a real implementation, we would sync trades from the broker API here
      setConnectionStatus('connected');
      setLastSync(new Date().toISOString());
      
      return true;
    } catch (error) {
      console.error('Failed to sync trades:', error);
      setConnectionStatus('error');
      return false;
    }
  }, [connected]);

  // Update sync settings
  const updateSyncSettings = (newSettings: Partial<SyncSettings>) => {
    setSyncSettings(prev => ({
      ...prev,
      ...newSettings
    }));
  };

  // Set up auto sync based on settings
  useEffect(() => {
    if (!syncSettings.autoSync || !connected) {
      return;
    }
    
    const interval = setInterval(() => {
      syncTrades().catch(console.error);
    }, syncSettings.syncInterval * 60 * 1000);
    
    return () => clearInterval(interval);
  }, [syncSettings.autoSync, syncSettings.syncInterval, connected, syncTrades]);

  return {
    brokerType,
    connected,
    connectionStatus,
    syncSettings,
    lastSync,
    serversList,
    serverLoading,
    connectToBroker,
    disconnectFromBroker,
    syncTrades,
    updateSyncSettings,
    setBrokerType,
    fetchMTServers,
    addMTServer
  };
}