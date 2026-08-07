"use client";

import { useEffect, useState } from "react";
import { Save, RefreshCw } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

interface Setting {
  key: string;
  value: string;
}

const defaultSettings: Setting[] = [
  { key: "hotel_name", value: "BayView Luxury Resort" },
  { key: "hotel_email", value: "info@bayview.com" },
  { key: "hotel_phone", value: "+880 1XXX-XXXXXX" },
  { key: "hotel_address", value: "Laboni Beach, Cox's Bazar, Bangladesh" },
  { key: "check_in_time", value: "14:00" },
  { key: "check_out_time", value: "12:00" },
  { key: "facebook", value: "" },
  { key: "instagram", value: "" },
  { key: "twitter", value: "" },
  { key: "youtube", value: "" },
];

export default function AdminSettingsPage() {
  const [settings, setSettings] = useState<Record<string, string>>({});
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState("");

  useEffect(() => {
    fetch("/api/admin/settings")
      .then((res) => res.json())
      .then((data) => {
        const map: Record<string, string> = {};
        (data.settings || []).forEach((s: Setting) => {
          map[s.key] = s.value;
        });
        defaultSettings.forEach((d) => {
          if (!map[d.key]) map[d.key] = d.value;
        });
        setSettings(map);
        setLoading(false);
      })
      .catch(() => {
        const map: Record<string, string> = {};
        defaultSettings.forEach((d) => { map[d.key] = d.value; });
        setSettings(map);
        setLoading(false);
      });
  }, []);

  const handleSave = async () => {
    setSaving(true);
    setMessage("");
    try {
      await fetch("/api/admin/settings", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ settings: Object.entries(settings).map(([key, value]) => ({ key, value })) }),
      });
      setMessage("Settings saved successfully!");
    } catch {
      setMessage("Failed to save settings.");
    }
    setSaving(false);
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-[#0c4a6e]" />
      </div>
    );
  }

  return (
    <div className="space-y-6 max-w-2xl">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Settings</h1>
          <p className="text-gray-500 mt-1">Manage hotel information</p>
        </div>
        <Button onClick={handleSave} disabled={saving} className="bg-[#0c4a6e] hover:bg-[#0a3d5e] text-white">
          <Save className="h-4 w-4 mr-2" />
          {saving ? "Saving..." : "Save Changes"}
        </Button>
      </div>

      {message && (
        <div className={`px-4 py-3 rounded-lg text-sm ${message.includes("success") ? "bg-green-50 text-green-700 border border-green-200" : "bg-red-50 text-red-700 border border-red-200"}`}>
          {message}
        </div>
      )}

      <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 space-y-5">
        <h2 className="font-semibold text-gray-900 border-b border-gray-100 pb-3">Hotel Information</h2>
        {["hotel_name", "hotel_email", "hotel_phone", "hotel_address"].map((key) => (
          <div key={key} className="space-y-2">
            <Label>{key.replace(/_/g, " ").replace(/\b\w/g, (c) => c.toUpperCase())}</Label>
            <Input
              value={settings[key] || ""}
              onChange={(e) => setSettings({ ...settings, [key]: e.target.value })}
            />
          </div>
        ))}
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 space-y-5">
        <h2 className="font-semibold text-gray-900 border-b border-gray-100 pb-3">Check-in / Check-out</h2>
        <div className="grid grid-cols-2 gap-4">
          <div className="space-y-2">
            <Label>Check-in Time</Label>
            <Input type="time" value={settings.check_in_time || ""} onChange={(e) => setSettings({ ...settings, check_in_time: e.target.value })} />
          </div>
          <div className="space-y-2">
            <Label>Check-out Time</Label>
            <Input type="time" value={settings.check_out_time || ""} onChange={(e) => setSettings({ ...settings, check_out_time: e.target.value })} />
          </div>
        </div>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 space-y-5">
        <h2 className="font-semibold text-gray-900 border-b border-gray-100 pb-3">Social Media</h2>
        {["facebook", "instagram", "twitter", "youtube"].map((key) => (
          <div key={key} className="space-y-2">
            <Label>{key.charAt(0).toUpperCase() + key.slice(1)} URL</Label>
            <Input
              value={settings[key] || ""}
              onChange={(e) => setSettings({ ...settings, [key]: e.target.value })}
              placeholder={`https://${key}.com/...`}
            />
          </div>
        ))}
      </div>
    </div>
  );
}
