export type Dispose = () => void;
export type MenuKey = 'mail' | 'book' | 'heart' | 'wallet';
export type MemberRow = Readonly<{id:string; label:string}>;
export interface ReadOnlyMembers {
  /** Return only server-authorized rows for the current viewer. */
  list(signal:AbortSignal):Promise<readonly MemberRow[]>;
  canView(id:string,signal:AbortSignal):Promise<boolean>;
  /** Mount an authorized read-only view, synchronously return teardown. */
  openReadOnly(id:string,signal:AbortSignal,onClose:Dispose):Dispose;
  /** Synchronously invalidate on viewer, space, membership or ACL change. */
  subscribe(invalidate:Dispose):Dispose;
}
export interface Ports {
  ownsDevice():boolean;
  actions?:Partial<Record<MenuKey,()=>void>>;
  members?:ReadOnlyMembers;
}
export type AttachPostchi = (ports:Ports)=>Dispose;
export type Press = [number,number,number,number,boolean] | null;
export declare function connect(opts:Ports & {
  dialog:HTMLDialogElement; logo:HTMLImageElement; logoURL:string; invalidate:Dispose;
}): {sample(radians:number,available?:boolean):Press; reset:Dispose; destroy:Dispose};
export declare function live(img:HTMLImageElement,opts?:{meshURL?:string;rasterURL?:string}):
  Promise<(dest:HTMLCanvasElement,radians:number,moving:boolean,key?:Press)=>void>;
