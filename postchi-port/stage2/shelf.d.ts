export interface ShelfPort {
 trigger: HTMLButtonElement;
 canBrowse(): boolean;
 subscribe(close:()=>void):()=>void;
 openRoom?:()=>void;
 onCue?:(event:Event,name:'on'|'off'|'tab')=>void;
}
export declare function mountShelf(options:ShelfPort):()=>void;
