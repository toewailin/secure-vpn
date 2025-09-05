import React, { useState } from 'react';
import { VPNConnect } from '@/components/VPNConnect';
import { ConnectionStatus } from '@/components/ConnectionStatus';
import { ServerSelector } from '@/components/ServerSelector';
import { DataUsage } from '@/components/DataUsage';
import { VPNSettings } from '@/components/VPNSettings';
import { Shield } from 'lucide-react';

const mockServers = [
  { id: '1', name: 'New York', country: 'United States', flag: '🇺🇸', ping: 23, load: 45 },
  { id: '2', name: 'London', country: 'United Kingdom', flag: '🇬🇧', ping: 67, load: 32 },
  { id: '3', name: 'Tokyo', country: 'Japan', flag: '🇯🇵', ping: 89, load: 78 },
  { id: '4', name: 'Sydney', country: 'Australia', flag: '🇦🇺', ping: 156, load: 23 },
  { id: '5', name: 'Toronto', country: 'Canada', flag: '🇨🇦', ping: 34, load: 56 },
  { id: '6', name: 'Frankfurt', country: 'Germany', flag: '🇩🇪', ping: 45, load: 34 },
];

const Index = () => {
  const [isConnected, setIsConnected] = useState(false);
  const [selectedServer, setSelectedServer] = useState('New York');
  
  const currentIP = '185.232.23.147';
  const originalIP = '192.168.1.101';

  const handleConnectionChange = (connected: boolean) => {
    setIsConnected(connected);
  };

  const handleServerSelect = (serverName: string) => {
    setSelectedServer(serverName);
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b border-border/50 bg-card/30 backdrop-blur-sm">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center space-x-3">
            <div className="p-2 rounded-lg bg-vpn-gradient-primary">
              <Shield className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 className="text-xl font-bold">SecureVPN</h1>
              <p className="text-sm text-muted-foreground">Your privacy, protected</p>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-8">
        <div className="max-w-6xl mx-auto space-y-8">
          {/* Hero Section with Connect Button */}
          <div className="text-center space-y-8">
            <VPNConnect onConnectionChange={handleConnectionChange} />
          </div>

          {/* Connection Status */}
          <ConnectionStatus
            isConnected={isConnected}
            selectedServer={selectedServer}
            currentIP={currentIP}
            originalIP={originalIP}
          />

          {/* Main Grid Layout */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Left Column */}
            <div className="space-y-6">
              <ServerSelector
                servers={mockServers}
                selectedServer={selectedServer}
                onServerSelect={handleServerSelect}
                isConnected={isConnected}
              />
            </div>

            {/* Right Column */}
            <div className="space-y-6">
              <DataUsage isConnected={isConnected} />
              <VPNSettings />
            </div>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="border-t border-border/50 bg-card/30 backdrop-blur-sm mt-16">
        <div className="container mx-auto px-4 py-6">
          <div className="text-center text-sm text-muted-foreground">
            <p>© 2024 SecureVPN. Your data is encrypted and secure.</p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Index;
