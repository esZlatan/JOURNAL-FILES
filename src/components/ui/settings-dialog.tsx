import React, { useState } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Switch } from '@/components/ui/switch';
import { Settings } from 'lucide-react';

export type PnLDisplayMode = "dollar" | "percentage" | "ticks" | "points" | "rr";

interface SettingsDialogProps {
  className?: string;
}

export function SettingsDialog({ className }: SettingsDialogProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [privacyMode, setPrivacyMode] = useState(false);
  const [pnlDisplayMode, setPnlDisplayMode] = useState<PnLDisplayMode>('dollar');
  const [showWeekNumbers, setShowWeekNumbers] = useState(true);
  const [defaultTimeframe, setDefaultTimeframe] = useState('daily');
  
  const togglePrivacyMode = () => {
    const newValue = !privacyMode;
    setPrivacyMode(newValue);
    
    // Apply privacy mode to body to enable CSS effects
    if (newValue) {
      document.body.classList.add('privacy-mode');
    } else {
      document.body.classList.remove('privacy-mode');
    }
  };

  return (
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
      <DialogTrigger asChild>
        <Button variant="ghost" size="icon" className={`text-gray-400 hover:text-white ${className}`}>
          <Settings className="h-4 w-4" />
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle>Settings</DialogTitle>
        </DialogHeader>
        <div className="space-y-6 py-4">
          {/* Privacy Mode */}
          <div className="flex items-center justify-between">
            <div>
              <Label className="text-base">Privacy Mode</Label>
              <p className="text-sm text-muted-foreground">
                Blur financial values in the UI
              </p>
            </div>
            <Switch
              checked={privacyMode}
              onCheckedChange={togglePrivacyMode}
            />
          </div>
          
          {/* P/L Display Mode */}
          <div className="space-y-3">
            <Label className="text-base">P/L Display Mode</Label>
            <RadioGroup 
              value={pnlDisplayMode} 
              onValueChange={(value: string) => setPnlDisplayMode(value as PnLDisplayMode)}
            >
              <div className="flex items-center space-x-2">
                <RadioGroupItem value="dollar" id="dollar" />
                <Label htmlFor="dollar">Dollar amount ($)</Label>
              </div>
              <div className="flex items-center space-x-2">
                <RadioGroupItem value="percentage" id="percentage" />
                <Label htmlFor="percentage">Percentage (%)</Label>
              </div>
              <div className="flex items-center space-x-2">
                <RadioGroupItem value="ticks" id="ticks" />
                <Label htmlFor="ticks">Ticks</Label>
              </div>
              <div className="flex items-center space-x-2">
                <RadioGroupItem value="points" id="points" />
                <Label htmlFor="points">Points</Label>
              </div>
              <div className="flex items-center space-x-2">
                <RadioGroupItem value="rr" id="rr" />
                <Label htmlFor="rr">Risk/Reward (R:R)</Label>
              </div>
            </RadioGroup>
          </div>

          {/* Week Numbers */}
          <div className="flex items-center justify-between">
            <div>
              <Label className="text-base">Show Week Numbers</Label>
              <p className="text-sm text-muted-foreground">
                Display week numbers in calendar views
              </p>
            </div>
            <Switch
              checked={showWeekNumbers}
              onCheckedChange={setShowWeekNumbers}
            />
          </div>
          
          {/* Default Timeframe */}
          <div className="space-y-3">
            <Label className="text-base">Default Timeframe</Label>
            <RadioGroup 
              value={defaultTimeframe} 
              onValueChange={setDefaultTimeframe}
            >
              <div className="flex items-center space-x-2">
                <RadioGroupItem value="daily" id="daily" />
                <Label htmlFor="daily">Daily</Label>
              </div>
              <div className="flex items-center space-x-2">
                <RadioGroupItem value="weekly" id="weekly" />
                <Label htmlFor="weekly">Weekly</Label>
              </div>
              <div className="flex items-center space-x-2">
                <RadioGroupItem value="monthly" id="monthly" />
                <Label htmlFor="monthly">Monthly</Label>
              </div>
              <div className="flex items-center space-x-2">
                <RadioGroupItem value="yearly" id="yearly" />
                <Label htmlFor="yearly">Yearly</Label>
              </div>
            </RadioGroup>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}