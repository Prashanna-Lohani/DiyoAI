"use client";

import { useRef, useState, type ReactNode } from "react";
import { EditorContent, useEditor, useEditorState, type Editor } from "@tiptap/react";
import StarterKit from "@tiptap/starter-kit";
import { Color, FontFamily, FontSize, TextStyle } from "@tiptap/extension-text-style";
import Highlight from "@tiptap/extension-highlight";
import TextAlign from "@tiptap/extension-text-align";
import Image from "@tiptap/extension-image";
import Placeholder from "@tiptap/extension-placeholder";

const FONTS = [
  { label: "Default", value: "" },
  { label: "Serif", value: "Georgia, 'Times New Roman', serif" },
  { label: "Sans", value: "Verdana, Geneva, sans-serif" },
  { label: "Rounded", value: "'Trebuchet MS', Helvetica, sans-serif" },
  { label: "Typewriter", value: "'Courier New', Courier, monospace" },
  { label: "Handwritten", value: "'Comic Sans MS', 'Comic Sans', cursive" },
];
const SIZES = ["12px", "14px", "16px", "18px", "20px", "24px", "28px", "32px", "40px", "48px"];
const COLORS = ["#0f1b30", "#5b6b82", "#dc2626", "#ea580c", "#ca8a04", "#16a34a", "#0d9488", "#2473cc", "#4f46e5", "#9333ea", "#db2777", "#ffffff"];
const HIGHLIGHTS = ["#fef08a", "#bbf7d0", "#bfdbfe", "#fbcfe8", "#fed7aa", "#e9d5ff"];

// The editor shows pictures through the admin's media route; the saved content
// uses the website's own paths. These two convert between them.
export const toEditorHtml = (html: string) => html.replaceAll('src="/blog/', 'src="/api/media/blog/');
export const toStoredHtml = (html: string) => html.replaceAll('src="/api/media/blog/', 'src="/blog/');

const BTN =
  "flex h-9 min-w-9 cursor-pointer items-center justify-center rounded-lg px-2 text-sm font-semibold transition hover:bg-muted disabled:cursor-not-allowed disabled:opacity-35";
const SELECT = "h-9 cursor-pointer rounded-lg border border-border bg-background px-2 text-sm outline-none focus:border-primary";

function Btn({
  label,
  active,
  onClick,
  disabled,
  children,
}: {
  label: string;
  active?: boolean;
  onClick: () => void;
  disabled?: boolean;
  children: ReactNode;
}) {
  return (
    <button
      type="button"
      title={label}
      aria-label={label}
      aria-pressed={active}
      disabled={disabled}
      // mouse down would steal the text selection from the editor
      onMouseDown={(e) => e.preventDefault()}
      onClick={onClick}
      className={`${BTN} ${active ? "bg-primary/15 text-primary" : ""}`}
    >
      {children}
    </button>
  );
}

const Divider = () => <span aria-hidden="true" className="mx-1 h-6 w-px bg-border" />;

function Swatches({
  label,
  icon,
  current,
  colors,
  onPick,
  onClear,
}: {
  label: string;
  icon: ReactNode;
  current?: string;
  colors: string[];
  onPick: (color: string) => void;
  onClear: () => void;
}) {
  const [open, setOpen] = useState(false);
  return (
    <div className="relative">
      <button
        type="button"
        title={label}
        aria-label={label}
        aria-expanded={open}
        onMouseDown={(e) => e.preventDefault()}
        onClick={() => setOpen((v) => !v)}
        className={`${BTN} flex-col gap-0.5`}
      >
        {icon}
        <span className="h-1 w-5 rounded-full border border-border" style={{ background: current || "transparent" }} />
      </button>
      {open && (
        <>
          <div className="fixed inset-0 z-40" onClick={() => setOpen(false)} aria-hidden="true" />
          <div className="absolute top-full left-0 z-50 mt-2 w-56 rounded-xl border border-border bg-card p-3 shadow-xl">
            <div className="grid grid-cols-6 gap-2">
              {colors.map((color) => (
                <button
                  key={color}
                  type="button"
                  aria-label={color}
                  onMouseDown={(e) => e.preventDefault()}
                  onClick={() => {
                    onPick(color);
                    setOpen(false);
                  }}
                  className="size-7 cursor-pointer rounded-full border border-border transition hover:scale-110"
                  style={{ background: color }}
                />
              ))}
            </div>
            <label className="mt-3 flex cursor-pointer items-center gap-2 text-xs font-semibold">
              Custom
              <input
                type="color"
                value={current && /^#[0-9a-f]{6}$/i.test(current) ? current : "#2473cc"}
                onChange={(e) => onPick(e.target.value)}
                className="h-7 w-10 cursor-pointer rounded border border-border bg-transparent"
              />
            </label>
            <button
              type="button"
              onMouseDown={(e) => e.preventDefault()}
              onClick={() => {
                onClear();
                setOpen(false);
              }}
              className="mt-3 w-full cursor-pointer rounded-lg border border-border py-1.5 text-xs font-semibold hover:bg-muted"
            >
              Remove
            </button>
          </div>
        </>
      )}
    </div>
  );
}

function LinkButton({ editor, active }: { editor: Editor; active: boolean }) {
  const [open, setOpen] = useState(false);
  const [url, setUrl] = useState("");

  const toggle = () => {
    if (!open) setUrl((editor.getAttributes("link").href as string | undefined) ?? "");
    setOpen((v) => !v);
  };
  const apply = () => {
    const href = url.trim();
    if (!href) editor.chain().focus().unsetLink().run();
    else editor.chain().focus().extendMarkRange("link").setLink({ href: /^(https?:|mailto:|tel:|\/|#)/i.test(href) ? href : `https://${href}` }).run();
    setOpen(false);
  };

  return (
    <div className="relative">
      <Btn label="Link" active={active} onClick={toggle}>
        <svg viewBox="0 0 24 24" className="size-4" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M10 13a5 5 0 0 0 7.5.5l3-3a5 5 0 0 0-7-7l-1.7 1.7M14 11a5 5 0 0 0-7.5-.5l-3 3a5 5 0 0 0 7 7l1.7-1.7" /></svg>
      </Btn>
      {open && (
        <>
          <div className="fixed inset-0 z-40" onClick={() => setOpen(false)} aria-hidden="true" />
          <div className="absolute top-full left-0 z-50 mt-2 w-72 rounded-xl border border-border bg-card p-3 shadow-xl">
            <input
              autoFocus
              value={url}
              onChange={(e) => setUrl(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && (e.preventDefault(), apply())}
              placeholder="https://example.com"
              className="h-9 w-full rounded-lg border border-border bg-background px-3 text-sm outline-none focus:border-primary"
            />
            <div className="mt-3 flex gap-2">
              <button type="button" onClick={apply} className="h-8 flex-1 cursor-pointer rounded-lg bg-primary text-xs font-bold text-primary-foreground">
                {url.trim() ? "Apply" : "Remove link"}
              </button>
              <button type="button" onClick={() => setOpen(false)} className="h-8 cursor-pointer rounded-lg border border-border px-3 text-xs font-semibold hover:bg-muted">
                Cancel
              </button>
            </div>
          </div>
        </>
      )}
    </div>
  );
}

function Toolbar({ editor, onUploadError }: { editor: Editor; onUploadError: (message: string) => void }) {
  const fileRef = useRef<HTMLInputElement>(null);
  const [uploading, setUploading] = useState(false);

  const s = useEditorState({
    editor,
    selector: ({ editor: e }) => ({
      bold: e.isActive("bold"),
      italic: e.isActive("italic"),
      underline: e.isActive("underline"),
      strike: e.isActive("strike"),
      code: e.isActive("code"),
      link: e.isActive("link"),
      bullet: e.isActive("bulletList"),
      ordered: e.isActive("orderedList"),
      quote: e.isActive("blockquote"),
      codeBlock: e.isActive("codeBlock"),
      left: e.isActive({ textAlign: "left" }),
      center: e.isActive({ textAlign: "center" }),
      right: e.isActive({ textAlign: "right" }),
      justify: e.isActive({ textAlign: "justify" }),
      heading: [1, 2, 3].find((level) => e.isActive("heading", { level })) ?? 0,
      font: (e.getAttributes("textStyle").fontFamily as string | undefined) ?? "",
      size: (e.getAttributes("textStyle").fontSize as string | undefined) ?? "",
      color: e.getAttributes("textStyle").color as string | undefined,
      highlight: e.getAttributes("highlight").color as string | undefined,
      canUndo: e.can().undo(),
      canRedo: e.can().redo(),
    }),
  });

  const run = () => editor.chain().focus();

  const upload = async (file: File) => {
    setUploading(true);
    try {
      const body = new FormData();
      body.set("file", file);
      const res = await fetch("/api/upload", { method: "POST", body });
      const data = (await res.json()) as { src?: string; error?: string };
      if (!res.ok || !data.src) throw new Error(data.error ?? "Upload failed");
      run().setImage({ src: `/api/media${data.src}` }).run();
    } catch (error) {
      onUploadError(error instanceof Error ? error.message : "Upload failed");
    } finally {
      setUploading(false);
    }
  };

  const icon = (d: string) => (
    <svg viewBox="0 0 24 24" className="size-4" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={d} /></svg>
  );

  return (
    <div className="flex flex-wrap items-center gap-1 border-b border-border bg-card px-2 py-2">
      <Btn label="Undo" disabled={!s.canUndo} onClick={() => run().undo().run()}>{icon("M3 7v6h6M3 13a9 9 0 1 0 3-7.7L3 8")}</Btn>
      <Btn label="Redo" disabled={!s.canRedo} onClick={() => run().redo().run()}>{icon("M21 7v6h-6M21 13a9 9 0 1 1-3-7.7L21 8")}</Btn>
      <Divider />

      <select
        aria-label="Text style"
        value={s.heading}
        onChange={(e) => {
          const level = Number(e.target.value);
          if (level === 0) run().setParagraph().run();
          else run().toggleHeading({ level: level as 1 | 2 | 3 }).run();
        }}
        className={SELECT}
      >
        <option value={0}>Paragraph</option>
        <option value={1}>Heading 1</option>
        <option value={2}>Heading 2</option>
        <option value={3}>Heading 3</option>
      </select>
      <select
        aria-label="Font"
        value={FONTS.some((f) => f.value === s.font) ? s.font : ""}
        onChange={(e) => (e.target.value ? run().setFontFamily(e.target.value).run() : run().unsetFontFamily().run())}
        className={SELECT}
      >
        {FONTS.map((f) => (
          <option key={f.label} value={f.value}>{f.label}</option>
        ))}
      </select>
      <select
        aria-label="Font size"
        value={s.size}
        onChange={(e) => (e.target.value ? run().setFontSize(e.target.value).run() : run().unsetFontSize().run())}
        className={SELECT}
      >
        <option value="">Size</option>
        {SIZES.map((size) => (
          <option key={size} value={size}>{size.replace("px", "")}</option>
        ))}
      </select>
      <Divider />

      <Btn label="Bold" active={s.bold} onClick={() => run().toggleBold().run()}><b>B</b></Btn>
      <Btn label="Italic" active={s.italic} onClick={() => run().toggleItalic().run()}><i className="font-serif">I</i></Btn>
      <Btn label="Underline" active={s.underline} onClick={() => run().toggleUnderline().run()}><u>U</u></Btn>
      <Btn label="Strikethrough" active={s.strike} onClick={() => run().toggleStrike().run()}><s>S</s></Btn>
      <Swatches
        label="Text colour"
        icon={<span className="text-sm leading-none font-bold">A</span>}
        current={s.color}
        colors={COLORS}
        onPick={(c) => run().setColor(c).run()}
        onClear={() => run().unsetColor().run()}
      />
      <Swatches
        label="Highlight colour"
        icon={icon("m9 11-6 6v3h9l3-3M22 12l-4.6 4.6a2 2 0 0 1-2.8 0l-5.2-5.2a2 2 0 0 1 0-2.8L14 4")}
        current={s.highlight}
        colors={HIGHLIGHTS}
        onPick={(c) => run().setHighlight({ color: c }).run()}
        onClear={() => run().unsetHighlight().run()}
      />
      <Divider />

      <Btn label="Align left" active={s.left} onClick={() => run().setTextAlign("left").run()}>{icon("M3 6h18M3 12h12M3 18h16")}</Btn>
      <Btn label="Align centre" active={s.center} onClick={() => run().setTextAlign("center").run()}>{icon("M3 6h18M6 12h12M4 18h16")}</Btn>
      <Btn label="Align right" active={s.right} onClick={() => run().setTextAlign("right").run()}>{icon("M3 6h18M9 12h12M5 18h16")}</Btn>
      <Btn label="Justify" active={s.justify} onClick={() => run().setTextAlign("justify").run()}>{icon("M3 6h18M3 12h18M3 18h18")}</Btn>
      <Divider />

      <Btn label="Bullet list" active={s.bullet} onClick={() => run().toggleBulletList().run()}>{icon("M9 6h12M9 12h12M9 18h12M4 6h.01M4 12h.01M4 18h.01")}</Btn>
      <Btn label="Numbered list" active={s.ordered} onClick={() => run().toggleOrderedList().run()}>{icon("M10 6h11M10 12h11M10 18h11M4 6h1v4M4 10h2M6 18H4c0-1 2-2 2-3s-1-1.5-2-1")}</Btn>
      <Btn label="Quote" active={s.quote} onClick={() => run().toggleBlockquote().run()}>{icon("M3 21c3 0 7-1 7-8V5H4v7h4M14 21c3 0 7-1 7-8V5h-6v7h4")}</Btn>
      <Btn label="Code block" active={s.codeBlock} onClick={() => run().toggleCodeBlock().run()}>{icon("m16 18 6-6-6-6M8 6l-6 6 6 6")}</Btn>
      <Btn label="Divider line" onClick={() => run().setHorizontalRule().run()}>{icon("M3 12h18")}</Btn>
      <Divider />

      <LinkButton editor={editor} active={s.link} />
      <Btn label="Insert image" disabled={uploading} onClick={() => fileRef.current?.click()}>
        {uploading ? <span className="text-xs">…</span> : icon("M21 15l-5-5L5 21M3 3h18v18H3zM8.5 10a1.5 1.5 0 1 0 0-3 1.5 1.5 0 0 0 0 3z")}
      </Btn>
      <Btn label="Clear formatting" onClick={() => run().unsetAllMarks().clearNodes().run()}>{icon("M4 7V4h16v3M5 20h6M13 4 8 20M15 15l5 5M20 15l-5 5")}</Btn>
      <input
        ref={fileRef}
        type="file"
        accept="image/jpeg,image/png,image/webp,image/gif"
        hidden
        onChange={(e) => {
          const file = e.target.files?.[0];
          e.target.value = "";
          if (file) void upload(file);
        }}
      />
    </div>
  );
}

export function RichEditor({
  value,
  onChange,
  onError,
}: {
  value: string;
  onChange: (html: string) => void;
  onError: (message: string) => void;
}) {
  const editor = useEditor({
    immediatelyRender: false,
    content: toEditorHtml(value),
    extensions: [
      StarterKit.configure({ heading: { levels: [1, 2, 3] }, link: { openOnClick: false, autolink: true } }),
      TextStyle,
      Color,
      FontFamily,
      FontSize,
      Highlight.configure({ multicolor: true }),
      TextAlign.configure({ types: ["heading", "paragraph"] }),
      Image,
      Placeholder.configure({ placeholder: "Start writing your post…" }),
    ],
    editorProps: { attributes: { class: "rich-content min-h-[420px] px-6 py-6 outline-none md:px-10" } },
    onUpdate: ({ editor: e }) => onChange(toStoredHtml(e.getHTML())),
  });

  if (!editor) return <div className="h-[520px] animate-pulse rounded-2xl border border-border bg-card" />;

  const words = editor.getText().trim().split(/\s+/).filter(Boolean).length;

  return (
    <div className="overflow-clip rounded-2xl border border-border bg-card shadow-sm focus-within:border-primary/50 focus-within:shadow-md focus-within:shadow-primary/10">
      <div className="sticky top-16 z-10">
        <Toolbar editor={editor} onUploadError={onError} />
      </div>
      <EditorContent editor={editor} />
      <div className="flex justify-between border-t border-border px-4 py-2 text-xs text-muted-foreground">
        <span>{words} {words === 1 ? "word" : "words"}</span>
        <span>≈ {Math.max(1, Math.round(words / 200))} min read</span>
      </div>
    </div>
  );
}
