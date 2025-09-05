import React, { useState } from 'react';
import { Card } from '@/components/ui/card';
import { Switch } from '@/components/ui/switch';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Settings, Zap, Shield, Wifi } from 'lucide-react';

export const VPNSettings: React.FC = () => {
  const [autoConnect, setAutoConnect] = useState(false);
  const [killSwitch, setKillSwitch] = useState(true);
  const [selectedProtocol, setSelectedProtocol] = useState<'openvpn' | 'wireguard'>('wireguard');

  const protocols = [
    {
      id: 'wireguard' as const,
      name: 'WireGuard',
      description: 'Modern, fast, and secure',
      recommended: true,
    },
    {
      id: 'openvpn' as const,
      name: 'OpenVPN',
      description: 'Reliable and widely compatible',
      recommended: false,
    },
  ];

  return (
    <Card className="p-6 bg-card/50 backdrop-blur-sm border-border/50">
      <div className="flex items-center space-x-2 mb-6">
        <Settings className="w-5 h-5 text-primary" />
        <h3 className="text-lg font-semibold">VPN Settings</h3>
      </div>

      <div className="space-y-6">
        {/* Auto-connect Setting */}
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="p-2 rounded-full bg-primary/10">
              <Zap className="w-4 h-4 text-primary" />
            </div>
            <div>
              <p className="font-medium">Auto-connect on startup</p>
              <p className="text-sm text-muted-foreground">
                Automatically connect when app starts
              </p>
            </div>
          </div>
          <Switch
            checked={autoConnect}
            onCheckedChange={setAutoConnect}
          />
        </div>

        {/* Kill Switch Setting */}
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="p-2 rounded-full bg-destructive/10">
              <Shield className="w-4 h-4 text-destructive" />
            </div>
            <div>
              <p className="font-medium">Kill Switch</p>
              <p className="text-sm text-muted-foreground">
                Block internet if VPN disconnects unexpectedly
              </p>
            </div>
          </div>
          <Switch
            checked={killSwitch}
            onCheckedChange={setKillSwitch}
          />
        </div>

        {/* Protocol Selection */}
        <div className="space-y-3">
          <div className="flex items-center space-x-2">
            <Wifi className="w-4 h-4 text-primary" />
            <p className="font-medium">Protocol Selection</p>
          </div>
          <div className="space-y-2">
            {protocols.map((protocol) => (
              <Button
                key={protocol.id}
                variant={selectedProtocol === protocol.id ? "secondary" : "ghost"}
                className="w-full justify-between p-4 h-auto"
                onClick={() => setSelectedProtocol(protocol.id)}
              >
                <div className="text-left">
                  <div className="flex items-center space-x-2">
                    <span className="font-medium">{protocol.name}</span>
                    {protocol.recommended && (
                      <Badge variant="secondary" className="bg-vpn-success/20 text-vpn-success text-xs">
                        Recommended
                      </Badge>
                    )}
                  </div>
                  <p className="text-sm text-muted-foreground">
                    {protocol.description}
                  </p>
                </div>
                {selectedProtocol === protocol.id && (
                  <div className="w-2 h-2 rounded-full bg-primary" />
                )}
              </Button>
            ))}
          </div>
        </div>

        {/* Status Summary */}
        <div className="pt-4 border-t border-border/50">
          <div className="grid grid-cols-2 gap-4 text-sm">
            <div>
              <p className="text-muted-foreground">Auto-connect</p>
              <p className="font-medium">
                {autoConnect ? 'Enabled' : 'Disabled'}
              </p>
            </div>
            <div>
              <p className="text-muted-foreground">Kill Switch</p>
              <p className="font-medium">
                {killSwitch ? 'Active' : 'Inactive'}
              </p>
            </div>
          </div>
        </div>
      </div>
    </Card>
  );
};