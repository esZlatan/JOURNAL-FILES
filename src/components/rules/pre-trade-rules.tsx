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
import { Plus, Pencil, Trash2, CheckCircle, AlertCircle } from 'lucide-react';
import { Label } from '@/components/ui/label';

// Define the type for a pre-trade rule
interface PreTradeRule {
  id: string;
  name: string;
  description: string;
  isActive: boolean;
  priority: 'high' | 'medium' | 'low';
  createdAt: Date;
}

export const PreTradeRules: React.FC = () => {
  // Sample rules for demonstration
  const [rules, setRules] = useState<PreTradeRule[]>([
    {
      id: '1',
      name: 'Wait for confirmation',
      description: 'Always wait for price action confirmation before entering a trade. Look for candlestick patterns that confirm the direction.',
      isActive: true,
      priority: 'high',
      createdAt: new Date('2023-06-15')
    },
    {
      id: '2',
      name: 'Check market structure',
      description: 'Analyze the market structure before entering. Trade only in the direction of the trend.',
      isActive: true,
      priority: 'high',
      createdAt: new Date('2023-07-01')
    },
    {
      id: '3',
      name: 'Risk-reward ratio',
      description: 'Ensure the risk-reward ratio is at least 1:2 before entering any trade.',
      isActive: true,
      priority: 'medium',
      createdAt: new Date('2023-07-10')
    }
  ]);

  // State for the current rule being edited or created
  const [currentRule, setCurrentRule] = useState<Partial<PreTradeRule>>({
    name: '',
    description: '',
    isActive: true,
    priority: 'medium'
  });
  
  const [isEditing, setIsEditing] = useState(false);
  const [dialogOpen, setDialogOpen] = useState(false);
  
  // Function to handle rule creation or update
  const handleSaveRule = () => {
    if (isEditing) {
      // Update existing rule
      setRules(rules.map(rule => 
        rule.id === currentRule.id 
          ? { ...rule, ...currentRule, createdAt: rule.createdAt } as PreTradeRule
          : rule
      ));
    } else {
      // Create new rule
      const newRule: PreTradeRule = {
        ...currentRule as Omit<PreTradeRule, 'id' | 'createdAt'>,
        id: Date.now().toString(),
        createdAt: new Date()
      };
      setRules([...rules, newRule]);
    }
    
    // Reset and close dialog
    setCurrentRule({ name: '', description: '', isActive: true, priority: 'medium' });
    setIsEditing(false);
    setDialogOpen(false);
  };
  
  // Function to delete a rule
  const handleDeleteRule = (id: string) => {
    setRules(rules.filter(rule => rule.id !== id));
  };
  
  // Function to edit a rule
  const handleEditRule = (rule: PreTradeRule) => {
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

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'high': return 'bg-red-500/10 text-red-500 hover:bg-red-500/20';
      case 'medium': return 'bg-yellow-500/10 text-yellow-500 hover:bg-yellow-500/20';
      case 'low': return 'bg-green-500/10 text-green-500 hover:bg-green-500/20';
      default: return 'bg-blue-500/10 text-blue-500 hover:bg-blue-500/20';
    }
  };
  
  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-xl font-semibold">Pre-Trade Rules</h2>
          <p className="text-muted-foreground">Define rules to follow before entering a trade</p>
        </div>
        
        <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
          <DialogTrigger asChild>
            <Button 
              className="flex items-center gap-2"
              onClick={() => {
                setCurrentRule({ name: '', description: '', isActive: true, priority: 'medium' });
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
                  ? 'Update your pre-trade rule details below.'
                  : 'Create a new pre-trade rule to improve your trading discipline.'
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
                  placeholder="e.g., Wait for confirmation"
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
              
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-2">
                  <Label htmlFor="is-active">Active</Label>
                  <Switch
                    id="is-active"
                    checked={currentRule.isActive}
                    onCheckedChange={(checked) => setCurrentRule({ ...currentRule, isActive: checked })}
                  />
                </div>
                
                <div className="flex items-center space-x-2">
                  <Label htmlFor="priority">Priority:</Label>
                  <select
                    id="priority"
                    className="rounded-md border border-input bg-background px-3 py-2"
                    value={currentRule.priority}
                    onChange={(e) => setCurrentRule({ 
                      ...currentRule, 
                      priority: e.target.value as 'high' | 'medium' | 'low'
                    })}
                  >
                    <option value="high">High</option>
                    <option value="medium">Medium</option>
                    <option value="low">Low</option>
                  </select>
                </div>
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
                <Badge className={getPriorityColor(rule.priority)} variant="outline">
                  {rule.priority} priority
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
          <p className="text-muted-foreground">No pre-trade rules defined yet. Add your first rule to improve trading discipline.</p>
        </div>
      )}
    </div>
  );
};