import React, { useState, useEffect } from 'react';
import { Card } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { ArrowUp, ArrowDown, Clock } from 'lucide-react';

interface DataUsageProps {
  isConnected: boolean;
}

export const DataUsage: React.FC<DataUsageProps> = ({ isConnected }) => {
  const [uploadData, setUploadData] = useState(0);
  const [downloadData, setDownloadData] = useState(0);
  const [sessionTime, setSessionTime] = useState(0);

  useEffect(() => {
    let interval: NodeJS.Timeout;
    
    if (isConnected) {
      interval = setInterval(() => {
        // Simulate data usage
        setUploadData(prev => prev + Math.random() * 5 + 1);
        setDownloadData(prev => prev + Math.random() * 15 + 5);
        setSessionTime(prev => prev + 1);
      }, 1000);
    }

    return () => {
      if (interval) {
        clearInterval(interval);
      }
    };
  }, [isConnected]);

  const formatBytes = (bytes: number): string => {
    if (bytes === 0) return '0 B';
    const k = 1024;
    const sizes = ['B', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return `${(bytes / Math.pow(k, i)).toFixed(1)} ${sizes[i]}`;
  };

  const formatTime = (seconds: number): string => {
    const hrs = Math.floor(seconds / 3600);
    const mins = Math.floor((seconds % 3600) / 60);
    const secs = seconds % 60;
    
    if (hrs > 0) {
      return `${hrs}h ${mins}m ${secs}s`;
    } else if (mins > 0) {
      return `${mins}m ${secs}s`;
    } else {
      return `${secs}s`;
    }
  };

  return (
    <Card className="p-6 bg-card/50 backdrop-blur-sm border-border/50">
      <h3 className="text-lg font-semibold mb-4">Session Statistics</h3>
      
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <Clock className="w-5 h-5 text-primary" />
            <span className="text-sm text-muted-foreground">Session Time</span>
          </div>
          <span className="font-mono font-medium">
            {isConnected ? formatTime(sessionTime) : '00:00:00'}
          </span>
        </div>

        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <ArrowUp className="w-5 h-5 text-vpn-warning" />
              <span className="text-sm text-muted-foreground">Upload</span>
            </div>
            <span className="font-mono font-medium">
              {formatBytes(uploadData * 1024)}
            </span>
          </div>
          <Progress 
            value={Math.min((uploadData / 100) * 100, 100)} 
            className="h-2" 
          />
        </div>

        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <ArrowDown className="w-5 h-5 text-vpn-success" />
              <span className="text-sm text-muted-foreground">Download</span>
            </div>
            <span className="font-mono font-medium">
              {formatBytes(downloadData * 1024)}
            </span>
          </div>
          <Progress 
            value={Math.min((downloadData / 500) * 100, 100)} 
            className="h-2" 
          />
        </div>

        <div className="pt-4 border-t border-border/50">
          <div className="flex items-center justify-between text-sm">
            <span className="text-muted-foreground">Total Transfer</span>
            <span className="font-mono font-medium">
              {formatBytes((uploadData + downloadData) * 1024)}
            </span>
          </div>
        </div>
      </div>
    </Card>
  );
};