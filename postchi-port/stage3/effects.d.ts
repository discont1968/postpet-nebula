export interface EffectPreferences {
 enabled:boolean;
 muted:boolean;
 volume:number;
}
export interface EffectPort {
 read():Readonly<EffectPreferences>|null|undefined;
 subscribe(refresh:()=>void):()=>void;
}
export type Cue = 'tab'|'menu'|'on'|'off'|'paper'|'voice'|'boot';
export interface Effects {
 cue(event:Event,name:Cue):void;
 down(event:Event,index:0|1|2,x?:number,y?:number):void;
 up(event:Event,index:0|1|2):void;
 cancel():void;
 destroy():void;
}
export declare function connectEffects(options:EffectPort):Effects;
