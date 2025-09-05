import React from 'react';
import { Card } from '@/components/ui/card';
import { Globe, MapPin, Wifi } from 'lucide-react';

interface ConnectionStatusProps {
  isConnected: boolean;
  selectedServer: string;
  currentIP: string;
  originalIP: string;
}

export const ConnectionStatus: React.FC<ConnectionStatusProps> = ({
  isConnected,
  selectedServer,
  currentIP,
  originalIP,
}) => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
      <Card className="p-4 bg-card/50 backdrop-blur-sm border-border/50">
        <div className="flex items-center space-x-3">
          <div className="p-2 rounded-full bg-primary/10">
            <Globe className="w-5 h-5 text-primary" />
          </div>
          <div>
            <p className="text-sm text-muted-foreground">Current IP</p>
            <p className="font-mono text-sm font-medium">
              {isConnected ? currentIP : originalIP}
            </p>
          </div>
        </div>
      </Card>

      <Card className="p-4 bg-card/50 backdrop-blur-sm border-border/50">
        <div className="flex items-center space-x-3">
          <div className="p-2 rounded-full bg-primary/10">
            <MapPin className="w-5 h-5 text-primary" />
          </div>
          <div>
            <p className="text-sm text-muted-foreground">Server Location</p>
            <p className="text-sm font-medium">
              {isConnected ? selectedServer : 'Not Connected'}
            </p>
          </div>
        </div>
      </Card>

      <Card className="p-4 bg-card/50 backdrop-blur-sm border-border/50">
        <div className="flex items-center space-x-3">
          <div className="p-2 rounded-full bg-primary/10">
            <Wifi className="w-5 h-5 text-primary" />
          </div>
          <div>
            <p className="text-sm text-muted-foreground">Status</p>
            <p className="text-sm font-medium">
              {isConnected ? (
                <span className="text-vpn-success">Protected</span>
              ) : (
                <span className="text-vpn-warning">Unprotected</span>
              )}
            </p>
          </div>
        </div>
      </Card>
    </div>
  );
};