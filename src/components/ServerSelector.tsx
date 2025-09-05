import React from 'react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { MapPin, Wifi, Activity } from 'lucide-react';

interface Server {
  id: string;
  name: string;
  country: string;
  flag: string;
  ping: number;
  load: number;
}

interface ServerSelectorProps {
  servers: Server[];
  selectedServer: string;
  onServerSelect: (serverId: string) => void;
  isConnected: boolean;
}

export const ServerSelector: React.FC<ServerSelectorProps> = ({
  servers,
  selectedServer,
  onServerSelect,
  isConnected,
}) => {
  const getLoadColor = (load: number) => {
    if (load < 30) return 'text-vpn-success';
    if (load < 70) return 'text-vpn-warning';
    return 'text-destructive';
  };

  const getPingColor = (ping: number) => {
    if (ping < 50) return 'text-vpn-success';
    if (ping < 100) return 'text-vpn-warning';
    return 'text-destructive';
  };

  return (
    <Card className="p-6 bg-card/50 backdrop-blur-sm border-border/50">
      <div className="flex items-center space-x-2 mb-4">
        <MapPin className="w-5 h-5 text-primary" />
        <h3 className="text-lg font-semibold">Server Locations</h3>
      </div>
      
      <div className="space-y-2 max-h-64 overflow-y-auto">
        {servers.map((server) => (
          <Button
            key={server.id}
            variant={server.name === selectedServer ? "secondary" : "ghost"}
            className="w-full justify-between p-3 h-auto"
            onClick={() => onServerSelect(server.name)}
            disabled={isConnected}
          >
            <div className="flex items-center space-x-3">
              <span className="text-2xl">{server.flag}</span>
              <div className="text-left">
                <p className="font-medium">{server.name}</p>
                <p className="text-sm text-muted-foreground">{server.country}</p>
              </div>
            </div>
            
            <div className="flex items-center space-x-4">
              <div className="flex items-center space-x-1">
                <Activity className="w-4 h-4" />
                <span className={`text-sm font-medium ${getPingColor(server.ping)}`}>
                  {server.ping}ms
                </span>
              </div>
              <div className="flex items-center space-x-1">
                <Wifi className="w-4 h-4" />
                <span className={`text-sm font-medium ${getLoadColor(server.load)}`}>
                  {server.load}%
                </span>
              </div>
              {server.name === selectedServer && (
                <Badge variant="secondary" className="bg-primary/20 text-primary">
                  Selected
                </Badge>
              )}
            </div>
          </Button>
        ))}
      </div>
    </Card>
  );
};