import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Shield, ShieldCheck, Power } from 'lucide-react';
import { cn } from '@/lib/utils';

interface VPNConnectProps {
  onConnectionChange: (connected: boolean) => void;
}

export const VPNConnect: React.FC<VPNConnectProps> = ({ onConnectionChange }) => {
  const [isConnected, setIsConnected] = useState(false);
  const [isConnecting, setIsConnecting] = useState(false);

  const handleConnect = async () => {
    if (isConnected) {
      // Disconnect
      setIsConnecting(true);
      setTimeout(() => {
        setIsConnected(false);
        setIsConnecting(false);
        onConnectionChange(false);
      }, 1500);
    } else {
      // Connect
      setIsConnecting(true);
      setTimeout(() => {
        setIsConnected(true);
        setIsConnecting(false);
        onConnectionChange(true);
      }, 2000);
    }
  };

  return (
    <div className="flex flex-col items-center space-y-6">
      <div className="relative">
        <Button
          onClick={handleConnect}
          size="lg"
          disabled={isConnecting}
          className={cn(
            "w-32 h-32 rounded-full text-lg font-semibold transition-all duration-300",
            "hover:scale-105 active:scale-95",
            isConnected
              ? "bg-vpn-gradient-success hover:bg-vpn-gradient-success shadow-lg"
              : "bg-vpn-gradient-primary hover:bg-vpn-gradient-primary shadow-vpn-shadow",
            isConnecting && "animate-pulse-glow",
            isConnected && "shadow-vpn-glow"
          )}
        >
          <div className="flex flex-col items-center space-y-2">
            {isConnecting ? (
              <Power className="w-8 h-8 animate-spin" />
            ) : isConnected ? (
              <ShieldCheck className="w-8 h-8" />
            ) : (
              <Shield className="w-8 h-8" />
            )}
            <span className="text-sm">
              {isConnecting
                ? 'Connecting...'
                : isConnected
                ? 'Connected'
                : 'Connect'}
            </span>
          </div>
        </Button>
      </div>

      <div className="text-center space-y-2">
        <div
          className={cn(
            "text-sm font-medium px-3 py-1 rounded-full",
            isConnected
              ? "text-vpn-success-foreground bg-vpn-success/20"
              : "text-muted-foreground bg-muted/20"
          )}
        >
          {isConnected ? '🔒 Secure Connection Active' : '🔓 Not Protected'}
        </div>
        <p className="text-muted-foreground text-sm">
          {isConnected
            ? 'Your connection is encrypted and secure'
            : 'Tap to connect and protect your data'}
        </p>
      </div>
    </div>
  );
};