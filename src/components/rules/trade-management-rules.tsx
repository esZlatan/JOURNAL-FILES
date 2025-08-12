import React, { useState } from 'react';
import { 
  Card, 
  CardContent, 
  CardDescription, 
  CardFooter, 
  CardHeader, 
  CardTitle 
} from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Switch } from '@/components/ui/switch';
import { 
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
import { Badge } from '@/components/ui/badge';
import { Plus, Pencil, Trash2, CheckCircle, AlertCircle, ArrowUpRight, MoveDown } from 'lucide-react';
import { Label } from '@/components/ui/label';
import { Separator } from '@/components/ui/separator';

// Define the type for a trade management rule
interface TradeManagementRule {
  id: string;
  name: string;
  description: string;
  isActive: boolean;
  category: 'stop-loss' | 'take-profit' | 'position-sizing' | 'exit-strategy' | 'other';
  createdAt: Date;
}

export const TradeManagementRules: React.FC = () => {
  // Sample rules for demonstration
  const [rules, setRules] = useState<TradeManagementRule[]>([
    {
      id: '1',
      name: 'Moving Stop Loss',
      description: 'Move stop loss to breakeven after price moves in favor by 1R. Then trail stop behind price action.',
      isActive: true,
      category: 'stop-loss',
      createdAt: new Date('2023-06-15')
    },
    {
      id: '2',
      name: 'Partial Take Profit',
      description: 'Take 50% profit at 1:1 R:R, move stop to breakeven and let the rest run with trailing stop loss.',
      isActive: true,
      category: 'take-profit',
      createdAt: new Date('2023-07-01')
    },
    {
      id: '3',
      name: 'Position Sizing',
      description: 'Never risk more than 1% of trading capital on any single trade.',
      isActive: true,
      category: 'position-sizing',
      createdAt: new Date('2023-07-10')
    },
    {
      id: '4',
      name: 'Exit on Divergence',
      description: 'Close position when price action shows divergence with RSI indicator.',
      isActive: false,
      category: 'exit-strategy',
      createdAt: new Date('2023-08-05')
    }
  ]);

  // State for the current rule being edited or created
  const [currentRule, setCurrentRule] = useState<Partial<TradeManagementRule>>({
    name: '',
    description: '',
    isActive: true,
    category: 'stop-loss'
  });
  
  const [isEditing, setIsEditing] = useState(false);
  const [dialogOpen, setDialogOpen] = useState(false);
  
  // Function to handle rule creation or update
  const handleSaveRule = () => {
    if (isEditing) {
      // Update existing rule
      setRules(rules.map(rule => 
        rule.id === currentRule.id 
          ? { ...rule, ...currentRule, createdAt: rule.createdAt } as TradeManagementRule
          : rule
      ));
    } else {
      // Create new rule
      const newRule: TradeManagementRule = {
        ...currentRule as Omit<TradeManagementRule, 'id' | 'createdAt'>,
        id: Date.now().toString(),
        createdAt: new Date()
      };
      setRules([...rules, newRule]);
    }
    
    // Reset and close dialog
    setCurrentRule({ name: '', description: '', isActive: true, category: 'stop-loss' });
    setIsEditing(false);
    setDialogOpen(false);
  };
  
  // Function to delete a rule
  const handleDeleteRule = (id: string) => {
    setRules(rules.filter(rule => rule.id !== id));
  };
  
  // Function to edit a rule
  const handleEditRule = (rule: TradeManagementRule) => {
    setCurrentRule({ ...rule });
    setIsEditing(true);
    setDialogOpen(true);
  };
  
  // Function to toggle rule active status
  const toggleRuleStatus = (id: string) => {
    setRules(rules.map(rule => 
      rule.id === id 
        ? { ...rule, isActive: !rule.isActive } 
        : rule
    ));
  };

  const getCategoryIcon = (category: string) => {
    switch (category) {
      case 'stop-loss': return <MoveDown className="h-4 w-4 text-red-500" />;
      case 'take-profit': return <ArrowUpRight className="h-4 w-4 text-green-500" />;
      case 'position-sizing': return <CheckCircle className="h-4 w-4 text-blue-500" />;
      case 'exit-strategy': return <AlertCircle className="h-4 w-4 text-yellow-500" />;
      default: return <CheckCircle className="h-4 w-4 text-gray-500" />;
    }
  };

  const getCategoryColor = (category: string) => {
    switch (category) {
      case 'stop-loss': return 'bg-red-500/10 text-red-500 hover:bg-red-500/20';
      case 'take-profit': return 'bg-green-500/10 text-green-500 hover:bg-green-500/20';
      case 'position-sizing': return 'bg-blue-500/10 text-blue-500 hover:bg-blue-500/20';
      case 'exit-strategy': return 'bg-yellow-500/10 text-yellow-500 hover:bg-yellow-500/20';
      default: return 'bg-gray-500/10 text-gray-500 hover:bg-gray-500/20';
    }
  };
  
  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-xl font-semibold">Trade Management Rules</h2>
          <p className="text-muted-foreground">Define rules for managing active trades</p>
        </div>
        
        <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
          <DialogTrigger asChild>
            <Button 
              className="flex items-center gap-2"
              onClick={() => {
                setCurrentRule({ name: '', description: '', isActive: true, category: 'stop-loss' });
                setIsEditing(false);
              }}
            >
              <Plus className="h-4 w-4" />
              Add Rule
            </Button>
          </DialogTrigger>
          <DialogContent className="sm:max-w-[525px]">
            <DialogHeader>
              <DialogTitle>{isEditing ? 'Edit Rule' : 'Create New Rule'}</DialogTitle>
              <DialogDescription>
                {isEditing 
                  ? 'Update your trade management rule details below.'
                  : 'Create a new trade management rule to improve your trading performance.'
                }
              </DialogDescription>
            </DialogHeader>
            
            <div className="grid gap-4 py-4">
              <div className="grid gap-2">
                <Label htmlFor="name">Rule Name</Label>
                <Input
                  id="name"
                  value={currentRule.name || ''}
                  onChange={(e) => setCurrentRule({ ...currentRule, name: e.target.value })}
                  placeholder="e.g., Moving Stop Loss"
                />
              </div>
              
              <div className="grid gap-2">
                <Label htmlFor="description">Description</Label>
                <Textarea
                  id="description"
                  value={currentRule.description || ''}
                  onChange={(e) => setCurrentRule({ ...currentRule, description: e.target.value })}
                  placeholder="Describe your rule in detail..."
                  rows={4}
                />
              </div>
              
              <div className="grid gap-2">
                <Label htmlFor="category">Category</Label>
                <select
                  id="category"
                  className="rounded-md border border-input bg-background px-3 py-2"
                  value={currentRule.category}
                  onChange={(e) => setCurrentRule({ 
                    ...currentRule, 
                    category: e.target.value as TradeManagementRule['category']
                  })}
                >
                  <option value="stop-loss">Stop Loss</option>
                  <option value="take-profit">Take Profit</option>
                  <option value="position-sizing">Position Sizing</option>
                  <option value="exit-strategy">Exit Strategy</option>
                  <option value="other">Other</option>
                </select>
              </div>
              
              <div className="flex items-center space-x-2">
                <Label htmlFor="is-active">Active</Label>
                <Switch
                  id="is-active"
                  checked={currentRule.isActive}
                  onCheckedChange={(checked) => setCurrentRule({ ...currentRule, isActive: checked })}
                />
              </div>
            </div>
            
            <DialogFooter>
              <Button variant="outline" onClick={() => setDialogOpen(false)}>Cancel</Button>
              <Button onClick={handleSaveRule} disabled={!currentRule.name || !currentRule.description}>
                {isEditing ? 'Update Rule' : 'Create Rule'}
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </div>
      
      <div className="grid gap-6 md:grid-cols-2">
        {rules.map((rule) => (
          <Card key={rule.id} className={`border ${!rule.isActive ? 'opacity-60' : ''}`}>
            <CardHeader className="pb-2">
              <div className="flex justify-between items-start">
                <div className="space-y-1">
                  <CardTitle className="flex items-center gap-2">
                    {rule.isActive ? (
                      <CheckCircle className="h-5 w-5 text-green-500" />
                    ) : (
                      <AlertCircle className="h-5 w-5 text-gray-400" />
                    )}
                    {rule.name}
                  </CardTitle>
                  <CardDescription>
                    Created on {rule.createdAt.toLocaleDateString()}
                  </CardDescription>
                </div>
                <Badge className={getCategoryColor(rule.category)} variant="outline">
                  <span className="flex items-center gap-1">
                    {getCategoryIcon(rule.category)}
                    {rule.category.split('-').map(word => word.charAt(0).toUpperCase() + word.slice(1)).join(' ')}
                  </span>
                </Badge>
              </div>
            </CardHeader>
            <CardContent>
              <p className="text-sm">{rule.description}</p>
            </CardContent>
            <CardFooter className="flex justify-between">
              <Button 
                variant="outline" 
                size="sm" 
                onClick={() => toggleRuleStatus(rule.id)}
              >
                {rule.isActive ? 'Deactivate' : 'Activate'}
              </Button>
              <div className="flex space-x-2">
                <Button 
                  variant="outline" 
                  size="icon" 
                  onClick={() => handleEditRule(rule)}
                >
                  <Pencil className="h-4 w-4" />
                </Button>
                <Button 
                  variant="outline" 
                  size="icon" 
                  className="text-red-500 hover:bg-red-50" 
                  onClick={() => handleDeleteRule(rule.id)}
                >
                  <Trash2 className="h-4 w-4" />
                </Button>
              </div>
            </CardFooter>
          </Card>
        ))}
      </div>
      
      {rules.length === 0 && (
        <div className="text-center py-10">
          <p className="text-muted-foreground">No trade management rules defined yet. Add your first rule to improve trading performance.</p>
        </div>
      )}
    </div>
  );
};