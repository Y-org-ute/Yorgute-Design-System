import { useRef, useState, type DragEvent, type InputHTMLAttributes, type ReactNode } from "react";
import { useYds } from "../../provider/YdsProvider.js";
import { useFieldControlProps } from "../Field/Field.js";
import { UploadIcon, XIcon } from "../../icons/internal.js";

export type FileUploadProps = Omit<InputHTMLAttributes<HTMLInputElement>, "type" | "value" | "defaultValue" | "onChange" | "size"> & {
  /** Arquivos escolhidos (controlado). */
  files?: File[];
  onFilesChange?: (files: File[]) => void;
  /** Tamanho máximo por arquivo, em bytes. Arquivo maior é recusado com aviso. */
  maxSize?: number;
  /** Texto de apoio dentro da área (ex.: "JPG ou PNG, até 5 MB"). */
  hint?: ReactNode;
  /** Recebe os erros de validação (ex.: arquivo grande demais). */
  onReject?: (messages: string[]) => void;
};

const formatSize = (bytes: number, locale: string) => {
  const units = ["B", "KB", "MB", "GB"];
  let n = bytes;
  let u = 0;
  while (n >= 1024 && u < units.length - 1) { n /= 1024; u++; }
  return `${new Intl.NumberFormat(locale, { maximumFractionDigits: u === 0 ? 0 : 1 }).format(n)} ${units[u]}`;
};

/**
 * Envio de arquivo: input nativo (teclado e leitor de tela funcionam) com área de arrastar
 * e lista dos escolhidos. O envio pro servidor fica com você, aqui é só a escolha.
 */
export function FileUpload({ files: controlled, onFilesChange, maxSize, hint, onReject, multiple, accept, className, ...props }: FileUploadProps) {
  const { messages, locale } = useYds();
  const control = useFieldControlProps(props);
  const input = useRef<HTMLInputElement>(null);
  const [own, setOwn] = useState<File[]>([]);
  const [dragging, setDragging] = useState(false);
  const files = controlled ?? own;

  const commit = (next: File[]) => {
    if (controlled === undefined) setOwn(next);
    onFilesChange?.(next);
  };
  const add = (list: FileList | null) => {
    if (!list) return;
    const picked = Array.from(list);
    const rejected: string[] = [];
    const ok = picked.filter((f) => {
      if (maxSize && f.size > maxSize) { rejected.push(messages.fileTooBig(f.name, formatSize(maxSize, locale))); return false; }
      return true;
    });
    if (rejected.length) onReject?.(rejected);
    commit(multiple ? [...files, ...ok] : ok.slice(0, 1));
    if (input.current) input.current.value = "";
  };
  const remove = (i: number) => {
    commit(files.filter((_, j) => j !== i));
    input.current?.focus();
  };
  const onDrop = (e: DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setDragging(false);
    if (!control.disabled) add(e.dataTransfer.files);
  };

  return (
    <div className={["yds-upload", className].filter(Boolean).join(" ")}>
      <div
        className={["yds-upload__zone", dragging && "yds-upload__zone--over", control["aria-invalid"] && "yds-upload__zone--invalid", control.disabled && "yds-upload__zone--disabled"].filter(Boolean).join(" ")}
        onDragOver={(e) => { e.preventDefault(); if (!control.disabled) setDragging(true); }}
        onDragLeave={() => setDragging(false)}
        onDrop={onDrop}
      >
        <span className="yds-upload__icon" aria-hidden="true"><UploadIcon /></span>
        <span className="yds-upload__line">
          <label className="yds-upload__pick">
            {messages.chooseFile}
            <input {...control} ref={input} type="file" multiple={multiple} accept={accept} className="yds-visually-hidden" onChange={(e) => add(e.target.files)} />
          </label>{" "}
          <span className="yds-upload__or">{messages.orDropHere}</span>
        </span>
        {hint ? <span className="yds-upload__hint">{hint}</span> : null}
      </div>
      {files.length ? (
        <ul className="yds-upload__list">
          {files.map((f, i) => (
            <li key={`${f.name}-${i}`} className="yds-upload__file">
              <span className="yds-upload__name">{f.name}</span>
              <span className="yds-upload__size">{formatSize(f.size, locale)}</span>
              <button type="button" className="yds-upload__remove" aria-label={messages.removeFile(f.name)} onClick={() => remove(i)} disabled={control.disabled}>
                <XIcon />
              </button>
            </li>
          ))}
        </ul>
      ) : null}
    </div>
  );
}
