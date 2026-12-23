"use client";

import { useState } from "react";
import { Monitor, Smartphone, Tablet } from "lucide-react";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";

const sizes = [
  { id: "desktop", label: "Desktop", width: "100%", icon: Monitor },
  { id: "tablet", label: "Tablet", width: "768px", icon: Tablet },
  { id: "phone", label: "Phone", width: "390px", icon: Smartphone },
];

// De echte site in een venster, op drie schermbreedtes te bekijken
export function SitePreview({ name, url }: { name: string; url: string }) {
  const [size, setSize] = useState(sizes[0].id);
  const width = sizes.find((s) => s.id === size)?.width;

  return (
    <div className="overflow-hidden rounded-lg border bg-muted/40">
      <div className="hidden items-center justify-between gap-4 border-b bg-card px-3 py-2 md:flex">
        <span className="truncate font-mono text-xs text-muted-foreground">{url}</span>
        <Tabs value={size} onValueChange={setSize}>
          <TabsList aria-label="Preview width">
            {sizes.map(({ id, label, icon: Icon }) => (
              <TabsTrigger key={id} value={id} className="gap-1.5">
                <Icon aria-hidden className="size-4" /> {label}
              </TabsTrigger>
            ))}
          </TabsList>
        </Tabs>
      </div>
      <iframe
        title={`${name} website`}
        src={url}
        style={{ width }}
        className="mx-auto block h-[70vh] max-w-full bg-white"
        loading="lazy"
        referrerPolicy="no-referrer"
        sandbox="allow-scripts allow-same-origin allow-forms allow-popups"
      />
    </div>
  );
}
