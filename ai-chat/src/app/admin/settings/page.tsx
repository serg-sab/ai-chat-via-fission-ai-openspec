"use client";

import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";
import { toast } from "sonner";

export default function AdminSettingsPage() {
  const [settings, setSettings] = useState({
    streamingEnabled: true,
    moderationEnabled: true,
    modelKillSwitch: false,
  });

  const handleToggle = (key: keyof typeof settings) => {
    setSettings((prev) => ({ ...prev, [key]: !prev[key] }));
    toast.success(`${key} ${settings[key] ? "disabled" : "enabled"}`);
  };

  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold">Admin Settings</h1>

      <Card>
        <CardHeader>
          <CardTitle>Feature Flags</CardTitle>
          <CardDescription>Enable or disable features globally</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <Label htmlFor="streaming">Streaming Responses</Label>
              <p className="text-sm text-muted-foreground">
                Enable token-by-token streaming for responses
              </p>
            </div>
            <Switch
              id="streaming"
              checked={settings.streamingEnabled}
              onCheckedChange={() => handleToggle("streamingEnabled")}
            />
          </div>

          <div className="flex items-center justify-between">
            <div>
              <Label htmlFor="moderation">Content Moderation</Label>
              <p className="text-sm text-muted-foreground">
                Enable input/output moderation checks
              </p>
            </div>
            <Switch
              id="moderation"
              checked={settings.moderationEnabled}
              onCheckedChange={() => handleToggle("moderationEnabled")}
            />
          </div>
        </CardContent>
      </Card>

      <Card className="border-destructive">
        <CardHeader>
          <CardTitle className="text-destructive">Kill Switches</CardTitle>
          <CardDescription>Emergency controls for incident response</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <Label htmlFor="killswitch">Model Kill Switch</Label>
              <p className="text-sm text-muted-foreground">
                Disable all LLM requests (shows maintenance message)
              </p>
            </div>
            <Switch
              id="killswitch"
              checked={settings.modelKillSwitch}
              onCheckedChange={() => handleToggle("modelKillSwitch")}
            />
          </div>

          {settings.modelKillSwitch && (
            <div className="rounded-md bg-destructive/10 p-4 text-sm text-destructive">
              ⚠️ Model kill switch is ACTIVE. All chat requests will be blocked.
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
