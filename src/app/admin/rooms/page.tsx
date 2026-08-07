"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Plus, Edit2, Trash2, RefreshCw } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";

interface Room {
  id: string;
  name: string;
  slug: string;
  description: string;
  price: number;
  maxGuests: number;
  bedType: string;
  facilities: string;
  isAvailable: boolean;
  createdAt: string;
}

const emptyRoom = {
  name: "",
  slug: "",
  description: "",
  price: 0,
  maxGuests: 2,
  bedType: "King Bed",
  facilities: "",
  isAvailable: true,
};

export default function AdminRoomsPage() {
  const [rooms, setRooms] = useState<Room[]>([]);
  const [loading, setLoading] = useState(true);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [editingRoom, setEditingRoom] = useState<Room | null>(null);
  const [form, setForm] = useState(emptyRoom);
  const [saving, setSaving] = useState(false);

  const fetchRooms = () => {
    setLoading(true);
    fetch("/api/admin/rooms")
      .then((res) => res.json())
      .then((data) => {
        setRooms(data.rooms || []);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  };

  useEffect(() => {
    fetchRooms();
  }, []);

  const openCreate = () => {
    setEditingRoom(null);
    setForm(emptyRoom);
    setDialogOpen(true);
  };

  const openEdit = (room: Room) => {
    setEditingRoom(room);
    setForm({
      name: room.name,
      slug: room.slug,
      description: room.description,
      price: room.price,
      maxGuests: room.maxGuests,
      bedType: room.bedType,
      facilities: room.facilities,
      isAvailable: room.isAvailable,
    });
    setDialogOpen(true);
  };

  const handleSave = async () => {
    setSaving(true);
    const slug = form.name.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
    const body = { ...form, slug: editingRoom ? editingRoom.slug : slug };

    if (editingRoom) {
      await fetch(`/api/admin/rooms/${editingRoom.id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
      });
    } else {
      await fetch("/api/admin/rooms", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
      });
    }
    setDialogOpen(false);
    setSaving(false);
    fetchRooms();
  };

  const deleteRoom = async (id: string) => {
    if (!confirm("Delete this room?")) return;
    await fetch(`/api/admin/rooms/${id}`, { method: "DELETE" });
    fetchRooms();
  };

  const toggleAvailability = async (room: Room) => {
    await fetch(`/api/admin/rooms/${room.id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ isAvailable: !room.isAvailable }),
    });
    fetchRooms();
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Rooms</h1>
          <p className="text-gray-500 mt-1">Manage hotel rooms</p>
        </div>
        <div className="flex gap-2">
          <Button onClick={fetchRooms} variant="outline" size="sm">
            <RefreshCw className="h-4 w-4 mr-2" /> Refresh
          </Button>
          <Button onClick={openCreate} size="sm" className="bg-[#0c4a6e] hover:bg-[#0a3d5e] text-white">
            <Plus className="h-4 w-4 mr-2" /> Add Room
          </Button>
        </div>
      </div>

      {/* Room Dialog */}
      <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
        <DialogContent className="max-w-lg">
          <DialogHeader>
            <DialogTitle>{editingRoom ? "Edit Room" : "Add New Room"}</DialogTitle>
          </DialogHeader>
          <div className="space-y-4 py-4">
            <div className="space-y-2">
              <Label>Room Name</Label>
              <Input value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} placeholder="Ocean View Suite" />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label>Price (৳/night)</Label>
                <Input type="number" value={form.price} onChange={(e) => setForm({ ...form, price: Number(e.target.value) })} />
              </div>
              <div className="space-y-2">
                <Label>Max Guests</Label>
                <Input type="number" value={form.maxGuests} onChange={(e) => setForm({ ...form, maxGuests: Number(e.target.value) })} />
              </div>
            </div>
            <div className="space-y-2">
              <Label>Bed Type</Label>
              <Input value={form.bedType} onChange={(e) => setForm({ ...form, bedType: e.target.value })} placeholder="King Bed" />
            </div>
            <div className="space-y-2">
              <Label>Facilities (comma separated)</Label>
              <Textarea value={form.facilities} onChange={(e) => setForm({ ...form, facilities: e.target.value })} placeholder="WiFi, AC, Mini Bar, Ocean View" rows={3} />
            </div>
            <div className="space-y-2">
              <Label>Description</Label>
              <Textarea value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} rows={4} />
            </div>
            <div className="flex items-center gap-2">
              <input type="checkbox" id="available" checked={form.isAvailable} onChange={(e) => setForm({ ...form, isAvailable: e.target.checked })} className="rounded" />
              <Label htmlFor="available">Available for booking</Label>
            </div>
            <Button onClick={handleSave} disabled={saving} className="w-full bg-[#0c4a6e] hover:bg-[#0a3d5e] text-white">
              {saving ? "Saving..." : editingRoom ? "Update Room" : "Create Room"}
            </Button>
          </div>
        </DialogContent>
      </Dialog>

      {/* Rooms Grid */}
      {loading ? (
        <div className="flex items-center justify-center py-12">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-[#0c4a6e]" />
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {rooms.map((room, i) => (
            <motion.div
              key={room.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.05 }}
              className="bg-white rounded-xl shadow-sm border border-gray-100 p-5"
            >
              <div className="flex items-start justify-between mb-3">
                <div>
                  <h3 className="font-semibold text-gray-900">{room.name}</h3>
                  <p className="text-sm text-gray-500">{room.bedType} · {room.maxGuests} guests</p>
                </div>
                <span className={`px-2 py-0.5 rounded-full text-xs font-medium ${room.isAvailable ? "bg-green-100 text-green-700" : "bg-red-100 text-red-700"}`}>
                  {room.isAvailable ? "Available" : "Unavailable"}
                </span>
              </div>
              <p className="text-2xl font-bold text-[#0c4a6e] mb-2">৳{room.price.toLocaleString()}<span className="text-sm font-normal text-gray-500">/night</span></p>
              <p className="text-sm text-gray-600 mb-3 line-clamp-2">{room.description}</p>
              <p className="text-xs text-gray-400 mb-4">{room.facilities}</p>
              <div className="flex gap-2">
                <Button size="sm" variant="outline" onClick={() => openEdit(room)}>
                  <Edit2 className="h-3.5 w-3.5 mr-1" /> Edit
                </Button>
                <Button size="sm" variant="outline" onClick={() => toggleAvailability(room)}>
                  {room.isAvailable ? "Disable" : "Enable"}
                </Button>
                <Button size="sm" variant="ghost" className="text-red-600 hover:text-red-700 hover:bg-red-50" onClick={() => deleteRoom(room.id)}>
                  <Trash2 className="h-3.5 w-3.5" />
                </Button>
              </div>
            </motion.div>
          ))}
        </div>
      )}
    </div>
  );
}
