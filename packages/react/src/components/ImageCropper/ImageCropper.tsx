import { useCallback, useEffect, useRef, useState, type KeyboardEvent, type PointerEvent } from "react";
import { useYds } from "../../provider/YdsProvider.js";
import { Slider } from "../Slider/Slider.js";

export type CropArea = { x: number; y: number; width: number; height: number };

export type ImageCropperProps = {
  /** A imagem (URL ou object URL de um arquivo escolhido). */
  src: string;
  /** Descrição da imagem pro leitor de tela. */
  alt: string;
  /** `circle` (foto de perfil, padrão) ou `square`/`wide` (capa 16:9). */
  shape?: "circle" | "square" | "wide";
  /** Largura da área de recorte na tela, em px. Padrão: 280. */
  size?: number;
  /** Recebe o recorte em pixels da imagem original, pronto pro `cropImage`. */
  onCropChange?: (area: CropArea) => void;
  maxZoom?: number;
  className?: string;
};

/**
 * Enquadrar a foto de perfil ou a capa: arraste, setas (Shift anda mais), + e − ou o slider de zoom.
 * Devolve a área em pixels da imagem original; `cropImage` gera o arquivo final.
 */
export function ImageCropper({ src, alt, shape = "circle", size = 280, onCropChange, maxZoom = 3, className }: ImageCropperProps) {
  const { messages } = useYds();
  const w = size;
  const h = shape === "wide" ? Math.round((size * 9) / 16) : size;
  const [nat, setNat] = useState<{ w: number; h: number } | null>(null);
  const [zoom, setZoom] = useState(1);
  const [pos, setPos] = useState({ x: 0, y: 0 });
  const drag = useRef<{ x: number; y: number; px: number; py: number } | null>(null);

  const base = nat ? Math.max(w / nat.w, h / nat.h) : 1;
  const scale = base * zoom;
  const clamp = useCallback((p: { x: number; y: number }, s = scale) => {
    if (!nat) return p;
    const mx = Math.max(0, (nat.w * s - w) / 2), my = Math.max(0, (nat.h * s - h) / 2);
    return { x: Math.min(mx, Math.max(-mx, p.x)), y: Math.min(my, Math.max(-my, p.y)) };
  }, [nat, scale, w, h]);

  useEffect(() => {
    if (!nat || !onCropChange) return;
    const cw = w / scale, ch = h / scale;
    const cx = nat.w / 2 - pos.x / scale, cy = nat.h / 2 - pos.y / scale;
    onCropChange({ x: Math.round(cx - cw / 2), y: Math.round(cy - ch / 2), width: Math.round(cw), height: Math.round(ch) });
  }, [nat, pos, scale, w, h, onCropChange]);

  const setZoomClamped = (z: number) => {
    const nz = Math.min(maxZoom, Math.max(1, z));
    setZoom(nz);
    setPos((p) => clamp(p, base * nz));
  };
  const onPointerDown = (e: PointerEvent<HTMLDivElement>) => { e.currentTarget.setPointerCapture(e.pointerId); drag.current = { x: e.clientX, y: e.clientY, px: pos.x, py: pos.y }; };
  const onPointerMove = (e: PointerEvent<HTMLDivElement>) => { const d = drag.current; if (d) setPos(clamp({ x: d.px + e.clientX - d.x, y: d.py + e.clientY - d.y })); };
  const onPointerUp = () => { drag.current = null; };
  const onKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    const step = e.shiftKey ? 40 : 8;
    const moves: Record<string, [number, number]> = { ArrowLeft: [step, 0], ArrowRight: [-step, 0], ArrowUp: [0, step], ArrowDown: [0, -step] };
    if (moves[e.key]) { e.preventDefault(); const [dx, dy] = moves[e.key]; setPos((p) => clamp({ x: p.x + dx, y: p.y + dy })); }
    else if (e.key === "+" || e.key === "=") { e.preventDefault(); setZoomClamped(zoom + 0.1); }
    else if (e.key === "-") { e.preventDefault(); setZoomClamped(zoom - 0.1); }
  };

  return (
    <div className={["yds-cropper", className].filter(Boolean).join(" ")} style={{ width: w }}>
      <div
        className={`yds-cropper__frame yds-cropper__frame--${shape}`}
        style={{ width: w, height: h }}
        tabIndex={0}
        role="group"
        aria-label={`${alt}. ${messages.cropHint}`}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerUp}
        onPointerCancel={onPointerUp}
        onKeyDown={onKeyDown}
      >
        <img
          src={src}
          alt=""
          draggable={false}
          className="yds-cropper__img"
          onLoad={(e) => setNat({ w: e.currentTarget.naturalWidth, h: e.currentTarget.naturalHeight })}
          style={nat ? { width: nat.w, height: nat.h, transform: `translate(-50%, -50%) translate(${pos.x}px, ${pos.y}px) scale(${scale})` } : { opacity: 0 }}
        />
        <span className="yds-cropper__mask" aria-hidden="true" />
      </div>
      <Slider label={messages.zoom} value={zoom} min={1} max={maxZoom} step={0.01} format={{ style: "percent", maximumFractionDigits: 0 }} onValueChange={(v) => setZoomClamped(v as number)} />
    </div>
  );
}

/** Recorta a imagem na área dada e devolve um Blob (PNG ou JPEG) do tamanho pedido. */
export async function cropImage(src: string, area: CropArea, output: { width: number; height?: number; type?: "image/png" | "image/jpeg" | "image/webp"; quality?: number }): Promise<Blob> {
  const img = new Image();
  img.crossOrigin = "anonymous";
  img.src = src;
  await img.decode();
  const canvas = document.createElement("canvas");
  canvas.width = output.width;
  canvas.height = output.height ?? Math.round((output.width * area.height) / area.width);
  const ctx = canvas.getContext("2d");
  if (!ctx) throw new Error("Canvas indisponível");
  ctx.drawImage(img, area.x, area.y, area.width, area.height, 0, 0, canvas.width, canvas.height);
  return new Promise((resolve, reject) => canvas.toBlob((b) => (b ? resolve(b) : reject(new Error("Falha ao gerar a imagem"))), output.type ?? "image/jpeg", output.quality ?? 0.9));
}
