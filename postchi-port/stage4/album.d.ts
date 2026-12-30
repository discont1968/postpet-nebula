export type PieceKind = 'photo'|'handwriting'|'illustration'|'miniature';
export interface Piece {
 kind:PieceKind;
 /** Newly authorized, bounded, sanitized, still raster preview. */
 image:Blob;
 alt:string;
 permitted:true;
 /** Required for F only. Use the original time in the host's timezone. */
 time?:string;
}
export interface Work {
 workId:string;
 version:string|number;
 form:'A'|'B'|'C'|'D'|'E'|'F'|'G'|'H'|'I';
 permitted:true;
 pieces:readonly Piece[];
 /** Host's viewer + record + work + version state only. */
 unseen?:boolean;
}
export interface RecordView {
 id:string;
 kind:'letter'|'memory'|'card';
 permitted:true;
 originalDate:string;
 /** Existing original ISO timestamp with an explicit UTC offset. */
 at:string;
 sender:string;
 body:string;
 bodyRead?:boolean;
 replies?:number;
 likes?:number;
 liked?:boolean;
 work?:Work;
}
export type Year = 2026|2027;
/** Opaque non-secret snapshot revision, never a credential. */
export interface Grant { revision:string; expiresAt:number }
export interface AlbumPort {
 current():Grant|null;
 subscribe(invalidate:()=>void):()=>void;
 readYear(year:Year,signal:AbortSignal):Promise<{
  revision:string;year:Year;today?:string;records:readonly RecordView[]
 }>;
}
export declare function createAlbum(port:AlbumPort):{
 open(year:Year):boolean;close():void;destroy():void
};

