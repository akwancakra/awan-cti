import { useState } from "react";
import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Input } from "@/components/ui/input";
import {
  BookOpen,
  Clock,
  Edit3,
  Hash,
  Link,
  Plus,
  Search,
  Shield,
  Tag,
  Trash2,
  User,
} from "lucide-react";

interface ResearchNote {
  id: string;
  title: string;
  content: string;
  author: string;
  createdAt: string;
  updatedAt: string;
  tags: string[];
  linkedIocs: string[];
  linkedInvestigation: string | null;
  pinned: boolean;
}

const mockNotes: ResearchNote[] = [
  {
    id: "n1",
    title: "Feodo Tracker C2 — Infrastructure Analysis Notes",
    content: "Observed clustering of C2 IPs around AS-197695 (REG.RU). Multiple IPs share /24 prefix 185.220.101.x suggesting coordinated infrastructure acquisition. Correlates with T1110 brute-force pattern — likely credential harvesting before pivot.",
    author: "Ahmad R.",
    createdAt: "2h ago",
    updatedAt: "20 min ago",
    tags: ["C2", "Banking", "Infrastructure"],
    linkedIocs: ["185.220.101.47", "185.220.101.12"],
    linkedInvestigation: "INV-042",
    pinned: true,
  },
  {
    id: "n2",
    title: "URLhaus Campaign — Payload Delivery Mechanism",
    content: "Payload delivery via compromised WordPress sites acting as stage-1 redirectors. The redirect chain is: compromised-wp.xyz → nginx-proxy.evil-cdn-dist.net → final RAR dropper. User-agent filtering observed — mobile UAs are served a benign 404.",
    author: "Siti N.",
    createdAt: "5h ago",
    updatedAt: "3h ago",
    tags: ["Malware", "RedirectChain", "T1567"],
    linkedIocs: ["evil-cdn-dist.net", "http://malware-drop.xyz/payload.exe"],
    linkedInvestigation: "INV-039",
    pinned: false,
  },
  {
    id: "n3",
    title: "Nigerian Phishing Actor — TTP Attribution",
    content: "Phishing kit reuses template from 'Silver Sparrow' variant documented in 2024 MISP cluster. Email headers show relay via compromised Nigerian ISP (MTN NG). Target profile: corporate O365 credentials from Indonesian enterprises.",
    author: "Budi S.",
    createdAt: "14h ago",
    updatedAt: "8h ago",
    tags: ["Phishing", "Attribution", "Nigeria"],
    linkedIocs: ["attacker@phishing-ops.io"],
    linkedInvestigation: "INV-038",
    pinned: false,
  },
  {
    id: "n4",
    title: "MITRE T1486 — Conti Ransomware Variant — Hash Analysis",
    content: "MD5 a1b2c3d4e5f67890 matches Conti v3 dropper. VT detection ratio 47/72. Packed with UPX v3.96. Drops scheduled task 'WindowsUpdate_KB4038748' for persistence. C2 beacon to 198.51.100.1:4444 every 300s with AES-256 encrypted traffic.",
    author: "Ahmad R.",
    createdAt: "3d ago",
    updatedAt: "2d ago",
    tags: ["Ransomware", "Conti", "T1486", "Persistence"],
    linkedIocs: ["a1b2c3d4e5f67890...", "198.51.100.1"],
    linkedInvestigation: "INV-031",
    pinned: true,
  },
];

export default function ResearchNotesPage() {
  const [notes, setNotes] = useState(mockNotes);
  const [search, setSearch] = useState("");
  const [editingId, setEditingId] = useState<string | null>(null);
  const [newNote, setNewNote] = useState(false);
  const [newContent, setNewContent] = useState("");
  const [newTitle, setNewTitle] = useState("");

  const filtered = notes.filter((n) => {
    const q = search.toLowerCase();
    return (
      n.title.toLowerCase().includes(q) ||
      n.content.toLowerCase().includes(q) ||
      n.tags.some((t) => t.toLowerCase().includes(q))
    );
  });

  const sorted = [...filtered].sort((a, b) => {
    if (a.pinned && !b.pinned) return -1;
    if (!a.pinned && b.pinned) return 1;
    return 0;
  });

  const deleteNote = (id: string) => {
    setNotes((prev) => prev.filter((n) => n.id !== id));
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-start justify-between gap-4">
        <div className="space-y-1">
          <Badge variant="outline" className="border-line-dim bg-panel text-ink-muted">Workspace</Badge>
          <div>
            <h1 className="font-display text-2xl font-bold tracking-tight text-ink-bright">Research Notes</h1>
            <p className="mt-1 max-w-3xl text-base text-ink-muted">
              Working area for analyst notes, contextual findings, and narrative build-up around evolving threat activity.
            </p>
          </div>
        </div>
        <Button className="gap-1.5 shrink-0" onClick={() => setNewNote(true)}>
          <Plus className="h-4 w-4" /> New Note
        </Button>
      </div>

      {/* Search */}
      <div className="relative">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-ink-muted" />
        <Input
          placeholder="Search notes, tags, IOC references..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="pl-9 bg-panel border-line-dim"
        />
      </div>

      {/* New note input */}
      {newNote && (
        <Card className="border-token bg-panel">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm text-token">New Research Note</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <Input
              placeholder="Note title..."
              value={newTitle}
              onChange={(e) => setNewTitle(e.target.value)}
              className="bg-raised border-line-dim text-sm"
            />
            <Textarea
              placeholder="Write your analysis, observations, or findings..."
              value={newContent}
              onChange={(e) => setNewContent(e.target.value)}
              rows={4}
              className="bg-raised border-line-dim text-sm font-mono resize-none"
            />
            <div className="flex justify-end gap-2">
              <Button variant="ghost" size="sm" onClick={() => setNewNote(false)}>Cancel</Button>
              <Button size="sm" onClick={() => {
                if (newTitle.trim()) {
                  const note: ResearchNote = {
                    id: Date.now().toString(),
                    title: newTitle,
                    content: newContent,
                    author: "You",
                    createdAt: "Just now",
                    updatedAt: "Just now",
                    tags: [],
                    linkedIocs: [],
                    linkedInvestigation: null,
                    pinned: false,
                  };
                  setNotes((prev) => [note, ...prev]);
                  setNewNote(false);
                  setNewTitle("");
                  setNewContent("");
                }
              }}>Save Note</Button>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Notes feed */}
      <div className="space-y-4">
        {sorted.map((note) => (
          <div
            key={note.id}
            className={`rounded-xl border bg-panel shadow-[var(--shadow-card)] transition-colors hover:border-line-mid ${note.pinned ? "border-token/40" : "border-line-dim"}`}
          >
            <div className="p-5">
              {/* Note header */}
              <div className="flex items-start justify-between gap-3">
                <div className="flex-1">
                  <div className="flex items-center gap-2 flex-wrap">
                    {note.pinned && (
                      <span className="rounded bg-token-dim px-1.5 py-0.5 text-xs text-token font-medium">Pinned</span>
                    )}
                    {note.linkedInvestigation && (
                      <span className="rounded bg-info-dim px-2 py-0.5 font-mono text-xs text-info" style={{ backgroundColor: "var(--info-dim)", color: "var(--info)" }}>
                        {note.linkedInvestigation}
                      </span>
                    )}
                  </div>
                  <h3 className="mt-1.5 text-sm font-semibold text-ink-bright leading-snug">{note.title}</h3>
                </div>
                <div className="flex items-center gap-1 shrink-0">
                  <Button
                    variant="ghost"
                    size="sm"
                    className="h-7 w-7 p-0"
                    onClick={() => setEditingId(editingId === note.id ? null : note.id)}
                  >
                    <Edit3 className="h-3.5 w-3.5 text-ink-muted" />
                  </Button>
                  <Button
                    variant="ghost"
                    size="sm"
                    className="h-7 w-7 p-0 text-ink-ghost hover:text-critical"
                    onClick={() => deleteNote(note.id)}
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                  </Button>
                </div>
              </div>

              {/* Content */}
              {editingId === note.id ? (
                <div className="mt-3 space-y-2">
                  <Textarea
                    defaultValue={note.content}
                    rows={4}
                    className="bg-raised border-line-dim text-sm font-mono resize-none"
                  />
                  <div className="flex justify-end gap-2">
                    <Button variant="ghost" size="sm" onClick={() => setEditingId(null)}>Cancel</Button>
                    <Button size="sm" onClick={() => setEditingId(null)}>Save</Button>
                  </div>
                </div>
              ) : (
                <p className="mt-3 text-sm text-ink-dim leading-relaxed">{note.content}</p>
              )}

              {/* Metadata footer */}
              <div className="mt-4 space-y-2">
                {note.linkedIocs.length > 0 && (
                  <div className="flex items-center gap-1.5 flex-wrap">
                    <Shield className="h-3 w-3 text-ink-ghost" />
                    {note.linkedIocs.map((ioc) => (
                      <span key={ioc} className="font-mono text-xs text-token rounded bg-token-dim px-1.5 py-0.5 border border-[var(--token-glow)]">{ioc}</span>
                    ))}
                  </div>
                )}
                {note.tags.length > 0 && (
                  <div className="flex items-center gap-1.5 flex-wrap">
                    <Tag className="h-3 w-3 text-ink-ghost" />
                    {note.tags.map((tag) => (
                      <span key={tag} className="rounded border border-line-dim bg-raised px-1.5 py-0.5 font-mono text-xs text-ink-muted">
                        {tag}
                      </span>
                    ))}
                  </div>
                )}
                <div className="flex items-center gap-4 text-xs text-ink-ghost">
                  <span className="flex items-center gap-1">
                    <User className="h-3 w-3" /> {note.author}
                  </span>
                  <span className="flex items-center gap-1">
                    <Clock className="h-3 w-3" /> {note.updatedAt}
                  </span>
                  <span className="flex items-center gap-1">
                    <BookOpen className="h-3 w-3" /> Created {note.createdAt}
                  </span>
                </div>
              </div>
            </div>
          </div>
        ))}

        {sorted.length === 0 && (
          <div className="flex flex-col items-center justify-center py-16 text-center">
            <BookOpen className="h-8 w-8 text-ink-ghost mb-3" />
            <p className="text-sm text-ink-muted">No notes match your search</p>
            <Button variant="ghost" size="sm" className="mt-2" onClick={() => setSearch("")}>
              Clear search
            </Button>
          </div>
        )}
      </div>
    </div>
  );
}
