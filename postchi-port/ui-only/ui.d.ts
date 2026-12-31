export type Legend = 'SELECT' | 'ENTER' | 'BACK';
export type Glyph = 'mail' | 'book' | 'heart' | 'wallet';
export interface Surface {
  canvas: HTMLCanvasElement;
  logo: HTMLImageElement;
  /** Drop the detail cache and queue a frame. Never draw synchronously here. */
  invalidate(): void;
}
export interface IceView {
  /** False means the host should draw the original surface instead. */
  draw(yawRadians: number, moving: boolean): boolean;
  display(items: readonly Glyph[], selected: Glyph | null): void;
  /** Mirror a host-accepted press, with offsets in cap radii. */
  down(key: Legend, x?: number, y?: number): void;
  up(): void;
  cancel(): void;
  reset(): void;
  destroy(): void;
}
export type Mount = (surface: Surface) => IceView;
export declare function prepareIce(
  image: HTMLImageElement, logoURL: string,
  assets?: {meshURL?: string; rasterURL?: string}
): Promise<Mount>;
/** Exported by the isolated v16 entry point after applying v16-ui.patch. */
export type AttachPostchiUI = (mount: Mount) => {view: IceView; detach(): void};
