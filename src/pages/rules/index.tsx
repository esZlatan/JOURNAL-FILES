import React from 'react';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { PreTradeRules } from '@/components/rules/pre-trade-rules';
import { TradeManagementRules } from '@/components/rules/trade-management-rules';

export default function RulesPage() {
  return (
    <div className="container py-6 space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-3xl font-bold tracking-tight">Trading Rules</h1>
      </div>
      
      <p className="text-muted-foreground">
        Define and manage your pre-trade rules and trade management rules to improve your trading discipline and consistency.
      </p>
      
      <Tabs defaultValue="pre-trade" className="w-full">
        <TabsList className="grid w-full md:w-[400px] grid-cols-2">
          <TabsTrigger value="pre-trade">Pre-Trade Rules</TabsTrigger>
          <TabsTrigger value="management">Trade Management</TabsTrigger>
        </TabsList>
        
        <TabsContent value="pre-trade" className="space-y-4 mt-6">
          <PreTradeRules />
        </TabsContent>
        
        <TabsContent value="management" className="space-y-4 mt-6">
          <TradeManagementRules />
        </TabsContent>
      </Tabs>
    </div>
  );
}