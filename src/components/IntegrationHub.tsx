import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Switch } from './ui/switch';
import { Input } from './ui/input';
import { Textarea } from './ui/textarea';
import { 
  MessageSquare, 
  Phone, 
  Mail, 
  Webhook, 
  Zap, 
  Settings,
  ExternalLink,
  CheckCircle,
  AlertCircle,
  Clock,
  Bot
} from 'lucide-react';

export function IntegrationHub() {
  const [integrations, setIntegrations] = useState({
    whatsapp: { enabled: true, connected: true },
    telegram: { enabled: false, connected: false },
    sms: { enabled: true, connected: true },
    email: { enabled: true, connected: true },
    webhook: { enabled: false, connected: false }
  });

  const [webhookUrl, setWebhookUrl] = useState('');
  const [botCommands, setBotCommands] = useState('/report - Submit a new civic issue\n/status - Check report status\n/help - Get assistance');

  const toggleIntegration = (key: string) => {
    setIntegrations(prev => ({
      ...prev,
      [key]: { ...prev[key as keyof typeof prev], enabled: !prev[key as keyof typeof prev].enabled }
    }));
  };

  const getStatusIcon = (integration: { enabled: boolean; connected: boolean }) => {
    if (!integration.enabled) return <Clock className="size-4 text-gray-400" />;
    if (integration.connected) return <CheckCircle className="size-4 text-green-500" />;
    return <AlertCircle className="size-4 text-orange-500" />;
  };

  const getStatusText = (integration: { enabled: boolean; connected: boolean }) => {
    if (!integration.enabled) return 'Disabled';
    if (integration.connected) return 'Connected';
    return 'Pending Setup';
  };

  return (
    <div className="space-y-6">
      {/* Main Integrations */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {/* WhatsApp Integration */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <MessageSquare className="size-5 text-green-600" />
                WhatsApp Bot
              </div>
              <Switch 
                checked={integrations.whatsapp.enabled}
                onCheckedChange={() => toggleIntegration('whatsapp')}
              />
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-sm">Status</span>
              <div className="flex items-center gap-2">
                {getStatusIcon(integrations.whatsapp)}
                <span className="text-sm">{getStatusText(integrations.whatsapp)}</span>
              </div>
            </div>
            
            <div className="p-3 bg-green-50 rounded text-sm">
              <p className="font-medium mb-1">How it works:</p>
              <p>Citizens send photos + location to <strong>+91-8001234567</strong></p>
              <p>AI automatically processes and creates reports</p>
            </div>

            <div className="space-y-2">
              <label className="text-sm">Bot Phone Number</label>
              <Input value="+91-8001234567" readOnly />
            </div>

            <Button variant="outline" size="sm" className="w-full">
              <ExternalLink className="size-4 mr-2" />
              Configure WhatsApp Business
            </Button>
          </CardContent>
        </Card>

        {/* Telegram Integration */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Bot className="size-5 text-blue-600" />
                Telegram Bot
              </div>
              <Switch 
                checked={integrations.telegram.enabled}
                onCheckedChange={() => toggleIntegration('telegram')}
              />
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-sm">Status</span>
              <div className="flex items-center gap-2">
                {getStatusIcon(integrations.telegram)}
                <span className="text-sm">{getStatusText(integrations.telegram)}</span>
              </div>
            </div>

            <div className="p-3 bg-blue-50 rounded text-sm">
              <p className="font-medium mb-1">Features:</p>
              <p>• Photo-based reporting</p>
              <p>• Location sharing</p>
              <p>• Status updates via chat</p>
            </div>

            <div className="space-y-2">
              <label className="text-sm">Bot Username</label>
              <Input placeholder="@CivicReportBot" />
            </div>

            <Button variant="outline" size="sm" className="w-full">
              <ExternalLink className="size-4 mr-2" />
              Create Telegram Bot
            </Button>
          </CardContent>
        </Card>

        {/* SMS Integration */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Phone className="size-5 text-purple-600" />
                SMS Gateway
              </div>
              <Switch 
                checked={integrations.sms.enabled}
                onCheckedChange={() => toggleIntegration('sms')}
              />
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-sm">Status</span>
              <div className="flex items-center gap-2">
                {getStatusIcon(integrations.sms)}
                <span className="text-sm">{getStatusText(integrations.sms)}</span>
              </div>
            </div>

            <div className="p-3 bg-purple-50 rounded text-sm">
              <p className="font-medium mb-1">Use Cases:</p>
              <p>• Status update notifications</p>
              <p>• OTP verification</p>
              <p>• Emergency alerts</p>
            </div>

            <div className="space-y-2">
              <label className="text-sm">Provider</label>
              <Input value="Twilio" readOnly />
            </div>

            <Button variant="outline" size="sm" className="w-full">
              <Settings className="size-4 mr-2" />
              Configure SMS
            </Button>
          </CardContent>
        </Card>
      </div>

      {/* Bot Commands Configuration */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Bot className="size-5 text-blue-500" />
            Chatbot Commands
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-4">
              <div>
                <label className="text-sm font-medium">Available Commands</label>
                <Textarea
                  value={botCommands}
                  onChange={(e) => setBotCommands(e.target.value)}
                  rows={6}
                  className="mt-2"
                />
              </div>
              <Button size="sm">Update Commands</Button>
            </div>

            <div className="space-y-4">
              <h4 className="text-sm font-medium">Sample Interactions</h4>
              <div className="space-y-3 text-sm">
                <div className="p-3 bg-gray-50 rounded">
                  <p className="font-medium text-blue-600">Citizen:</p>
                  <p>"I want to report a pothole"</p>
                  <p className="font-medium text-green-600 mt-2">Bot:</p>
                  <p>"Please share a photo and your location. I'll help you submit the report!"</p>
                </div>
                <div className="p-3 bg-gray-50 rounded">
                  <p className="font-medium text-blue-600">Citizen:</p>
                  <p>[Shares photo + location]</p>
                  <p className="font-medium text-green-600 mt-2">Bot:</p>
                  <p>"Report submitted! Reference ID: #R123. You'll get updates on this number."</p>
                </div>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Webhook Configuration */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Webhook className="size-5 text-orange-500" />
            External System Integration
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-4">
              <div>
                <label className="text-sm font-medium">Webhook URL</label>
                <Input
                  placeholder="https://your-system.com/webhook"
                  value={webhookUrl}
                  onChange={(e) => setWebhookUrl(e.target.value)}
                  className="mt-2"
                />
              </div>
              
              <div className="flex items-center gap-4">
                <Switch 
                  checked={integrations.webhook.enabled}
                  onCheckedChange={() => toggleIntegration('webhook')}
                />
                <span className="text-sm">Enable webhook notifications</span>
              </div>

              <Button size="sm">Test Connection</Button>
            </div>

            <div className="space-y-4">
              <h4 className="text-sm font-medium">Webhook Events</h4>
              <div className="space-y-2 text-sm">
                <div className="flex items-center gap-2">
                  <input type="checkbox" defaultChecked />
                  <span>New report submitted</span>
                </div>
                <div className="flex items-center gap-2">
                  <input type="checkbox" defaultChecked />
                  <span>Status updated</span>
                </div>
                <div className="flex items-center gap-2">
                  <input type="checkbox" />
                  <span>Report resolved</span>
                </div>
                <div className="flex items-center gap-2">
                  <input type="checkbox" />
                  <span>High priority alerts</span>
                </div>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Integration Analytics */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Zap className="size-5 text-yellow-500" />
            Integration Analytics
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <div className="text-center p-4 bg-green-50 rounded">
              <div className="text-2xl text-green-600">127</div>
              <div className="text-sm text-gray-600">WhatsApp Reports</div>
            </div>
            <div className="text-center p-4 bg-blue-50 rounded">
              <div className="text-2xl text-blue-600">43</div>
              <div className="text-sm text-gray-600">Telegram Reports</div>
            </div>
            <div className="text-center p-4 bg-purple-50 rounded">
              <div className="text-2xl text-purple-600">89%</div>
              <div className="text-sm text-gray-600">Auto-classification</div>
            </div>
            <div className="text-center p-4 bg-orange-50 rounded">
              <div className="text-2xl text-orange-600">2.3s</div>
              <div className="text-sm text-gray-600">Avg Response Time</div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}