import { useEffect, useState } from "react";
import { Redirect } from "wouter";
import { useLocation } from "wouter";
import { useQueryClient } from "@tanstack/react-query";
import {
  useGetSiteContent,
  useUpdateSiteContent,
  useListGalleryImages,
  useCreateGalleryImage,
  useDeleteGalleryImage,
  useReorderGalleryImages,
  getGetSiteContentQueryKey,
  getListGalleryImagesQueryKey,
  type GalleryImage,
} from "@workspace/api-client-react";
import { siteConfig as defaultSiteConfig } from "@/content/site";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";
import { Trash2, ArrowUp, ArrowDown, LogOut, Upload, Loader2 } from "lucide-react";
import { useAdminAuth } from "@/lib/adminAuth";

type SiteConfig = typeof defaultSiteConfig;

function objectPathToUrl(p: string) {
  if (p.startsWith("/objects/")) return `/api/storage${p}`;
  if (p.startsWith("/gallery/")) return p;
  return `/api${p}`;
}

export default function AdminPage() {
  const { isAdmin } = useAdminAuth();

  if (isAdmin === null) {
    return (
      <div className="min-h-[100dvh] flex items-center justify-center bg-background">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
      </div>
    );
  }

  if (isAdmin === false) {
    return <Redirect to="/sign-in" />;
  }

  return <AdminPanel />;
}

function AdminPanel() {
  const { logout } = useAdminAuth();
  const [, setLocation] = useLocation();
  const { toast } = useToast();
  const queryClient = useQueryClient();

  const { data: serverContent, isLoading: contentLoading } = useGetSiteContent();
  const [content, setContent] = useState<SiteConfig | null>(null);

  useEffect(() => {
    if (serverContent) {
      setContent({ ...defaultSiteConfig, ...(serverContent as object) } as SiteConfig);
    } else if (!contentLoading) {
      setContent(defaultSiteConfig);
    }
  }, [serverContent, contentLoading]);

  const updateContentMutation = useUpdateSiteContent({
    mutation: {
      onSuccess: () => {
        toast({ title: "Conținutul a fost salvat." });
        queryClient.invalidateQueries({ queryKey: getGetSiteContentQueryKey() });
      },
      onError: (err: any) => {
        toast({
          title: "Eroare la salvare",
          description: err?.message ?? "Încearcă din nou.",
          variant: "destructive",
        });
      },
    },
  });

  if (!content || contentLoading) {
    return (
      <div className="min-h-[100dvh] flex items-center justify-center bg-background pt-24">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
      </div>
    );
  }

  const update = (path: (string | number)[], value: unknown) => {
    setContent((prev) => {
      if (!prev) return prev;
      const next = structuredClone(prev) as any;
      let cur = next;
      for (let i = 0; i < path.length - 1; i++) cur = cur[path[i]];
      cur[path[path.length - 1]] = value;
      return next;
    });
  };

  const save = () => {
    if (!content) return;
    updateContentMutation.mutate({ data: content as any });
  };

  const handleLogout = async () => {
    await logout();
    setLocation("/sign-in");
  };

  return (
    <div className="min-h-[100dvh] bg-background pt-24 pb-16">
      <div className="container mx-auto px-6 md:px-12 max-w-5xl">
        <div className="flex flex-wrap items-center justify-between gap-4 mb-10 border-b border-border pb-6">
          <div>
            <h1 className="font-serif text-3xl text-foreground">Panou administrare</h1>
            <p className="text-sm text-muted-foreground mt-1">
              Conectat ca admin@miafashion.ro
            </p>
          </div>
          <Button variant="outline" onClick={handleLogout}>
            <LogOut className="w-4 h-4 mr-2" /> Ieșire
          </Button>
        </div>

        <section className="mb-12">
          <h2 className="font-serif text-2xl text-foreground mb-6">Imagini galerie</h2>
          <GalleryAdmin />
        </section>

        <section className="space-y-8">
          <h2 className="font-serif text-2xl text-foreground">Texte și informații</h2>

          <Card title="Brand">
            <Field label="Nume">
              <Input
                value={content.brand.name}
                onChange={(e) => update(["brand", "name"], e.target.value)}
              />
            </Field>
            <Field label="Slogan (sub nume)">
              <Input
                value={content.brand.tagline}
                onChange={(e) => update(["brand", "tagline"], e.target.value)}
              />
            </Field>
            <Field label="Descriere scurtă (footer)">
              <Textarea
                rows={3}
                value={content.brand.description}
                onChange={(e) => update(["brand", "description"], e.target.value)}
              />
            </Field>
          </Card>

          <Card title="Pagina principală (Hero)">
            <Field label="Subtitlu">
              <Input
                value={content.home.hero.subtitle}
                onChange={(e) => update(["home", "hero", "subtitle"], e.target.value)}
              />
            </Field>
            <Field label="Buton (CTA)">
              <Input
                value={content.home.hero.cta}
                onChange={(e) => update(["home", "hero", "cta"], e.target.value)}
              />
            </Field>
          </Card>

          <Card title="Povestea (intro)">
            <Field label="Titlu">
              <Input
                value={content.home.intro.title}
                onChange={(e) => update(["home", "intro", "title"], e.target.value)}
              />
            </Field>
            <Field label="Paragrafe (separate cu rând gol)">
              <Textarea
                rows={12}
                value={content.home.intro.paragraphs.join("\n\n")}
                onChange={(e) =>
                  update(
                    ["home", "intro", "paragraphs"],
                    e.target.value
                      .split(/\n\s*\n/)
                      .map((s) => s.trim())
                      .filter(Boolean),
                  )
                }
              />
            </Field>
          </Card>

          <Card title="Manifest (citatul)">
            <Field label="Text">
              <Textarea
                rows={3}
                value={content.home.manifesto.text}
                onChange={(e) => update(["home", "manifesto", "text"], e.target.value)}
              />
            </Field>
          </Card>

          <Card title="Magazinul nostru">
            <Field label="Titlu">
              <Input
                value={content.home.atmosphere.title}
                onChange={(e) => update(["home", "atmosphere", "title"], e.target.value)}
              />
            </Field>
            <Field label="Text">
              <Textarea
                rows={3}
                value={content.home.atmosphere.text}
                onChange={(e) => update(["home", "atmosphere", "text"], e.target.value)}
              />
            </Field>
          </Card>

          <Card title="Galerie (titluri)">
            <Field label="Titlu">
              <Input
                value={content.gallery.title}
                onChange={(e) => update(["gallery", "title"], e.target.value)}
              />
            </Field>
            <Field label="Subtitlu">
              <Input
                value={content.gallery.subtitle}
                onChange={(e) => update(["gallery", "subtitle"], e.target.value)}
              />
            </Field>
          </Card>

          <Card title="Contact">
            <Field label="Adresă">
              <Input
                value={content.contact.info.address}
                onChange={(e) => update(["contact", "info", "address"], e.target.value)}
              />
            </Field>
            <Field label="Telefon">
              <Input
                value={content.contact.info.phone}
                onChange={(e) => update(["contact", "info", "phone"], e.target.value)}
              />
            </Field>
            <Field label="Email">
              <Input
                value={content.contact.info.email}
                onChange={(e) => update(["contact", "info", "email"], e.target.value)}
              />
            </Field>
            <Field label="Program (zile lucrătoare)">
              <Input
                value={content.contact.info.hours.weekdays}
                onChange={(e) =>
                  update(["contact", "info", "hours", "weekdays"], e.target.value)
                }
              />
            </Field>
            <Field label="Program (weekend)">
              <Input
                value={content.contact.info.hours.weekend}
                onChange={(e) =>
                  update(["contact", "info", "hours", "weekend"], e.target.value)
                }
              />
            </Field>
          </Card>

          <Card title="Social media">
            <Field label="Instagram URL">
              <Input
                value={content.contact.social.instagram}
                onChange={(e) =>
                  update(["contact", "social", "instagram"], e.target.value)
                }
              />
            </Field>
            <Field label="Facebook URL">
              <Input
                value={content.contact.social.facebook}
                onChange={(e) =>
                  update(["contact", "social", "facebook"], e.target.value)
                }
              />
            </Field>
            <Field label="TikTok URL">
              <Input
                value={content.contact.social.tiktok}
                onChange={(e) =>
                  update(["contact", "social", "tiktok"], e.target.value)
                }
              />
            </Field>
            <Field label="@ handle">
              <Input
                value={content.contact.social.handle}
                onChange={(e) =>
                  update(["contact", "social", "handle"], e.target.value)
                }
              />
            </Field>
          </Card>

          <div className="flex justify-end pt-4 sticky bottom-4 z-10">
            <Button
              size="lg"
              onClick={save}
              disabled={updateContentMutation.isPending}
              className="shadow-lg"
            >
              {updateContentMutation.isPending && (
                <Loader2 className="w-4 h-4 mr-2 animate-spin" />
              )}
              Salvează modificările
            </Button>
          </div>
        </section>
      </div>
    </div>
  );
}

function Card({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="border border-border rounded-lg p-6 bg-card space-y-4">
      <h3 className="font-serif text-lg text-foreground">{title}</h3>
      {children}
    </div>
  );
}

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <label className="block">
      <span className="block text-xs uppercase tracking-widest text-muted-foreground mb-2">
        {label}
      </span>
      {children}
    </label>
  );
}

function GalleryAdmin() {
  const { toast } = useToast();
  const queryClient = useQueryClient();
  const { data: items = [], refetch } = useListGalleryImages();
  const [uploading, setUploading] = useState(false);

  const invalidate = () =>
    queryClient.invalidateQueries({ queryKey: getListGalleryImagesQueryKey() });

  const createMutation = useCreateGalleryImage({
    mutation: { onSuccess: () => invalidate() },
  });
  const deleteMutation = useDeleteGalleryImage({
    mutation: { onSuccess: () => invalidate() },
  });
  const reorderMutation = useReorderGalleryImages({
    mutation: { onSuccess: () => invalidate() },
  });

  const handleUpload = async (files: FileList | null) => {
    if (!files || files.length === 0) return;
    setUploading(true);
    try {
      for (const file of Array.from(files)) {
        const fd = new FormData();
        fd.append("file", file);
        const r = await fetch("/api/upload", {
          method: "POST",
          credentials: "include",
          body: fd,
        });
        if (!r.ok) {
          const err = (await r.json().catch(() => ({}))) as { error?: string };
          throw new Error(err.error ?? "Upload a eșuat");
        }
        const { objectPath } = (await r.json()) as { objectPath: string };
        await createMutation.mutateAsync({ data: { objectPath, alt: "" } });
      }
      toast({ title: "Imaginile au fost adăugate." });
      await refetch();
    } catch (e: any) {
      toast({
        title: "Eroare la încărcare",
        description: e?.message ?? "Încearcă din nou.",
        variant: "destructive",
      });
    } finally {
      setUploading(false);
    }
  };

  const move = (idx: number, dir: -1 | 1) => {
    const next = [...items];
    const target = idx + dir;
    if (target < 0 || target >= next.length) return;
    [next[idx], next[target]] = [next[target], next[idx]];
    reorderMutation.mutate({ data: { ids: next.map((i) => i.id) } });
  };

  const remove = (id: string) => {
    if (!confirm("Sigur vrei să ștergi această imagine?")) return;
    deleteMutation.mutate({ id });
  };

  return (
    <div className="border border-border rounded-lg p-6 bg-card">
      <div className="flex items-center justify-between mb-6 flex-wrap gap-4">
        <p className="text-sm text-muted-foreground">
          {items.length} {items.length === 1 ? "imagine" : "imagini"} în galerie.
        </p>
        <label className="inline-flex">
          <input
            type="file"
            multiple
            accept="image/*"
            className="hidden"
            disabled={uploading}
            onChange={(e) => {
              handleUpload(e.target.files);
              e.target.value = "";
            }}
          />
          <span
            className={`inline-flex items-center gap-2 px-4 py-2 rounded-md text-sm cursor-pointer bg-primary text-primary-foreground hover:opacity-90 ${
              uploading ? "opacity-60 pointer-events-none" : ""
            }`}
          >
            {uploading ? (
              <Loader2 className="w-4 h-4 animate-spin" />
            ) : (
              <Upload className="w-4 h-4" />
            )}
            {uploading ? "Se încarcă…" : "Încarcă imagini"}
          </span>
        </label>
      </div>

      {items.length === 0 ? (
        <p className="text-sm text-muted-foreground py-8 text-center">
          Nu există imagini încărcate. Adaugă imagini folosind butonul de mai sus.
          Deocamdată se afișează imaginile implicite din galerie.
        </p>
      ) : (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
          {items.map((item: GalleryImage, idx: number) => (
            <div key={item.id} className="border border-border rounded overflow-hidden">
              <div className="relative aspect-[3/4] bg-muted">
                <img
                  src={objectPathToUrl(item.objectPath)}
                  alt={item.alt || ""}
                  className="absolute inset-0 w-full h-full object-cover"
                />
              </div>
              <div className="p-2 flex items-center justify-between gap-1">
                <button
                  className="p-1 text-muted-foreground hover:text-primary"
                  onClick={() => move(idx, -1)}
                  disabled={idx === 0}
                  title="Mută sus"
                >
                  <ArrowUp className="w-4 h-4" />
                </button>
                <button
                  className="p-1 text-muted-foreground hover:text-primary"
                  onClick={() => move(idx, 1)}
                  disabled={idx === items.length - 1}
                  title="Mută jos"
                >
                  <ArrowDown className="w-4 h-4" />
                </button>
                <button
                  className="p-1 text-destructive hover:opacity-80 ml-auto"
                  onClick={() => remove(item.id)}
                  title="Șterge"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
