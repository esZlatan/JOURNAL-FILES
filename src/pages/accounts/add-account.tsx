import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { MetaTraderSync } from '@/components/accounts/metatrader-sync';
import { Button } from '@/components/ui/button';
import { Plus, ArrowLeft } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function AddAccount() {
  return (
    <main className="flex-1 overflow-y-auto p-6">
      <div className="space-y-6">
        <div className="flex items-center">
          <Link to="/dashboard" className="mr-4">
            <Button variant="ghost" size="sm">
              <ArrowLeft className="h-4 w-4 mr-2" />
              Back to Dashboard
            </Button>
          </Link>
          <h2 className="text-3xl font-bold tracking-tight">Add Trading Account</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <Card>
            <CardHeader>
              <CardTitle>MetaTrader</CardTitle>
              <div className="flex space-x-2 mt-2">
                <Button 
                  type="button"
                  variant="outline"
                  size="sm"
                  className="flex-1"
                >
                  MetaTrader 4
                </Button>
                <Button 
                  type="button"
                  variant="default"
                  size="sm"
                  className="flex-1"
                >
                  MetaTrader 5
                </Button>
              </div>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground mb-4">
                Connect your MetaTrader 5 account to automatically sync your trades and stats. 
                This provides read-only access to your account data.
              </p>
              <MetaTraderSync />
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Manual Entry</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground mb-4">
                Create a new account and manually add trades as you make them. 
                Best for traders who don't use MetaTrader or want more control.
              </p>
              <Button className="w-full">
                <Plus className="h-4 w-4 mr-2" />
                Create Manual Account
              </Button>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>CSV Import</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground mb-4">
                Upload a CSV file of your trade history from your broker. 
                We support exports from most major platforms.
              </p>
              <input type="file" id="csv-upload" accept=".csv" className="hidden" />
              <label htmlFor="csv-upload" className="inline-flex items-center justify-center rounded-md text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-50 border border-input bg-transparent shadow-sm hover:bg-accent hover:text-accent-foreground h-9 px-4 py-2 w-full cursor-pointer">
                <Plus className="h-4 w-4 mr-2" />
                Import from CSV
              </label>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>API Connection</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground mb-4">
                Connect to your broker using their API. Currently supports 
                TradingView, Interactive Brokers, and more.
              </p>
              <Button className="w-full" variant="outline">
                <Plus className="h-4 w-4 mr-2" />
                Connect API
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </main>
  );
}