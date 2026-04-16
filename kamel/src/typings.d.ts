/* Declarations for optional dependencies (install with: npm install) */
declare module 'jspdf' {
  export class jsPDF {
    constructor();
    setFontSize(size: number): this;
    text(text: string, x: number, y: number): this;
    save(name: string): this;
  }
}

declare module 'jspdf-autotable' {
  export default function autoTable(doc: unknown, options: unknown): void;
}

declare module 'qrcode' {
  export function toDataURL(
    text: string,
    options?: { width?: number; margin?: number }
  ): Promise<string>;
}
