var HRoom=(()=>{var Ya=Object.defineProperty;var Wu=Object.getOwnPropertyDescriptor;var Xu=Object.getOwnPropertyNames;var qu=Object.prototype.hasOwnProperty;var Yu=(i,e)=>{for(var t in e)Ya(i,t,{get:e[t],enumerable:!0})},Zu=(i,e,t,n)=>{if(e&&typeof e=="object"||typeof e=="function")for(let s of Xu(e))!qu.call(i,s)&&s!==t&&Ya(i,s,{get:()=>e[s],enumerable:!(n=Wu(e,s))||n.enumerable});return i};var Ju=i=>Zu(Ya({},"__esModule",{value:!0}),i);var Tl=(()=>{for(var i=new Uint8Array(128),e=0;e<64;e++)i[e<26?e+65:e<52?e+71:e<62?e-4:e*4-205]=e;return t=>{for(var n=t.length,s=new Uint8Array((n-(t[n-1]=="=")-(t[n-2]=="="))*3/4|0),r=0,o=0;r<n;){var a=i[t.charCodeAt(r++)],l=i[t.charCodeAt(r++)],c=i[t.charCodeAt(r++)],h=i[t.charCodeAt(r++)];s[o++]=a<<2|l>>4,s[o++]=l<<4|c>>2,s[o++]=c<<6|h}return s}})();var Jg={};Yu(Jg,{mountRoom:()=>Zg});var El=Tl("AGFzbQEAAAABGQRgAABgAAF/YAR/f31/AGAHf39/f399fwADCwoAAQEBAQEBAgADBQQBAIAFBkcKfwFB8LTIEAt/AEGACAt/AEHwtMQQC38AQfC0xBALfwBB8LTIEAt/AEGACAt/AEHwtMgQC38AQYCAgBQLfwBBAAt/AEEBCwfuARQGbWVtb3J5AgARX193YXNtX2NhbGxfY3RvcnMAAAdjb250YWN0AAEFaW1hZ2UAAgVzdGFycwADBHRyaXMABAhnZW9tZXRyeQAFBm1hdHJpeAAGBWJlZ2luAAcEc2F2ZQAIBm9iamVjdAAJDF9fZHNvX2hhbmRsZQMBCl9fZGF0YV9lbmQDAgtfX3N0YWNrX2xvdwMDDF9fc3RhY2tfaGlnaAMEDV9fZ2xvYmFsX2Jhc2UDBQtfX2hlYXBfYmFzZQMGCl9faGVhcF9lbmQDBw1fX21lbW9yeV9iYXNlAwgMX190YWJsZV9iYXNlAwkK9CUKAgALCABBgIiAgAALCABBgNS6gAALCABBwNjYggALCABBwNiYgwALCABBwJarhAALCABBwN6KhwALkQQBAX9BACABNgKo34qHAEEAIAA2AqTfiocAQQAgALIgApU4AqzfiocAIAEgAGwhAAJAAkAgA0UNACAAQQFIDQEgAEEBcSEEQQAhAQJAIABBAUYNACAAQf7///8HcSEDQQAhAEEAIQEDQCAAQYDUuoAAaiAAQbDfiocAaigCADYCACAAQbDoxosAaiAAQfDjqIkAaioCADgCACAAQYTUuoAAaiAAQbTfiocAaigCADYCACAAQbToxosAaiAAQfTjqIkAaioCADgCACAAQQhqIQAgAyABQQJqIgFHDQALCyAERQ0BIAFBAnQiAEGA1LqAAGogAEGw34qHAGooAgA2AgAgAEGw6MaLAGogAEHw46iJAGoqAgA4AgAPCyAAQQFIDQAgAEEDcSEBQQAhAwJAIABBBEkNACAAQfz///8HcSEEQQAhAEEAIQMDQCAAQbDoxosAakGAgKCWfDYCACAAQYDUuoAAakJ/NwMAIABBtOjGiwBqQYCAoJZ8NgIAIABBiNS6gABqQX82AgAgAEG46MaLAGpBgICglnw2AgAgAEGM1LqAAGpBfzYCACAAQbzoxosAakGAgKCWfDYCACAAQRBqIQAgBCADQQRqIgNHDQALCyABRQ0AIANBAnQhAANAIABBsOjGiwBqQYCAoJZ8NgIAIABBgNS6gABqQX82AgAgAEEEaiEAIAFBf2oiAQ0ACwsL+QEBBH9BACEAAkBBACgCqN+KhwBBACgCpN+KhwBsIgFBAUgNACABQQFxIQICQCABQQFGDQAgAUH+////B3EhA0EAIQFBACEAA0AgAUGw34qHAGogAUGA1LqAAGooAgA2AgAgAUHw46iJAGogAUGw6MaLAGoqAgA4AgAgAUG034qHAGogAUGE1LqAAGooAgA2AgAgAUH046iJAGogAUG06MaLAGoqAgA4AgAgAUEIaiEBIAMgAEECaiIARw0ACwsgAkUNACAAQQJ0IgFBsN+KhwBqIAFBgNS6gABqKAIANgIAIAFB8OOoiQBqIAFBsOjGiwBqKgIAOAIACwuqHwoEfQF/D30Cfw99AX8FfQJ/CX0HfyAEQf8BcbNDgYCAO5QhByAEQRB2syIIQ4GAgDuUIQkgBEEIdkH/AXGzQ4GAgDuUIQoCQCABQQFIDQAgASAAaiELQQAhAUEAKAKo34qHALJDAAAAP5QhDEEAKAKk34qHALJDAAAAP5QhDUEAKgKs34qHACEOQQAqAvjeiocAIQ9BACoC6N6KhwAhEEEAKgLY3oqHACERQQAqAsjeiocAIRJBACoC9N6KhwAhE0EAKgLk3oqHACEUQQAqAtTeiocAIRVBACoCxN6KhwAhFkEAKgLw3oqHACEXQQAqAuDeiocAIRhBACoC0N6KhwAhGUEAKgLA3oqHACEaAkAgBkF+cUECRw0AIABBGGwhGyAAIRwDQCAbIAFqIgRBhO3kjQBqIARByJarhABqKgIAIgg4AgAgBEGA7eSNAGogBEHElquEAGoqAgAiHTgCACAEQfzs5I0AaiAEQcCWq4QAaioCACIeOAIAIARB+OzkjQBqIBEgHZQgEiAelJIgECAIlJIgD5I4AgAgBEH07OSNAGogDCAOIBUgHZQgFiAelJIgFCAIlJIgE5KUk0MAAAC/kjgCACAEQfDs5I0AaiAOIBkgHZQgGiAelJIgGCAIlJIgF5KUQwAAAL+SIA2SOAIAIAFBGGohASAcQQFqIhwgC0gNAAwCCwsCQCAGQQFHDQAgAEEYbCEbQQAhASAAIRwDQCAbIAFqIgRBhO3kjQBqIAc4AgAgBEGA7eSNAGogCjgCACAEQfzs5I0AaiAJOAIAIARB+OzkjQBqIBEgBEHElquEAGoqAgAiCJQgEiAEQcCWq4QAaioCACIdlJIgECAEQciWq4QAaioCACIelJIgD5I4AgAgBEH07OSNAGogDCAOIBUgCJQgFiAdlJIgFCAelJIgE5KUk0MAAAC/kjgCACAEQfDs5I0AaiAOIBkgCJQgGiAdlJIgGCAelJIgF5KUQwAAAL+SIA2SOAIAIAFBGGohASAcQQFqIhwgC0gNAAwCCwsgBUP0/dQ9lCEfIAVDj8L1PZQhICAFQ/T9VD2UISEgCEMg4lc7lCEiQQAqAqDfiocAISNBACoClN+KhwAhJEEAKgKI34qHACElQQAqApzfiocAISZBACoCkN+KhwAhJ0EAKgKE34qHACEoQQAqApjfiocAISlBACoCjN+KhwAhKkEAKgKA34qHACErIABBGGwhLCAFQ4/C9T6UIS0gBUOPwnU+lCEuIAVDZmYmP5QhLyAFQ/YoXD6UITAgBUPsUTg+lCExIABBAnRBgIiAgABqIRxBACEBIAZBBEghMiAGQQVHITMgACEbA0BDAACAv0MAAIA/ICQgLCABaiIEQdCWq4QAaioCACIdlCAlIARBzJarhABqKgIAIh6UkiAjIARB1JarhABqKgIAIjSUkiIIQwAAAABdGyAqIB2UICsgHpSSICkgNJSSIjUgNZRDlb/WM5IgJyAdlCAoIB6UkiAmIDSUkiIeIB6UkiAIIAiUkpGVIjQgCJQhHSA0IB6UIQggNCA1lCEeIBEgBEHElquEAGoqAgAiNJQgEiAEQcCWq4QAaioCACI1lJIgECAEQciWq4QAaioCACI2lJIgD5IhNyAMIA4gFSA0lCAWIDWUkiAUIDaUkiATkpSTQwAAAL+SITggDiAZIDSUIBogNZSSIBggNpSSIBeSlEMAAAC/kiANkiE1AkACQAJAAkAgMg0AIAhDMzMzP5QgHkOPwvW+lJIgHUMUrgc/lJIhOSAeQ7geBb+UIAhDCtcjP5SSIB1D16MQP5SSQwAAAACXQwAAgD+WIjQgNJQhNiAeQz0K176UIAhDAAAAP5SSIB1DwcpBP5SSQwAAAACXQwAAgD+WIjQgNJQiNCA0lCI0IDSUIjQgNJQhOiAIjEMAAAAAl0MAAIA/liE7QwAAgD8gHZMiNCA0lCE0IDMNASA5Q1yPQj6UQ+F6VD+SIAeUIDRDUI2XPZSSIDZDCtejPZSSIDogMJQgHkP2KFw/lCAIQylcjz6UkiAdQ/Yo3D6UkkMAAAAAl0MAAIA/liIIIAiUIgggCJQiCCAIlCAxlJIiHpIhHSA5Qx+Faz6UQylcTz+SIAqUIDRDGy9dPZSSIDZDlkOLPJSSIB5DUrheP5SSIQggNEPsUbg9lCAikiA7QwrXIz2UkiA2Q7bzfT2UkiAeQ6RwPT+UkiE0DAILQwAAgD8gHZMiNCA0lCI0Q83MTD6UQ6abRD2SIAiMQwAAAACXQwAAgD+WIjZDQmDlPZSSIB5DAAAAAJdDAACAP5ZDCtejPZSSIAhDFK5HP5QgHkNI4fq+lJIgHUMUrsc+lJIiOUOYbhI+lEOuR2E/kiAHlJIgHkOuR2E/lCAIQxSuxz6UkiAdQ7gehT6UkkMAAAAAl0MAAIA/liI7IDuUIjsgO5QgLZQgNCAulJIgHkOamZm+lCAIQx+F6z6UkiAdQ4/CVT+UkkMAAAAAl0MAAIA/liIdIB2UIh0gHZQiHSAdlCIdIB2UIh0gHZQgL5SSIh6SIR0gNEOuR+E9lEP0/VQ8kiA2Q+OlmzyUkiAIQ6abRD2UQ0a2Uz+SIDlD9ihcPpSSIjkgCpSSIB6SIQggNEM9Ctc9lEMbL908kiA2QzEIrD2UkiA5IAmUkiAekiEeDAILIB5DAAAAAJdDAACAP5YiPEMpXI89lCA0Q3sUrj2UkiA7Q83MzDyUkiAIQ57vJz2UQ83MbD+SIDlD1XhpPZSSIAeUkiA2IB+UIDQgIJSSIDogIZSSIh6SIR0gO0MSg0C9lCAIQ3e+nz2UkiA5Q4cW2T2UQ3sUbj+SIDZDKVwPPZSSIjaSIAqUIDRDrkdhPZSSIB6SIQggO0NYOTQ9lCA0Q28Sgz2UkiA2IDxD9P3UvJSSIAmUkiAekiE0CyAdIBwqAgAiHkMUrge/lEMAAIA/kpQhHSAIIB5DmpkZv5RDAACAP5KUIQggNCAeQ8P1qL6UQwAAgD+SlCEeCyAEQYTt5I0AaiAdOAIAIARBgO3kjQBqIAg4AgAgBEH87OSNAGogHjgCACAEQfjs5I0AaiA3OAIAIARB9OzkjQBqIDg4AgAgBEHw7OSNAGogNTgCACAcQQRqIRwgAUEYaiEBIBtBAWoiGyALSA0ACwsCQCADQQFIDQAgAyACaiE9QQAoAqTfiocAIj5BAnQhP0EAKAKo34qHACJAQX9qsiElID5Bf2qyISYgBkF+aiEbA0ACQCACQQJ0IgtByNiYgwBqKAIAIABqQRhsIgRB9OzkjQBqKgIAIg4gC0HA2JiDAGooAgAgAGpBGGwiAUH07OSNAGoqAgAiO5MiECALQcTYmIMAaigCACAAakEYbCILQfDs5I0AaioCACIIIAFB8OzkjQBqKgIAIg+TIiOUIARB8OzkjQBqKgIAIh0gD5MiJCALQfTs5I0AaioCACIeIDuTIhGUkyIMi0OsxSc3XQ0AIARBhO3kjQBqKgIAIRggBEGA7eSNAGoqAgAhGSAEQfzs5I0AaioCACEaIARB+OzkjQBqKgIAIRMgC0GE7eSNAGoqAgAhNCALQYDt5I0AaioCACE1IAtB/OzkjQBqKgIAITYgC0H47OSNAGoqAgAhFCABQYTt5I0AaioCACE3IAFBgO3kjQBqKgIAITggAUH87OSNAGoqAgAhOSABQfjs5I0AaioCACEVAkACQCAmIA8gCCAdl5eWIg2LQwAAAE9dRQ0AIA2oIQQMAQtBgICAgHghBAsCQAJAIA8gCCAdlpZDAAAAAJeNIgiLQwAAAE9dRQ0AIAioIUEMAQtBgICAgHghQQsCQAJAICUgOyAeIA6Xl5YiCItDAAAAT11FDQAgCKghQgwBC0GAgICAeCFCCyBBIARKIQECQAJAIDsgHiAOlpZDAAAAAJeNIg6LQwAAAE9dRQ0AIA6oIQYMAQtBgICAgHghBgsgAQ0AIAYgQXJBAEgNACAGIEJKDQAgPiAETA0AIEAgQkwNACAEQQFqIQtDAACAPyAMlSEeIEEgPiAGbGpBAnQhMwNAIAazIDuTIg4gI5QhDCAOICSUIQ0gMyEBIEEhBANAAkBDAACAPyAMIASzIA+TIg4gEZSTIB6UIgggDiAQlCANkyAelCIOkpMiHUOsxae3XQ0AIA5DrMWnt10NACAIQ6zFp7ddDQAgAUGw6MaLAGoiHCoCACAIIBOUIA4gFJSSIB0gFZSSIhJgDQAgCCAYlCAOIDSUkiAdIDeUkiEWIAggGZQgDiA1lJIgHSA4lJIhFyAIIBqUIA4gNpSSIB0gOZSSIQ4CQAJAAkACQCAbDgIBAAILQwAAgD8gDiAOlCAWIBaUkpNDAAAAAJdDAACAP5YiDiAOlCAFlCIOQ28SgzpdDQMCQAJAQ4GAgDsgDkOBgIA7lJMiCCABQYDUuoAAaiIyKAIAIixBCHZB/wFxs5QgDiAKlJJDAAAAAJdDAACAP5ZDAAB/Q5QiHUMAAIBPXSAdQwAAAABgcUUNACAdqSEDDAELQQAhAwsgA0EIdCEDAkACQCAIICxB/wFxs5QgDiAJlJJDAAAAAJdDAACAP5ZDAAB/Q5QiHUMAAIBPXSAdQwAAAABgcUUNACAdqSFDDAELQQAhQwsgQyADaiEDAkACQCAIICxBEHZB/wFxs5QgDiAHlJJDAAAAAJdDAACAP5ZDAAB/Q5QiDkMAAIBPXSAOQwAAAABgcUUNACAOqSEsDAELQQAhLAsgMiADICxBEHRqQYCAgHhqNgIADAILAkACQEMAAAA/IBeTQwAAAACXQwAAgD+WQwCA/0OUIgiLQwAAAE9dRQ0AIAioISwMAQtBgICAgHghLAsgLEEJdCEsAkACQCAOQwAAAD+SQwAAAACXQwAAgD+WQwCA/0OUIg6LQwAAAE9dRQ0AIA6oITIMAQtBgICAgHghMgsgAUGA1LqAAGogLCAyakECdEHA2NiCAGooAgA2AgAMAQsCQAJAIBdDAAAAAJdDAACAP5ZDAAB/Q5QiCEMAAIBPXSAIQwAAAABgcUUNACAIqSEsDAELQQAhLAsgLEEIdCEsAkACQCAOQwAAAACXQwAAgD+WQwAAf0OUIg5DAACAT10gDkMAAAAAYHFFDQAgDqkhMgwBC0EAITILIDIgLGohLAJAAkAgFkMAAAAAl0MAAIA/lkMAAH9DlCIOQwAAgE9dIA5DAAAAAGBxRQ0AIA6pITIMAQtBACEyCyABQYDUuoAAaiAsIDJBEHRqQYCAgHhqNgIACyAcIBI4AgALIAFBBGohASALIARBAWoiBEcNAAsgMyA/aiEzIAYgQkYhBCAGQQFqIQYgBEUNAAsLIAJBA2oiAiA9SA0ACwsLAH8EbmFtZQAKCXJvb20ud2FzbQFYCgARX193YXNtX2NhbGxfY3RvcnMBB2NvbnRhY3QCBWltYWdlAwVzdGFycwQEdHJpcwUIZ2VvbWV0cnkGBm1hdHJpeAcFYmVnaW4IBHNhdmUJBm9iamVjdAcSAQAPX19zdGFja19wb2ludGVyADQJcHJvZHVjZXJzAQxwcm9jZXNzZWQtYnkBDERlYmlhbiBjbGFuZw0xOS4xLjcgKDMrYjEpAEkPdGFyZ2V0X2ZlYXR1cmVzBCsKbXVsdGl2YWx1ZSsPbXV0YWJsZS1nbG9iYWxzKw9yZWZlcmVuY2UtdHlwZXMrCHNpZ24tZXh0");var $l=0,Lc=1,Kl=2;var Dc=1,Bo=2,zn=3,$n=0,$t=1,bn=2,ti=0,Bi=1,Uc=2,Nc=3,Fc=4,Ql=5,gi=100,eh=101,th=102,nh=103,ih=104,sh=200,rh=201,oh=202,ah=203,co=204,lo=205,ch=206,lh=207,hh=208,uh=209,fh=210,dh=211,ph=212,mh=213,gh=214,zo=0,ko=1,Vo=2,zi=3,Ho=4,Go=5,Wo=6,Xo=7,Oc=0,_h=1,xh=2,ni=0,vh=1,yh=2,Mh=3,bh=4,Sh=5,wh=6,Ah=7;var Bc=300,Xi=301,qi=302,qo=303,Yo=304,Ar=306,ho=1e3,mi=1001,uo=1002,yn=1003,Th=1004;var Tr=1005;var Ln=1006,Zo=1007;var Ei=1008;var Nn=1009,zc=1010,kc=1011,As=1012,Jo=1013,Ci=1014,kn=1015,Ts=1016,jo=1017,$o=1018,Es=1020,Vc=35902,Hc=35899,Gc=1021,Wc=1022,Sn=1023,gs=1026,Cs=1027,Xc=1028,Ko=1029,qc=1030,Qo=1031;var ea=1033,Er=33776,Cr=33777,Rr=33778,Ir=33779,ta=35840,na=35841,ia=35842,sa=35843,ra=36196,oa=37492,aa=37496,ca=37808,la=37809,ha=37810,ua=37811,fa=37812,da=37813,pa=37814,ma=37815,ga=37816,_a=37817,xa=37818,va=37819,ya=37820,Ma=37821,ba=36492,Sa=36494,wa=36495,Aa=36283,Ta=36284,Ea=36285,Ca=36286;var Zs=2300,fo=2301,ao=2302,Mc=2400,bc=2401,Sc=2402;var Eh=3200,Ch=3201;var Yc=0,Rh=1,ii="",hn="srgb",ki="srgb-linear",Js="linear",_t="srgb";var Oi=7680;var wc=519,Ih=512,Ph=513,Lh=514,Zc=515,Dh=516,Uh=517,Nh=518,Fh=519,Ac=35044;var Jc="300 es",Pn=2e3,js=2001;var Kn=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}},qt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Za=Math.PI/180,po=180/Math.PI;function Rs(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(qt[i&255]+qt[i>>8&255]+qt[i>>16&255]+qt[i>>24&255]+"-"+qt[e&255]+qt[e>>8&255]+"-"+qt[e>>16&15|64]+qt[e>>24&255]+"-"+qt[t&63|128]+qt[t>>8&255]+"-"+qt[t>>16&255]+qt[t>>24&255]+qt[n&255]+qt[n>>8&255]+qt[n>>16&255]+qt[n>>24&255]).toLowerCase()}function it(i,e,t){return Math.max(e,Math.min(t,i))}function $u(i,e){return(i%e+e)%e}function Ja(i,e,t){return(1-t)*i+t*e}function ks(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function tn(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var Pe=class i{constructor(e=0,t=0){i.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=it(this.x,e.x,t.x),this.y=it(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=it(this.x,e,t),this.y=it(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(it(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(it(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*s+e.x,this.y=r*s+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Qn=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,o,a){let l=n[s+0],c=n[s+1],h=n[s+2],f=n[s+3],d=r[o+0],p=r[o+1],g=r[o+2],y=r[o+3];if(a===0){e[t+0]=l,e[t+1]=c,e[t+2]=h,e[t+3]=f;return}if(a===1){e[t+0]=d,e[t+1]=p,e[t+2]=g,e[t+3]=y;return}if(f!==y||l!==d||c!==p||h!==g){let m=1-a,u=l*d+c*p+h*g+f*y,M=u>=0?1:-1,_=1-u*u;if(_>Number.EPSILON){let A=Math.sqrt(_),E=Math.atan2(A,u*M);m=Math.sin(m*E)/A,a=Math.sin(a*E)/A}let x=a*M;if(l=l*m+d*x,c=c*m+p*x,h=h*m+g*x,f=f*m+y*x,m===1-a){let A=1/Math.sqrt(l*l+c*c+h*h+f*f);l*=A,c*=A,h*=A,f*=A}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=f}static multiplyQuaternionsFlat(e,t,n,s,r,o){let a=n[s],l=n[s+1],c=n[s+2],h=n[s+3],f=r[o],d=r[o+1],p=r[o+2],g=r[o+3];return e[t]=a*g+h*f+l*p-c*d,e[t+1]=l*g+h*d+c*f-a*p,e[t+2]=c*g+h*p+a*d-l*f,e[t+3]=h*g-a*f-l*d-c*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(n/2),h=a(s/2),f=a(r/2),d=l(n/2),p=l(s/2),g=l(r/2);switch(o){case"XYZ":this._x=d*h*f+c*p*g,this._y=c*p*f-d*h*g,this._z=c*h*g+d*p*f,this._w=c*h*f-d*p*g;break;case"YXZ":this._x=d*h*f+c*p*g,this._y=c*p*f-d*h*g,this._z=c*h*g-d*p*f,this._w=c*h*f+d*p*g;break;case"ZXY":this._x=d*h*f-c*p*g,this._y=c*p*f+d*h*g,this._z=c*h*g+d*p*f,this._w=c*h*f-d*p*g;break;case"ZYX":this._x=d*h*f-c*p*g,this._y=c*p*f+d*h*g,this._z=c*h*g-d*p*f,this._w=c*h*f+d*p*g;break;case"YZX":this._x=d*h*f+c*p*g,this._y=c*p*f+d*h*g,this._z=c*h*g-d*p*f,this._w=c*h*f-d*p*g;break;case"XZY":this._x=d*h*f-c*p*g,this._y=c*p*f-d*h*g,this._z=c*h*g+d*p*f,this._w=c*h*f+d*p*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],o=t[1],a=t[5],l=t[9],c=t[2],h=t[6],f=t[10],d=n+a+f;if(d>0){let p=.5/Math.sqrt(d+1);this._w=.25/p,this._x=(h-l)*p,this._y=(r-c)*p,this._z=(o-s)*p}else if(n>a&&n>f){let p=2*Math.sqrt(1+n-a-f);this._w=(h-l)/p,this._x=.25*p,this._y=(s+o)/p,this._z=(r+c)/p}else if(a>f){let p=2*Math.sqrt(1+a-n-f);this._w=(r-c)/p,this._x=(s+o)/p,this._y=.25*p,this._z=(l+h)/p}else{let p=2*Math.sqrt(1+f-n-a);this._w=(o-s)/p,this._x=(r+c)/p,this._y=(l+h)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(it(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,o=e._w,a=t._x,l=t._y,c=t._z,h=t._w;return this._x=n*h+o*a+s*c-r*l,this._y=s*h+o*l+r*a-n*c,this._z=r*h+o*c+n*l-s*a,this._w=o*h-n*a-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,s=this._y,r=this._z,o=this._w,a=o*e._w+n*e._x+s*e._y+r*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=n,this._y=s,this._z=r,this;let l=1-a*a;if(l<=Number.EPSILON){let p=1-t;return this._w=p*o+t*this._w,this._x=p*n+t*this._x,this._y=p*s+t*this._y,this._z=p*r+t*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,a),f=Math.sin((1-t)*h)/c,d=Math.sin(t*h)/c;return this._w=o*f+this._w*d,this._x=n*f+this._x*d,this._y=s*f+this._y*d,this._z=r*f+this._z*d,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},k=class i{constructor(e=0,t=0,n=0){i.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Cl.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Cl.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*s-a*n),h=2*(a*t-r*s),f=2*(r*n-o*t);return this.x=t+l*c+o*f-a*h,this.y=n+l*h+a*c-r*f,this.z=s+l*f+r*h-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=it(this.x,e.x,t.x),this.y=it(this.y,e.y,t.y),this.z=it(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=it(this.x,e,t),this.y=it(this.y,e,t),this.z=it(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(it(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,o=t.x,a=t.y,l=t.z;return this.x=s*l-r*a,this.y=r*o-n*l,this.z=n*a-s*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return ja.copy(this).projectOnVector(e),this.sub(ja)}reflect(e){return this.sub(ja.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(it(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},ja=new k,Cl=new Qn,Ke=class i{constructor(e,t,n,s,r,o,a,l,c){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,l,c)}set(e,t,n,s,r,o,a,l,c){let h=this.elements;return h[0]=e,h[1]=s,h[2]=a,h[3]=t,h[4]=r,h[5]=l,h[6]=n,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],h=n[4],f=n[7],d=n[2],p=n[5],g=n[8],y=s[0],m=s[3],u=s[6],M=s[1],_=s[4],x=s[7],A=s[2],E=s[5],R=s[8];return r[0]=o*y+a*M+l*A,r[3]=o*m+a*_+l*E,r[6]=o*u+a*x+l*R,r[1]=c*y+h*M+f*A,r[4]=c*m+h*_+f*E,r[7]=c*u+h*x+f*R,r[2]=d*y+p*M+g*A,r[5]=d*m+p*_+g*E,r[8]=d*u+p*x+g*R,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8];return t*o*h-t*a*c-n*r*h+n*a*l+s*r*c-s*o*l}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],f=h*o-a*c,d=a*l-h*r,p=c*r-o*l,g=t*f+n*d+s*p;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let y=1/g;return e[0]=f*y,e[1]=(s*c-h*n)*y,e[2]=(a*n-s*o)*y,e[3]=d*y,e[4]=(h*t-s*l)*y,e[5]=(s*r-a*t)*y,e[6]=p*y,e[7]=(n*l-c*t)*y,e[8]=(o*t-n*r)*y,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+e,-s*c,s*l,-s*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply($a.makeScale(e,t)),this}rotate(e){return this.premultiply($a.makeRotation(-e)),this}translate(e,t){return this.premultiply($a.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},$a=new Ke;function jc(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function $s(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Oh(){let i=$s("canvas");return i.style.display="block",i}var Rl={};function _s(i){i in Rl||(Rl[i]=!0,console.warn(i))}function Bh(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var Il=new Ke().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Pl=new Ke().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Ku(){let i={enabled:!0,workingColorSpace:ki,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===_t&&(s.r=jn(s.r),s.g=jn(s.g),s.b=jn(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===_t&&(s.r=ms(s.r),s.g=ms(s.g),s.b=ms(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===ii?Js:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return _s("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return _s("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(s,r)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[ki]:{primaries:e,whitePoint:n,transfer:Js,toXYZ:Il,fromXYZ:Pl,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:hn},outputColorSpaceConfig:{drawingBufferColorSpace:hn}},[hn]:{primaries:e,whitePoint:n,transfer:_t,toXYZ:Il,fromXYZ:Pl,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:hn}}}),i}var ct=Ku();function jn(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function ms(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var is,mo=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{is===void 0&&(is=$s("canvas")),is.width=e.width,is.height=e.height;let s=is.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=is}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=$s("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=jn(r[o]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(jn(t[n]/255)*255):t[n]=jn(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Qu=0,xs=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Qu++}),this.uuid=Rs(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Ka(s[o].image)):r.push(Ka(s[o]))}else r=Ka(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function Ka(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?mo.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var ef=0,Qa=new k,sn=class i extends Kn{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=mi,s=mi,r=Ln,o=Ei,a=Sn,l=Nn,c=i.DEFAULT_ANISOTROPY,h=ii){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:ef++}),this.uuid=Rs(),this.name="",this.source=new xs(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new Pe(0,0),this.repeat=new Pe(1,1),this.center=new Pe(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ke,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Qa).x}get height(){return this.source.getSize(Qa).y}get depth(){return this.source.getSize(Qa).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Bc)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case ho:e.x=e.x-Math.floor(e.x);break;case mi:e.x=e.x<0?0:1;break;case uo:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case ho:e.y=e.y-Math.floor(e.y);break;case mi:e.y=e.y<0?0:1;break;case uo:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};sn.DEFAULT_IMAGE=null;sn.DEFAULT_MAPPING=Bc;sn.DEFAULT_ANISOTROPY=1;var Et=class i{constructor(e=0,t=0,n=0,s=1){i.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,l=e.elements,c=l[0],h=l[4],f=l[8],d=l[1],p=l[5],g=l[9],y=l[2],m=l[6],u=l[10];if(Math.abs(h-d)<.01&&Math.abs(f-y)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+d)<.1&&Math.abs(f+y)<.1&&Math.abs(g+m)<.1&&Math.abs(c+p+u-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let _=(c+1)/2,x=(p+1)/2,A=(u+1)/2,E=(h+d)/4,R=(f+y)/4,P=(g+m)/4;return _>x&&_>A?_<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(_),s=E/n,r=R/n):x>A?x<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(x),n=E/s,r=P/s):A<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(A),n=R/r,s=P/r),this.set(n,s,r,t),this}let M=Math.sqrt((m-g)*(m-g)+(f-y)*(f-y)+(d-h)*(d-h));return Math.abs(M)<.001&&(M=1),this.x=(m-g)/M,this.y=(f-y)/M,this.z=(d-h)/M,this.w=Math.acos((c+p+u-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=it(this.x,e.x,t.x),this.y=it(this.y,e.y,t.y),this.z=it(this.z,e.z,t.z),this.w=it(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=it(this.x,e,t),this.y=it(this.y,e,t),this.z=it(this.z,e,t),this.w=it(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(it(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},go=class extends Kn{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Ln,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new Et(0,0,e,t),this.scissorTest=!1,this.viewport=new Et(0,0,e,t);let s={width:e,height:t,depth:n.depth},r=new sn(s);this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(e={}){let t={minFilter:Ln,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new xs(s)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Bn=class extends go{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Ks=class extends sn{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=yn,this.minFilter=yn,this.wrapR=mi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var _o=class extends sn{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=yn,this.minFilter=yn,this.wrapR=mi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var _i=class{constructor(e=new k(1/0,1/0,1/0),t=new k(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Cn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Cn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Cn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,Cn):Cn.fromBufferAttribute(r,o),Cn.applyMatrix4(e.matrixWorld),this.expandByPoint(Cn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),kr.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),kr.copy(n.boundingBox)),kr.applyMatrix4(e.matrixWorld),this.union(kr)}let s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Cn),Cn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Vs),Vr.subVectors(this.max,Vs),ss.subVectors(e.a,Vs),rs.subVectors(e.b,Vs),os.subVectors(e.c,Vs),ci.subVectors(rs,ss),li.subVectors(os,rs),Di.subVectors(ss,os);let t=[0,-ci.z,ci.y,0,-li.z,li.y,0,-Di.z,Di.y,ci.z,0,-ci.x,li.z,0,-li.x,Di.z,0,-Di.x,-ci.y,ci.x,0,-li.y,li.x,0,-Di.y,Di.x,0];return!ec(t,ss,rs,os,Vr)||(t=[1,0,0,0,1,0,0,0,1],!ec(t,ss,rs,os,Vr))?!1:(Hr.crossVectors(ci,li),t=[Hr.x,Hr.y,Hr.z],ec(t,ss,rs,os,Vr))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Cn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Cn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Xn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Xn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Xn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Xn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Xn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Xn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Xn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Xn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Xn),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Xn=[new k,new k,new k,new k,new k,new k,new k,new k],Cn=new k,kr=new _i,ss=new k,rs=new k,os=new k,ci=new k,li=new k,Di=new k,Vs=new k,Vr=new k,Hr=new k,Ui=new k;function ec(i,e,t,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){Ui.fromArray(i,r);let a=s.x*Math.abs(Ui.x)+s.y*Math.abs(Ui.y)+s.z*Math.abs(Ui.z),l=e.dot(Ui),c=t.dot(Ui),h=n.dot(Ui);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var tf=new _i,Hs=new k,tc=new k,vs=class{constructor(e=new k,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):tf.setFromPoints(e).getCenter(n);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Hs.subVectors(e,this.center);let t=Hs.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(Hs,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(tc.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Hs.copy(e.center).add(tc)),this.expandByPoint(Hs.copy(e.center).sub(tc))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},qn=new k,nc=new k,Gr=new k,hi=new k,ic=new k,Wr=new k,sc=new k,xo=class{constructor(e=new k,t=new k(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,qn)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=qn.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(qn.copy(this.origin).addScaledVector(this.direction,t),qn.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){nc.copy(e).add(t).multiplyScalar(.5),Gr.copy(t).sub(e).normalize(),hi.copy(this.origin).sub(nc);let r=e.distanceTo(t)*.5,o=-this.direction.dot(Gr),a=hi.dot(this.direction),l=-hi.dot(Gr),c=hi.lengthSq(),h=Math.abs(1-o*o),f,d,p,g;if(h>0)if(f=o*l-a,d=o*a-l,g=r*h,f>=0)if(d>=-g)if(d<=g){let y=1/h;f*=y,d*=y,p=f*(f+o*d+2*a)+d*(o*f+d+2*l)+c}else d=r,f=Math.max(0,-(o*d+a)),p=-f*f+d*(d+2*l)+c;else d=-r,f=Math.max(0,-(o*d+a)),p=-f*f+d*(d+2*l)+c;else d<=-g?(f=Math.max(0,-(-o*r+a)),d=f>0?-r:Math.min(Math.max(-r,-l),r),p=-f*f+d*(d+2*l)+c):d<=g?(f=0,d=Math.min(Math.max(-r,-l),r),p=d*(d+2*l)+c):(f=Math.max(0,-(o*r+a)),d=f>0?r:Math.min(Math.max(-r,-l),r),p=-f*f+d*(d+2*l)+c);else d=o>0?-r:r,f=Math.max(0,-(o*d+a)),p=-f*f+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(nc).addScaledVector(Gr,d),p}intersectSphere(e,t){qn.subVectors(e.center,this.origin);let n=qn.dot(this.direction),s=qn.dot(qn)-n*n,r=e.radius*e.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,f=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,s=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,s=(e.min.x-d.x)*c),h>=0?(r=(e.min.y-d.y)*h,o=(e.max.y-d.y)*h):(r=(e.max.y-d.y)*h,o=(e.min.y-d.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),f>=0?(a=(e.min.z-d.z)*f,l=(e.max.z-d.z)*f):(a=(e.max.z-d.z)*f,l=(e.min.z-d.z)*f),n>l||a>s)||((a>n||n!==n)&&(n=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,qn)!==null}intersectTriangle(e,t,n,s,r){ic.subVectors(t,e),Wr.subVectors(n,e),sc.crossVectors(ic,Wr);let o=this.direction.dot(sc),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;hi.subVectors(this.origin,e);let l=a*this.direction.dot(Wr.crossVectors(hi,Wr));if(l<0)return null;let c=a*this.direction.dot(ic.cross(hi));if(c<0||l+c>o)return null;let h=-a*hi.dot(sc);return h<0?null:this.at(h/o,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},xt=class i{constructor(e,t,n,s,r,o,a,l,c,h,f,d,p,g,y,m){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,l,c,h,f,d,p,g,y,m)}set(e,t,n,s,r,o,a,l,c,h,f,d,p,g,y,m){let u=this.elements;return u[0]=e,u[4]=t,u[8]=n,u[12]=s,u[1]=r,u[5]=o,u[9]=a,u[13]=l,u[2]=c,u[6]=h,u[10]=f,u[14]=d,u[3]=p,u[7]=g,u[11]=y,u[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,s=1/as.setFromMatrixColumn(e,0).length(),r=1/as.setFromMatrixColumn(e,1).length(),o=1/as.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),f=Math.sin(r);if(e.order==="XYZ"){let d=o*h,p=o*f,g=a*h,y=a*f;t[0]=l*h,t[4]=-l*f,t[8]=c,t[1]=p+g*c,t[5]=d-y*c,t[9]=-a*l,t[2]=y-d*c,t[6]=g+p*c,t[10]=o*l}else if(e.order==="YXZ"){let d=l*h,p=l*f,g=c*h,y=c*f;t[0]=d+y*a,t[4]=g*a-p,t[8]=o*c,t[1]=o*f,t[5]=o*h,t[9]=-a,t[2]=p*a-g,t[6]=y+d*a,t[10]=o*l}else if(e.order==="ZXY"){let d=l*h,p=l*f,g=c*h,y=c*f;t[0]=d-y*a,t[4]=-o*f,t[8]=g+p*a,t[1]=p+g*a,t[5]=o*h,t[9]=y-d*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){let d=o*h,p=o*f,g=a*h,y=a*f;t[0]=l*h,t[4]=g*c-p,t[8]=d*c+y,t[1]=l*f,t[5]=y*c+d,t[9]=p*c-g,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){let d=o*l,p=o*c,g=a*l,y=a*c;t[0]=l*h,t[4]=y-d*f,t[8]=g*f+p,t[1]=f,t[5]=o*h,t[9]=-a*h,t[2]=-c*h,t[6]=p*f+g,t[10]=d-y*f}else if(e.order==="XZY"){let d=o*l,p=o*c,g=a*l,y=a*c;t[0]=l*h,t[4]=-f,t[8]=c*h,t[1]=d*f+y,t[5]=o*h,t[9]=p*f-g,t[2]=g*f-p,t[6]=a*h,t[10]=y*f+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(nf,e,sf)}lookAt(e,t,n){let s=this.elements;return cn.subVectors(e,t),cn.lengthSq()===0&&(cn.z=1),cn.normalize(),ui.crossVectors(n,cn),ui.lengthSq()===0&&(Math.abs(n.z)===1?cn.x+=1e-4:cn.z+=1e-4,cn.normalize(),ui.crossVectors(n,cn)),ui.normalize(),Xr.crossVectors(cn,ui),s[0]=ui.x,s[4]=Xr.x,s[8]=cn.x,s[1]=ui.y,s[5]=Xr.y,s[9]=cn.y,s[2]=ui.z,s[6]=Xr.z,s[10]=cn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],h=n[1],f=n[5],d=n[9],p=n[13],g=n[2],y=n[6],m=n[10],u=n[14],M=n[3],_=n[7],x=n[11],A=n[15],E=s[0],R=s[4],P=s[8],w=s[12],b=s[1],I=s[5],U=s[9],z=s[13],G=s[2],j=s[6],V=s[10],ue=s[14],J=s[3],ve=s[7],de=s[11],ye=s[15];return r[0]=o*E+a*b+l*G+c*J,r[4]=o*R+a*I+l*j+c*ve,r[8]=o*P+a*U+l*V+c*de,r[12]=o*w+a*z+l*ue+c*ye,r[1]=h*E+f*b+d*G+p*J,r[5]=h*R+f*I+d*j+p*ve,r[9]=h*P+f*U+d*V+p*de,r[13]=h*w+f*z+d*ue+p*ye,r[2]=g*E+y*b+m*G+u*J,r[6]=g*R+y*I+m*j+u*ve,r[10]=g*P+y*U+m*V+u*de,r[14]=g*w+y*z+m*ue+u*ye,r[3]=M*E+_*b+x*G+A*J,r[7]=M*R+_*I+x*j+A*ve,r[11]=M*P+_*U+x*V+A*de,r[15]=M*w+_*z+x*ue+A*ye,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],o=e[1],a=e[5],l=e[9],c=e[13],h=e[2],f=e[6],d=e[10],p=e[14],g=e[3],y=e[7],m=e[11],u=e[15];return g*(+r*l*f-s*c*f-r*a*d+n*c*d+s*a*p-n*l*p)+y*(+t*l*p-t*c*d+r*o*d-s*o*p+s*c*h-r*l*h)+m*(+t*c*f-t*a*p-r*o*f+n*o*p+r*a*h-n*c*h)+u*(-s*a*h-t*l*f+t*a*d+s*o*f-n*o*d+n*l*h)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],f=e[9],d=e[10],p=e[11],g=e[12],y=e[13],m=e[14],u=e[15],M=f*m*c-y*d*c+y*l*p-a*m*p-f*l*u+a*d*u,_=g*d*c-h*m*c-g*l*p+o*m*p+h*l*u-o*d*u,x=h*y*c-g*f*c+g*a*p-o*y*p-h*a*u+o*f*u,A=g*f*l-h*y*l-g*a*d+o*y*d+h*a*m-o*f*m,E=t*M+n*_+s*x+r*A;if(E===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let R=1/E;return e[0]=M*R,e[1]=(y*d*r-f*m*r-y*s*p+n*m*p+f*s*u-n*d*u)*R,e[2]=(a*m*r-y*l*r+y*s*c-n*m*c-a*s*u+n*l*u)*R,e[3]=(f*l*r-a*d*r-f*s*c+n*d*c+a*s*p-n*l*p)*R,e[4]=_*R,e[5]=(h*m*r-g*d*r+g*s*p-t*m*p-h*s*u+t*d*u)*R,e[6]=(g*l*r-o*m*r-g*s*c+t*m*c+o*s*u-t*l*u)*R,e[7]=(o*d*r-h*l*r+h*s*c-t*d*c-o*s*p+t*l*p)*R,e[8]=x*R,e[9]=(g*f*r-h*y*r-g*n*p+t*y*p+h*n*u-t*f*u)*R,e[10]=(o*y*r-g*a*r+g*n*c-t*y*c-o*n*u+t*a*u)*R,e[11]=(h*a*r-o*f*r-h*n*c+t*f*c+o*n*p-t*a*p)*R,e[12]=A*R,e[13]=(h*y*s-g*f*s+g*n*d-t*y*d-h*n*m+t*f*m)*R,e[14]=(g*a*s-o*y*s-g*n*l+t*y*l+o*n*m-t*a*m)*R,e[15]=(o*f*s-h*a*s+h*n*l-t*f*l-o*n*d+t*a*d)*R,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,o=e.x,a=e.y,l=e.z,c=r*o,h=r*a;return this.set(c*o+n,c*a-s*l,c*l+s*a,0,c*a+s*l,h*a+n,h*l-s*o,0,c*l-s*a,h*l+s*o,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,o){return this.set(1,n,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,o=t._y,a=t._z,l=t._w,c=r+r,h=o+o,f=a+a,d=r*c,p=r*h,g=r*f,y=o*h,m=o*f,u=a*f,M=l*c,_=l*h,x=l*f,A=n.x,E=n.y,R=n.z;return s[0]=(1-(y+u))*A,s[1]=(p+x)*A,s[2]=(g-_)*A,s[3]=0,s[4]=(p-x)*E,s[5]=(1-(d+u))*E,s[6]=(m+M)*E,s[7]=0,s[8]=(g+_)*R,s[9]=(m-M)*R,s[10]=(1-(d+y))*R,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements,r=as.set(s[0],s[1],s[2]).length(),o=as.set(s[4],s[5],s[6]).length(),a=as.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],Rn.copy(this);let c=1/r,h=1/o,f=1/a;return Rn.elements[0]*=c,Rn.elements[1]*=c,Rn.elements[2]*=c,Rn.elements[4]*=h,Rn.elements[5]*=h,Rn.elements[6]*=h,Rn.elements[8]*=f,Rn.elements[9]*=f,Rn.elements[10]*=f,t.setFromRotationMatrix(Rn),n.x=r,n.y=o,n.z=a,this}makePerspective(e,t,n,s,r,o,a=Pn,l=!1){let c=this.elements,h=2*r/(t-e),f=2*r/(n-s),d=(t+e)/(t-e),p=(n+s)/(n-s),g,y;if(l)g=r/(o-r),y=o*r/(o-r);else if(a===Pn)g=-(o+r)/(o-r),y=-2*o*r/(o-r);else if(a===js)g=-o/(o-r),y=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=f,c[9]=p,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=y,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,s,r,o,a=Pn,l=!1){let c=this.elements,h=2/(t-e),f=2/(n-s),d=-(t+e)/(t-e),p=-(n+s)/(n-s),g,y;if(l)g=1/(o-r),y=o/(o-r);else if(a===Pn)g=-2/(o-r),y=-(o+r)/(o-r);else if(a===js)g=-1/(o-r),y=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=f,c[9]=0,c[13]=p,c[2]=0,c[6]=0,c[10]=g,c[14]=y,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},as=new k,Rn=new xt,nf=new k(0,0,0),sf=new k(1,1,1),ui=new k,Xr=new k,cn=new k,Ll=new xt,Dl=new Qn,Dn=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],h=s[9],f=s[2],d=s[6],p=s[10];switch(t){case"XYZ":this._y=Math.asin(it(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-it(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(it(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-f,p),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-it(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(d,p),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(it(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(a,p));break;case"XZY":this._z=Math.asin(-it(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Ll.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Ll,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Dl.setFromEuler(this),this.setFromQuaternion(Dl,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Dn.DEFAULT_ORDER="XYZ";var Qs=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},rf=0,Ul=new k,cs=new Qn,Yn=new xt,qr=new k,Gs=new k,of=new k,af=new Qn,Nl=new k(1,0,0),Fl=new k(0,1,0),Ol=new k(0,0,1),Bl={type:"added"},cf={type:"removed"},ls={type:"childadded",child:null},rc={type:"childremoved",child:null},Bt=class i extends Kn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:rf++}),this.uuid=Rs(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new k,t=new Dn,n=new Qn,s=new k(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new xt},normalMatrix:{value:new Ke}}),this.matrix=new xt,this.matrixWorld=new xt,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Qs,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return cs.setFromAxisAngle(e,t),this.quaternion.multiply(cs),this}rotateOnWorldAxis(e,t){return cs.setFromAxisAngle(e,t),this.quaternion.premultiply(cs),this}rotateX(e){return this.rotateOnAxis(Nl,e)}rotateY(e){return this.rotateOnAxis(Fl,e)}rotateZ(e){return this.rotateOnAxis(Ol,e)}translateOnAxis(e,t){return Ul.copy(e).applyQuaternion(this.quaternion),this.position.add(Ul.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Nl,e)}translateY(e){return this.translateOnAxis(Fl,e)}translateZ(e){return this.translateOnAxis(Ol,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Yn.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?qr.copy(e):qr.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Gs.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Yn.lookAt(Gs,qr,this.up):Yn.lookAt(qr,Gs,this.up),this.quaternion.setFromRotationMatrix(Yn),s&&(Yn.extractRotation(s.matrixWorld),cs.setFromRotationMatrix(Yn),this.quaternion.premultiply(cs.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Bl),ls.child=e,this.dispatchEvent(ls),ls.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(cf),rc.child=e,this.dispatchEvent(rc),rc.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Yn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Yn.multiply(e.parent.matrixWorld)),e.applyMatrix4(Yn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Bl),ls.child=e,this.dispatchEvent(ls),ls.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Gs,e,of),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Gs,af,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let f=l[c];r(e.shapes,f)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(e.materials,this.material[l]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(e.animations,l))}}if(t){let a=o(e.geometries),l=o(e.materials),c=o(e.textures),h=o(e.images),f=o(e.shapes),d=o(e.skeletons),p=o(e.animations),g=o(e.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),f.length>0&&(n.shapes=f),d.length>0&&(n.skeletons=d),p.length>0&&(n.animations=p),g.length>0&&(n.nodes=g)}return n.object=s,n;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}};Bt.DEFAULT_UP=new k(0,1,0);Bt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Bt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var In=new k,Zn=new k,oc=new k,Jn=new k,hs=new k,us=new k,zl=new k,ac=new k,cc=new k,lc=new k,hc=new Et,uc=new Et,fc=new Et,pi=class i{constructor(e=new k,t=new k,n=new k){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),In.subVectors(e,t),s.cross(In);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){In.subVectors(s,t),Zn.subVectors(n,t),oc.subVectors(e,t);let o=In.dot(In),a=In.dot(Zn),l=In.dot(oc),c=Zn.dot(Zn),h=Zn.dot(oc),f=o*c-a*a;if(f===0)return r.set(0,0,0),null;let d=1/f,p=(c*l-a*h)*d,g=(o*h-a*l)*d;return r.set(1-p-g,g,p)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,Jn)===null?!1:Jn.x>=0&&Jn.y>=0&&Jn.x+Jn.y<=1}static getInterpolation(e,t,n,s,r,o,a,l){return this.getBarycoord(e,t,n,s,Jn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Jn.x),l.addScaledVector(o,Jn.y),l.addScaledVector(a,Jn.z),l)}static getInterpolatedAttribute(e,t,n,s,r,o){return hc.setScalar(0),uc.setScalar(0),fc.setScalar(0),hc.fromBufferAttribute(e,t),uc.fromBufferAttribute(e,n),fc.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(hc,r.x),o.addScaledVector(uc,r.y),o.addScaledVector(fc,r.z),o}static isFrontFacing(e,t,n,s){return In.subVectors(n,t),Zn.subVectors(e,t),In.cross(Zn).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return In.subVectors(this.c,this.b),Zn.subVectors(this.a,this.b),In.cross(Zn).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,o,a;hs.subVectors(s,n),us.subVectors(r,n),ac.subVectors(e,n);let l=hs.dot(ac),c=us.dot(ac);if(l<=0&&c<=0)return t.copy(n);cc.subVectors(e,s);let h=hs.dot(cc),f=us.dot(cc);if(h>=0&&f<=h)return t.copy(s);let d=l*f-h*c;if(d<=0&&l>=0&&h<=0)return o=l/(l-h),t.copy(n).addScaledVector(hs,o);lc.subVectors(e,r);let p=hs.dot(lc),g=us.dot(lc);if(g>=0&&p<=g)return t.copy(r);let y=p*c-l*g;if(y<=0&&c>=0&&g<=0)return a=c/(c-g),t.copy(n).addScaledVector(us,a);let m=h*g-p*f;if(m<=0&&f-h>=0&&p-g>=0)return zl.subVectors(r,s),a=(f-h)/(f-h+(p-g)),t.copy(s).addScaledVector(zl,a);let u=1/(m+y+d);return o=y*u,a=d*u,t.copy(n).addScaledVector(hs,o).addScaledVector(us,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},zh={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},fi={h:0,s:0,l:0},Yr={h:0,s:0,l:0};function dc(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var ot=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=hn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,ct.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=ct.workingColorSpace){return this.r=e,this.g=t,this.b=n,ct.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=ct.workingColorSpace){if(e=$u(e,1),t=it(t,0,1),n=it(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=dc(o,r,e+1/3),this.g=dc(o,r,e),this.b=dc(o,r,e-1/3)}return ct.colorSpaceToWorking(this,s),this}setStyle(e,t=hn){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=hn){let n=zh[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=jn(e.r),this.g=jn(e.g),this.b=jn(e.b),this}copyLinearToSRGB(e){return this.r=ms(e.r),this.g=ms(e.g),this.b=ms(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=hn){return ct.workingToColorSpace(Yt.copy(this),e),Math.round(it(Yt.r*255,0,255))*65536+Math.round(it(Yt.g*255,0,255))*256+Math.round(it(Yt.b*255,0,255))}getHexString(e=hn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=ct.workingColorSpace){ct.workingToColorSpace(Yt.copy(this),t);let n=Yt.r,s=Yt.g,r=Yt.b,o=Math.max(n,s,r),a=Math.min(n,s,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let f=o-a;switch(c=h<=.5?f/(o+a):f/(2-o-a),o){case n:l=(s-r)/f+(s<r?6:0);break;case s:l=(r-n)/f+2;break;case r:l=(n-s)/f+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=ct.workingColorSpace){return ct.workingToColorSpace(Yt.copy(this),t),e.r=Yt.r,e.g=Yt.g,e.b=Yt.b,e}getStyle(e=hn){ct.workingToColorSpace(Yt.copy(this),e);let t=Yt.r,n=Yt.g,s=Yt.b;return e!==hn?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(fi),this.setHSL(fi.h+e,fi.s+t,fi.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(fi),e.getHSL(Yr);let n=Ja(fi.h,Yr.h,t),s=Ja(fi.s,Yr.s,t),r=Ja(fi.l,Yr.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Yt=new ot;ot.NAMES=zh;var lf=0,xi=class extends Kn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:lf++}),this.uuid=Rs(),this.name="",this.type="Material",this.blending=Bi,this.side=$n,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=co,this.blendDst=lo,this.blendEquation=gi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ot(0,0,0),this.blendAlpha=0,this.depthFunc=zi,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=wc,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Oi,this.stencilZFail=Oi,this.stencilZPass=Oi,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Bi&&(n.blending=this.blending),this.side!==$n&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==co&&(n.blendSrc=this.blendSrc),this.blendDst!==lo&&(n.blendDst=this.blendDst),this.blendEquation!==gi&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==zi&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==wc&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Oi&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Oi&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Oi&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(t){let r=s(e.textures),o=s(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},Vi=class extends xi{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ot(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Dn,this.combine=Oc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var Nt=new k,Zr=new Pe,hf=0,un=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:hf++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Ac,this.updateRanges=[],this.gpuType=kn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Zr.fromBufferAttribute(this,t),Zr.applyMatrix3(e),this.setXY(t,Zr.x,Zr.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Nt.fromBufferAttribute(this,t),Nt.applyMatrix3(e),this.setXYZ(t,Nt.x,Nt.y,Nt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Nt.fromBufferAttribute(this,t),Nt.applyMatrix4(e),this.setXYZ(t,Nt.x,Nt.y,Nt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Nt.fromBufferAttribute(this,t),Nt.applyNormalMatrix(e),this.setXYZ(t,Nt.x,Nt.y,Nt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Nt.fromBufferAttribute(this,t),Nt.transformDirection(e),this.setXYZ(t,Nt.x,Nt.y,Nt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=ks(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=tn(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=ks(t,this.array)),t}setX(e,t){return this.normalized&&(t=tn(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=ks(t,this.array)),t}setY(e,t){return this.normalized&&(t=tn(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=ks(t,this.array)),t}setZ(e,t){return this.normalized&&(t=tn(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=ks(t,this.array)),t}setW(e,t){return this.normalized&&(t=tn(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=tn(t,this.array),n=tn(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=tn(t,this.array),n=tn(n,this.array),s=tn(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=tn(t,this.array),n=tn(n,this.array),s=tn(s,this.array),r=tn(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Ac&&(e.usage=this.usage),e}};var er=class extends un{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var tr=class extends un{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var st=class extends un{constructor(e,t,n){super(new Float32Array(e),t,n)}},uf=0,vn=new xt,pc=new Bt,fs=new k,ln=new _i,Ws=new _i,Ht=new k,Pt=class i extends Kn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:uf++}),this.uuid=Rs(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(jc(e)?tr:er)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Ke().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return vn.makeRotationFromQuaternion(e),this.applyMatrix4(vn),this}rotateX(e){return vn.makeRotationX(e),this.applyMatrix4(vn),this}rotateY(e){return vn.makeRotationY(e),this.applyMatrix4(vn),this}rotateZ(e){return vn.makeRotationZ(e),this.applyMatrix4(vn),this}translate(e,t,n){return vn.makeTranslation(e,t,n),this.applyMatrix4(vn),this}scale(e,t,n){return vn.makeScale(e,t,n),this.applyMatrix4(vn),this}lookAt(e){return pc.lookAt(e),pc.updateMatrix(),this.applyMatrix4(pc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(fs).negate(),this.translate(fs.x,fs.y,fs.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let o=e[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new st(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new _i);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new k(-1/0,-1/0,-1/0),new k(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];ln.setFromBufferAttribute(r),this.morphTargetsRelative?(Ht.addVectors(this.boundingBox.min,ln.min),this.boundingBox.expandByPoint(Ht),Ht.addVectors(this.boundingBox.max,ln.max),this.boundingBox.expandByPoint(Ht)):(this.boundingBox.expandByPoint(ln.min),this.boundingBox.expandByPoint(ln.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new vs);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new k,1/0);return}if(e){let n=this.boundingSphere.center;if(ln.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];Ws.setFromBufferAttribute(a),this.morphTargetsRelative?(Ht.addVectors(ln.min,Ws.min),ln.expandByPoint(Ht),Ht.addVectors(ln.max,Ws.max),ln.expandByPoint(Ht)):(ln.expandByPoint(Ws.min),ln.expandByPoint(Ws.max))}ln.getCenter(n);let s=0;for(let r=0,o=e.count;r<o;r++)Ht.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(Ht));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)Ht.fromBufferAttribute(a,c),l&&(fs.fromBufferAttribute(e,c),Ht.add(fs)),s=Math.max(s,n.distanceToSquared(Ht))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new un(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],l=[];for(let P=0;P<n.count;P++)a[P]=new k,l[P]=new k;let c=new k,h=new k,f=new k,d=new Pe,p=new Pe,g=new Pe,y=new k,m=new k;function u(P,w,b){c.fromBufferAttribute(n,P),h.fromBufferAttribute(n,w),f.fromBufferAttribute(n,b),d.fromBufferAttribute(r,P),p.fromBufferAttribute(r,w),g.fromBufferAttribute(r,b),h.sub(c),f.sub(c),p.sub(d),g.sub(d);let I=1/(p.x*g.y-g.x*p.y);isFinite(I)&&(y.copy(h).multiplyScalar(g.y).addScaledVector(f,-p.y).multiplyScalar(I),m.copy(f).multiplyScalar(p.x).addScaledVector(h,-g.x).multiplyScalar(I),a[P].add(y),a[w].add(y),a[b].add(y),l[P].add(m),l[w].add(m),l[b].add(m))}let M=this.groups;M.length===0&&(M=[{start:0,count:e.count}]);for(let P=0,w=M.length;P<w;++P){let b=M[P],I=b.start,U=b.count;for(let z=I,G=I+U;z<G;z+=3)u(e.getX(z+0),e.getX(z+1),e.getX(z+2))}let _=new k,x=new k,A=new k,E=new k;function R(P){A.fromBufferAttribute(s,P),E.copy(A);let w=a[P];_.copy(w),_.sub(A.multiplyScalar(A.dot(w))).normalize(),x.crossVectors(E,w);let I=x.dot(l[P])<0?-1:1;o.setXYZW(P,_.x,_.y,_.z,I)}for(let P=0,w=M.length;P<w;++P){let b=M[P],I=b.start,U=b.count;for(let z=I,G=I+U;z<G;z+=3)R(e.getX(z+0)),R(e.getX(z+1)),R(e.getX(z+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new un(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let d=0,p=n.count;d<p;d++)n.setXYZ(d,0,0,0);let s=new k,r=new k,o=new k,a=new k,l=new k,c=new k,h=new k,f=new k;if(e)for(let d=0,p=e.count;d<p;d+=3){let g=e.getX(d+0),y=e.getX(d+1),m=e.getX(d+2);s.fromBufferAttribute(t,g),r.fromBufferAttribute(t,y),o.fromBufferAttribute(t,m),h.subVectors(o,r),f.subVectors(s,r),h.cross(f),a.fromBufferAttribute(n,g),l.fromBufferAttribute(n,y),c.fromBufferAttribute(n,m),a.add(h),l.add(h),c.add(h),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(y,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let d=0,p=t.count;d<p;d+=3)s.fromBufferAttribute(t,d+0),r.fromBufferAttribute(t,d+1),o.fromBufferAttribute(t,d+2),h.subVectors(o,r),f.subVectors(s,r),h.cross(f),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Ht.fromBufferAttribute(e,t),Ht.normalize(),e.setXYZ(t,Ht.x,Ht.y,Ht.z)}toNonIndexed(){function e(a,l){let c=a.array,h=a.itemSize,f=a.normalized,d=new c.constructor(l.length*h),p=0,g=0;for(let y=0,m=l.length;y<m;y++){a.isInterleavedBufferAttribute?p=l[y]*a.data.stride+a.offset:p=l[y]*h;for(let u=0;u<h;u++)d[g++]=c[p++]}return new un(d,h,f)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=e(l,n);t.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,f=c.length;h<f;h++){let d=c[h],p=e(d,n);l.push(p)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let f=0,d=c.length;f<d;f++){let p=c[f];h.push(p.toJSON(e.data))}h.length>0&&(s[l]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(t))}let r=e.morphAttributes;for(let c in r){let h=[],f=r[c];for(let d=0,p=f.length;d<p;d++)h.push(f[d].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let c=0,h=o.length;c<h;c++){let f=o[c];this.addGroup(f.start,f.count,f.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},kl=new xt,Ni=new xo,Jr=new vs,Vl=new k,jr=new k,$r=new k,Kr=new k,mc=new k,Qr=new k,Hl=new k,eo=new k,jt=class extends Bt{constructor(e=new Pt,t=new Vi){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(s,e);let a=this.morphTargetInfluences;if(r&&a){Qr.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=a[l],f=r[l];h!==0&&(mc.fromBufferAttribute(f,e),o?Qr.addScaledVector(mc,h):Qr.addScaledVector(mc.sub(t),h))}t.add(Qr)}return t}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Jr.copy(n.boundingSphere),Jr.applyMatrix4(r),Ni.copy(e.ray).recast(e.near),!(Jr.containsPoint(Ni.origin)===!1&&(Ni.intersectSphere(Jr,Vl)===null||Ni.origin.distanceToSquared(Vl)>(e.far-e.near)**2))&&(kl.copy(r).invert(),Ni.copy(e.ray).applyMatrix4(kl),!(n.boundingBox!==null&&Ni.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Ni)))}_computeIntersections(e,t,n){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,f=r.attributes.normal,d=r.groups,p=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,y=d.length;g<y;g++){let m=d[g],u=o[m.materialIndex],M=Math.max(m.start,p.start),_=Math.min(a.count,Math.min(m.start+m.count,p.start+p.count));for(let x=M,A=_;x<A;x+=3){let E=a.getX(x),R=a.getX(x+1),P=a.getX(x+2);s=to(this,u,e,n,c,h,f,E,R,P),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let g=Math.max(0,p.start),y=Math.min(a.count,p.start+p.count);for(let m=g,u=y;m<u;m+=3){let M=a.getX(m),_=a.getX(m+1),x=a.getX(m+2);s=to(this,o,e,n,c,h,f,M,_,x),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let g=0,y=d.length;g<y;g++){let m=d[g],u=o[m.materialIndex],M=Math.max(m.start,p.start),_=Math.min(l.count,Math.min(m.start+m.count,p.start+p.count));for(let x=M,A=_;x<A;x+=3){let E=x,R=x+1,P=x+2;s=to(this,u,e,n,c,h,f,E,R,P),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let g=Math.max(0,p.start),y=Math.min(l.count,p.start+p.count);for(let m=g,u=y;m<u;m+=3){let M=m,_=m+1,x=m+2;s=to(this,o,e,n,c,h,f,M,_,x),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}};function ff(i,e,t,n,s,r,o,a){let l;if(e.side===$t?l=n.intersectTriangle(o,r,s,!0,a):l=n.intersectTriangle(s,r,o,e.side===$n,a),l===null)return null;eo.copy(a),eo.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(eo);return c<t.near||c>t.far?null:{distance:c,point:eo.clone(),object:i}}function to(i,e,t,n,s,r,o,a,l,c){i.getVertexPosition(a,jr),i.getVertexPosition(l,$r),i.getVertexPosition(c,Kr);let h=ff(i,e,t,n,jr,$r,Kr,Hl);if(h){let f=new k;pi.getBarycoord(Hl,jr,$r,Kr,f),s&&(h.uv=pi.getInterpolatedAttribute(s,a,l,c,f,new Pe)),r&&(h.uv1=pi.getInterpolatedAttribute(r,a,l,c,f,new Pe)),o&&(h.normal=pi.getInterpolatedAttribute(o,a,l,c,f,new k),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let d={a,b:l,c,normal:new k,materialIndex:0};pi.getNormal(jr,$r,Kr,d.normal),h.face=d,h.barycoord=f}return h}var Mn=class i extends Pt{constructor(e=1,t=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],f=[],d=0,p=0;g("z","y","x",-1,-1,n,t,e,o,r,0),g("z","y","x",1,-1,n,t,-e,o,r,1),g("x","z","y",1,1,e,n,t,s,o,2),g("x","z","y",1,-1,e,n,-t,s,o,3),g("x","y","z",1,-1,e,t,n,s,r,4),g("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new st(c,3)),this.setAttribute("normal",new st(h,3)),this.setAttribute("uv",new st(f,2));function g(y,m,u,M,_,x,A,E,R,P,w){let b=x/R,I=A/P,U=x/2,z=A/2,G=E/2,j=R+1,V=P+1,ue=0,J=0,ve=new k;for(let de=0;de<V;de++){let ye=de*I-z;for(let Ne=0;Ne<j;Ne++){let Ve=Ne*b-U;ve[y]=Ve*M,ve[m]=ye*_,ve[u]=G,c.push(ve.x,ve.y,ve.z),ve[y]=0,ve[m]=0,ve[u]=E>0?1:-1,h.push(ve.x,ve.y,ve.z),f.push(Ne/R),f.push(1-de/P),ue+=1}}for(let de=0;de<P;de++)for(let ye=0;ye<R;ye++){let Ne=d+ye+j*de,Ve=d+ye+j*(de+1),We=d+(ye+1)+j*(de+1),Ze=d+(ye+1)+j*de;l.push(Ne,Ve,Ze),l.push(Ve,We,Ze),J+=6}a.addGroup(p,J,w),p+=J,d+=ue}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function Yi(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone():Array.isArray(s)?e[t][n]=s.slice():e[t][n]=s}}return e}function Zt(i){let e={};for(let t=0;t<i.length;t++){let n=Yi(i[t]);for(let s in n)e[s]=n[s]}return e}function df(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function $c(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:ct.workingColorSpace}var kh={clone:Yi,merge:Zt},pf=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,mf=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Un=class extends xi{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=pf,this.fragmentShader=mf,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Yi(e.uniforms),this.uniformsGroups=df(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},nr=class extends Bt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new xt,this.projectionMatrix=new xt,this.projectionMatrixInverse=new xt,this.coordinateSystem=Pn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},di=new k,Gl=new Pe,Wl=new Pe,nn=class extends nr{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=po*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Za*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return po*2*Math.atan(Math.tan(Za*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){di.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(di.x,di.y).multiplyScalar(-e/di.z),di.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(di.x,di.y).multiplyScalar(-e/di.z)}getViewSize(e,t){return this.getViewBounds(e,Gl,Wl),t.subVectors(Wl,Gl)}setViewOffset(e,t,n,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Za*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,t-=o.offsetY*n/c,s*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},ds=-90,ps=1,vo=class extends Bt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new nn(ds,ps,e,t);s.layers=this.layers,this.add(s);let r=new nn(ds,ps,e,t);r.layers=this.layers,this.add(r);let o=new nn(ds,ps,e,t);o.layers=this.layers,this.add(o);let a=new nn(ds,ps,e,t);a.layers=this.layers,this.add(a);let l=new nn(ds,ps,e,t);l.layers=this.layers,this.add(l);let c=new nn(ds,ps,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,o,a,l]=t;for(let c of t)this.remove(c);if(e===Pn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===js)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,f=e.getRenderTarget(),d=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let y=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,s),e.render(t,r),e.setRenderTarget(n,1,s),e.render(t,o),e.setRenderTarget(n,2,s),e.render(t,a),e.setRenderTarget(n,3,s),e.render(t,l),e.setRenderTarget(n,4,s),e.render(t,c),n.texture.generateMipmaps=y,e.setRenderTarget(n,5,s),e.render(t,h),e.setRenderTarget(f,d,p),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},ir=class extends sn{constructor(e=[],t=Xi,n,s,r,o,a,l,c,h){super(e,t,n,s,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},yo=class extends Bn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new ir(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},s=new Mn(5,5,5),r=new Un({name:"CubemapFromEquirect",uniforms:Yi(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:$t,blending:ti});r.uniforms.tEquirect.value=t;let o=new jt(s,r),a=t.minFilter;return t.minFilter===Ei&&(t.minFilter=Ln),new vo(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,s);e.setRenderTarget(r)}},Wt=class extends Bt{constructor(){super(),this.isGroup=!0,this.type="Group"}},gf={type:"move"},ys=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Wt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Wt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new k,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new k),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Wt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new k,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new k),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(let y of e.hand.values()){let m=t.getJointPose(y,n),u=this._getHandJoint(c,y);m!==null&&(u.matrix.fromArray(m.transform.matrix),u.matrix.decompose(u.position,u.rotation,u.scale),u.matrixWorldNeedsUpdate=!0,u.jointRadius=m.radius),u.visible=m!==null}let h=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],d=h.position.distanceTo(f.position),p=.02,g=.005;c.inputState.pinching&&d>p+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&d<=p-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(gf)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Wt;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}};var sr=class extends Bt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Dn,this.environmentIntensity=1,this.environmentRotation=new Dn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}};var rr=class extends Bt{constructor(){super(),this.isBone=!0,this.type="Bone"}};var gc=new k,_f=new k,xf=new Ke,Fn=class{constructor(e=new k(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=gc.subVectors(n,t).cross(_f.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(gc),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||xf.getNormalMatrix(e),s=this.coplanarPoint(gc).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},Fi=new vs,vf=new Pe(.5,.5),no=new k,Ms=class{constructor(e=new Fn,t=new Fn,n=new Fn,s=new Fn,r=new Fn,o=new Fn){this.planes=[e,t,n,s,r,o]}set(e,t,n,s,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Pn,n=!1){let s=this.planes,r=e.elements,o=r[0],a=r[1],l=r[2],c=r[3],h=r[4],f=r[5],d=r[6],p=r[7],g=r[8],y=r[9],m=r[10],u=r[11],M=r[12],_=r[13],x=r[14],A=r[15];if(s[0].setComponents(c-o,p-h,u-g,A-M).normalize(),s[1].setComponents(c+o,p+h,u+g,A+M).normalize(),s[2].setComponents(c+a,p+f,u+y,A+_).normalize(),s[3].setComponents(c-a,p-f,u-y,A-_).normalize(),n)s[4].setComponents(l,d,m,x).normalize(),s[5].setComponents(c-l,p-d,u-m,A-x).normalize();else if(s[4].setComponents(c-l,p-d,u-m,A-x).normalize(),t===Pn)s[5].setComponents(c+l,p+d,u+m,A+x).normalize();else if(t===js)s[5].setComponents(l,d,m,x).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Fi.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Fi.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Fi)}intersectsSprite(e){Fi.center.set(0,0,0);let t=vf.distanceTo(e.center);return Fi.radius=.7071067811865476+t,Fi.applyMatrix4(e.matrixWorld),this.intersectsSphere(Fi)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(no.x=s.normal.x>0?e.max.x:e.min.x,no.y=s.normal.y>0?e.max.y:e.min.y,no.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(no)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var or=class extends sn{constructor(e,t,n,s,r,o,a,l,c){super(e,t,n,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},ar=class extends sn{constructor(e,t,n=Ci,s,r,o,a=yn,l=yn,c,h=gs,f=1){if(h!==gs&&h!==Cs)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:e,height:t,depth:f};super(d,s,r,o,a,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new xs(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},cr=class extends sn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}};var vi=class i extends Pt{constructor(e=1,t=1,n=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],f=[],d=[],p=[],g=0,y=[],m=n/2,u=0;M(),o===!1&&(e>0&&_(!0),t>0&&_(!1)),this.setIndex(h),this.setAttribute("position",new st(f,3)),this.setAttribute("normal",new st(d,3)),this.setAttribute("uv",new st(p,2));function M(){let x=new k,A=new k,E=0,R=(t-e)/n;for(let P=0;P<=r;P++){let w=[],b=P/r,I=b*(t-e)+e;for(let U=0;U<=s;U++){let z=U/s,G=z*l+a,j=Math.sin(G),V=Math.cos(G);A.x=I*j,A.y=-b*n+m,A.z=I*V,f.push(A.x,A.y,A.z),x.set(j,R,V).normalize(),d.push(x.x,x.y,x.z),p.push(z,1-b),w.push(g++)}y.push(w)}for(let P=0;P<s;P++)for(let w=0;w<r;w++){let b=y[w][P],I=y[w+1][P],U=y[w+1][P+1],z=y[w][P+1];(e>0||w!==0)&&(h.push(b,I,z),E+=3),(t>0||w!==r-1)&&(h.push(I,U,z),E+=3)}c.addGroup(u,E,0),u+=E}function _(x){let A=g,E=new Pe,R=new k,P=0,w=x===!0?e:t,b=x===!0?1:-1;for(let U=1;U<=s;U++)f.push(0,m*b,0),d.push(0,b,0),p.push(.5,.5),g++;let I=g;for(let U=0;U<=s;U++){let G=U/s*l+a,j=Math.cos(G),V=Math.sin(G);R.x=w*V,R.y=m*b,R.z=w*j,f.push(R.x,R.y,R.z),d.push(0,b,0),E.x=j*.5+.5,E.y=V*.5*b+.5,p.push(E.x,E.y),g++}for(let U=0;U<s;U++){let z=A+U,G=I+U;x===!0?h.push(G,G+1,z):h.push(G+1,G,z),P+=3}c.addGroup(u,P,x===!0?1:2),u+=P}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},yi=class i extends vi{constructor(e=1,t=1,n=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,e,t,n,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(e){return new i(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var fn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,s=this.getPoint(0),r=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),s=0,r=n.length,o;t?o=t:o=e*n[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=n[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===o)return s/(r-1);let h=n[s],d=n[s+1]-h,p=(o-h)/d;return(s+p)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),l=t||(o.isVector2?new Pe:new k);return l.copy(a).sub(o).normalize(),l}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new k,s=[],r=[],o=[],a=new k,l=new xt;for(let p=0;p<=e;p++){let g=p/e;s[p]=this.getTangentAt(g,new k)}r[0]=new k,o[0]=new k;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),f=Math.abs(s[0].y),d=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),f<=c&&(c=f,n.set(0,1,0)),d<=c&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let p=1;p<=e;p++){if(r[p]=r[p-1].clone(),o[p]=o[p-1].clone(),a.crossVectors(s[p-1],s[p]),a.length()>Number.EPSILON){a.normalize();let g=Math.acos(it(s[p-1].dot(s[p]),-1,1));r[p].applyMatrix4(l.makeRotationAxis(a,g))}o[p].crossVectors(s[p],r[p])}if(t===!0){let p=Math.acos(it(r[0].dot(r[e]),-1,1));p/=e,s[0].dot(a.crossVectors(r[0],r[e]))>0&&(p=-p);for(let g=1;g<=e;g++)r[g].applyMatrix4(l.makeRotationAxis(s[g],p*g)),o[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},bs=class extends fn{constructor(e=0,t=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(e,t=new Pe){let n=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+e*r,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),f=Math.sin(this.aRotation),d=l-this.aX,p=c-this.aY;l=d*h-p*f+this.aX,c=d*f+p*h+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Mo=class extends bs{constructor(e,t,n,s,r,o){super(e,t,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function Kc(){let i=0,e=0,t=0,n=0;function s(r,o,a,l){i=r,e=a,t=-3*r+3*o-2*a-l,n=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,h,f){let d=(o-r)/c-(a-r)/(c+h)+(a-o)/h,p=(a-o)/h-(l-o)/(h+f)+(l-a)/f;d*=h,p*=h,s(o,a,d,p)},calc:function(r){let o=r*r,a=o*r;return i+e*r+t*o+n*a}}}var io=new k,_c=new Kc,xc=new Kc,vc=new Kc,Mi=class extends fn{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new k){let n=t,s=this.points,r=s.length,o=(r-(this.closed?0:1))*e,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,h;this.closed||a>0?c=s[(a-1)%r]:(io.subVectors(s[0],s[1]).add(s[0]),c=io);let f=s[a%r],d=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(io.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=io),this.curveType==="centripetal"||this.curveType==="chordal"){let p=this.curveType==="chordal"?.5:.25,g=Math.pow(c.distanceToSquared(f),p),y=Math.pow(f.distanceToSquared(d),p),m=Math.pow(d.distanceToSquared(h),p);y<1e-4&&(y=1),g<1e-4&&(g=y),m<1e-4&&(m=y),_c.initNonuniformCatmullRom(c.x,f.x,d.x,h.x,g,y,m),xc.initNonuniformCatmullRom(c.y,f.y,d.y,h.y,g,y,m),vc.initNonuniformCatmullRom(c.z,f.z,d.z,h.z,g,y,m)}else this.curveType==="catmullrom"&&(_c.initCatmullRom(c.x,f.x,d.x,h.x,this.tension),xc.initCatmullRom(c.y,f.y,d.y,h.y,this.tension),vc.initCatmullRom(c.z,f.z,d.z,h.z,this.tension));return n.set(_c.calc(l),xc.calc(l),vc.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new k().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Xl(i,e,t,n,s){let r=(n-e)*.5,o=(s-t)*.5,a=i*i,l=i*a;return(2*t-2*n+r+o)*l+(-3*t+3*n-2*r-o)*a+r*i+t}function yf(i,e){let t=1-i;return t*t*e}function Mf(i,e){return 2*(1-i)*i*e}function bf(i,e){return i*i*e}function qs(i,e,t,n){return yf(i,e)+Mf(i,t)+bf(i,n)}function Sf(i,e){let t=1-i;return t*t*t*e}function wf(i,e){let t=1-i;return 3*t*t*i*e}function Af(i,e){return 3*(1-i)*i*i*e}function Tf(i,e){return i*i*i*e}function Ys(i,e,t,n,s){return Sf(i,e)+wf(i,t)+Af(i,n)+Tf(i,s)}var lr=class extends fn{constructor(e=new Pe,t=new Pe,n=new Pe,s=new Pe){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new Pe){let n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Ys(e,s.x,r.x,o.x,a.x),Ys(e,s.y,r.y,o.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},bo=class extends fn{constructor(e=new k,t=new k,n=new k,s=new k){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new k){let n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Ys(e,s.x,r.x,o.x,a.x),Ys(e,s.y,r.y,o.y,a.y),Ys(e,s.z,r.z,o.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},hr=class extends fn{constructor(e=new Pe,t=new Pe){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new Pe){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new Pe){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},So=class extends fn{constructor(e=new k,t=new k){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new k){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new k){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ur=class extends fn{constructor(e=new Pe,t=new Pe,n=new Pe){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new Pe){let n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(qs(e,s.x,r.x,o.x),qs(e,s.y,r.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},fr=class extends fn{constructor(e=new k,t=new k,n=new k){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new k){let n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(qs(e,s.x,r.x,o.x),qs(e,s.y,r.y,o.y),qs(e,s.z,r.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},dr=class extends fn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new Pe){let n=t,s=this.points,r=(s.length-1)*e,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],c=s[o],h=s[o>s.length-2?s.length-1:o+1],f=s[o>s.length-3?s.length-1:o+2];return n.set(Xl(a,l.x,c.x,h.x,f.x),Xl(a,l.y,c.y,h.y,f.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new Pe().fromArray(s))}return this}},wo=Object.freeze({__proto__:null,ArcCurve:Mo,CatmullRomCurve3:Mi,CubicBezierCurve:lr,CubicBezierCurve3:bo,EllipseCurve:bs,LineCurve:hr,LineCurve3:So,QuadraticBezierCurve:ur,QuadraticBezierCurve3:fr,SplineCurve:dr}),Ao=class extends fn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new wo[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let o=s[r]-n,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,s=this.curves.length;n<s;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,l=o.getPoints(a);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(t.push(h),n=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(new wo[s.type]().fromJSON(s))}return this}},pr=class extends Ao{constructor(e){super(),this.type="Path",this.currentPoint=new Pe,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new hr(this.currentPoint.clone(),new Pe(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,s){let r=new ur(this.currentPoint.clone(),new Pe(e,t),new Pe(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(e,t,n,s,r,o){let a=new lr(this.currentPoint.clone(),new Pe(e,t),new Pe(n,s),new Pe(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new dr(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,s,r,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+a,t+l,n,s,r,o),this}absarc(e,t,n,s,r,o){return this.absellipse(e,t,n,n,s,r,o),this}ellipse(e,t,n,s,r,o,a,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+c,t+h,n,s,r,o,a,l),this}absellipse(e,t,n,s,r,o,a,l){let c=new bs(e,t,n,s,r,o,a,l);if(this.curves.length>0){let f=c.getPoint(0);f.equals(this.currentPoint)||this.lineTo(f.x,f.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},bi=class extends pr{constructor(e){super(e),this.uuid=Rs(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,s=this.holes.length;n<s;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(new pr().fromJSON(s))}return this}};function Ef(i,e,t=2){let n=e&&e.length,s=n?e[0]*t:i.length,r=Vh(i,0,s,t,!0),o=[];if(!r||r.next===r.prev)return o;let a,l,c;if(n&&(r=Lf(i,e,r,t)),i.length>80*t){a=1/0,l=1/0;let h=-1/0,f=-1/0;for(let d=t;d<s;d+=t){let p=i[d],g=i[d+1];p<a&&(a=p),g<l&&(l=g),p>h&&(h=p),g>f&&(f=g)}c=Math.max(h-a,f-l),c=c!==0?32767/c:0}return mr(r,o,t,a,l,c,0),o}function Vh(i,e,t,n,s){let r;if(s===Gf(i,e,t,n)>0)for(let o=e;o<t;o+=n)r=ql(o/n|0,i[o],i[o+1],r);else for(let o=t-n;o>=e;o-=n)r=ql(o/n|0,i[o],i[o+1],r);return r&&Ss(r,r.next)&&(_r(r),r=r.next),r}function Hi(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(Ss(t,t.next)||Tt(t.prev,t,t.next)===0)){if(_r(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function mr(i,e,t,n,s,r,o){if(!i)return;!o&&r&&Of(i,n,s,r);let a=i;for(;i.prev!==i.next;){let l=i.prev,c=i.next;if(r?Rf(i,n,s,r):Cf(i)){e.push(l.i,i.i,c.i),_r(i),i=c.next,a=c.next;continue}if(i=c,i===a){o?o===1?(i=If(Hi(i),e),mr(i,e,t,n,s,r,2)):o===2&&Pf(i,e,t,n,s,r):mr(Hi(i),e,t,n,s,r,1);break}}}function Cf(i){let e=i.prev,t=i,n=i.next;if(Tt(e,t,n)>=0)return!1;let s=e.x,r=t.x,o=n.x,a=e.y,l=t.y,c=n.y,h=Math.min(s,r,o),f=Math.min(a,l,c),d=Math.max(s,r,o),p=Math.max(a,l,c),g=n.next;for(;g!==e;){if(g.x>=h&&g.x<=d&&g.y>=f&&g.y<=p&&Xs(s,a,r,l,o,c,g.x,g.y)&&Tt(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function Rf(i,e,t,n){let s=i.prev,r=i,o=i.next;if(Tt(s,r,o)>=0)return!1;let a=s.x,l=r.x,c=o.x,h=s.y,f=r.y,d=o.y,p=Math.min(a,l,c),g=Math.min(h,f,d),y=Math.max(a,l,c),m=Math.max(h,f,d),u=Tc(p,g,e,t,n),M=Tc(y,m,e,t,n),_=i.prevZ,x=i.nextZ;for(;_&&_.z>=u&&x&&x.z<=M;){if(_.x>=p&&_.x<=y&&_.y>=g&&_.y<=m&&_!==s&&_!==o&&Xs(a,h,l,f,c,d,_.x,_.y)&&Tt(_.prev,_,_.next)>=0||(_=_.prevZ,x.x>=p&&x.x<=y&&x.y>=g&&x.y<=m&&x!==s&&x!==o&&Xs(a,h,l,f,c,d,x.x,x.y)&&Tt(x.prev,x,x.next)>=0))return!1;x=x.nextZ}for(;_&&_.z>=u;){if(_.x>=p&&_.x<=y&&_.y>=g&&_.y<=m&&_!==s&&_!==o&&Xs(a,h,l,f,c,d,_.x,_.y)&&Tt(_.prev,_,_.next)>=0)return!1;_=_.prevZ}for(;x&&x.z<=M;){if(x.x>=p&&x.x<=y&&x.y>=g&&x.y<=m&&x!==s&&x!==o&&Xs(a,h,l,f,c,d,x.x,x.y)&&Tt(x.prev,x,x.next)>=0)return!1;x=x.nextZ}return!0}function If(i,e){let t=i;do{let n=t.prev,s=t.next.next;!Ss(n,s)&&Gh(n,t,t.next,s)&&gr(n,s)&&gr(s,n)&&(e.push(n.i,t.i,s.i),_r(t),_r(t.next),t=i=s),t=t.next}while(t!==i);return Hi(t)}function Pf(i,e,t,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&kf(o,a)){let l=Wh(o,a);o=Hi(o,o.next),l=Hi(l,l.next),mr(o,e,t,n,s,r,0),mr(l,e,t,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function Lf(i,e,t,n){let s=[];for(let r=0,o=e.length;r<o;r++){let a=e[r]*n,l=r<o-1?e[r+1]*n:i.length,c=Vh(i,a,l,n,!1);c===c.next&&(c.steiner=!0),s.push(zf(c))}s.sort(Df);for(let r=0;r<s.length;r++)t=Uf(s[r],t);return t}function Df(i,e){let t=i.x-e.x;if(t===0&&(t=i.y-e.y,t===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=n-s}return t}function Uf(i,e){let t=Nf(i,e);if(!t)return e;let n=Wh(t,i);return Hi(n,n.next),Hi(t,t.next)}function Nf(i,e){let t=e,n=i.x,s=i.y,r=-1/0,o;if(Ss(i,t))return t;do{if(Ss(i,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){let f=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(f<=n&&f>r&&(r=f,o=t.x<t.next.x?t:t.next,f===n))return o}t=t.next}while(t!==e);if(!o)return null;let a=o,l=o.x,c=o.y,h=1/0;t=o;do{if(n>=t.x&&t.x>=l&&n!==t.x&&Hh(s<c?n:r,s,l,c,s<c?r:n,s,t.x,t.y)){let f=Math.abs(s-t.y)/(n-t.x);gr(t,i)&&(f<h||f===h&&(t.x>o.x||t.x===o.x&&Ff(o,t)))&&(o=t,h=f)}t=t.next}while(t!==a);return o}function Ff(i,e){return Tt(i.prev,i,e.prev)<0&&Tt(e.next,i,i.next)<0}function Of(i,e,t,n){let s=i;do s.z===0&&(s.z=Tc(s.x,s.y,e,t,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,Bf(s)}function Bf(i){let e,t=1;do{let n=i,s;i=null;let r=null;for(e=0;n;){e++;let o=n,a=0;for(let c=0;c<t&&(a++,o=o.nextZ,!!o);c++);let l=t;for(;a>0||l>0&&o;)a!==0&&(l===0||!o||n.z<=o.z)?(s=n,n=n.nextZ,a--):(s=o,o=o.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=o}r.nextZ=null,t*=2}while(e>1);return i}function Tc(i,e,t,n,s){return i=(i-t)*s|0,e=(e-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function zf(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function Hh(i,e,t,n,s,r,o,a){return(s-o)*(e-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(t-o)*(e-a)&&(t-o)*(r-a)>=(s-o)*(n-a)}function Xs(i,e,t,n,s,r,o,a){return!(i===o&&e===a)&&Hh(i,e,t,n,s,r,o,a)}function kf(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!Vf(i,e)&&(gr(i,e)&&gr(e,i)&&Hf(i,e)&&(Tt(i.prev,i,e.prev)||Tt(i,e.prev,e))||Ss(i,e)&&Tt(i.prev,i,i.next)>0&&Tt(e.prev,e,e.next)>0)}function Tt(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function Ss(i,e){return i.x===e.x&&i.y===e.y}function Gh(i,e,t,n){let s=ro(Tt(i,e,t)),r=ro(Tt(i,e,n)),o=ro(Tt(t,n,i)),a=ro(Tt(t,n,e));return!!(s!==r&&o!==a||s===0&&so(i,t,e)||r===0&&so(i,n,e)||o===0&&so(t,i,n)||a===0&&so(t,e,n))}function so(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function ro(i){return i>0?1:i<0?-1:0}function Vf(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&Gh(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function gr(i,e){return Tt(i.prev,i,i.next)<0?Tt(i,e,i.next)>=0&&Tt(i,i.prev,e)>=0:Tt(i,e,i.prev)<0||Tt(i,i.next,e)<0}function Hf(i,e){let t=i,n=!1,s=(i.x+e.x)/2,r=(i.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function Wh(i,e){let t=Ec(i.i,i.x,i.y),n=Ec(e.i,e.x,e.y),s=i.next,r=e.prev;return i.next=e,e.prev=i,t.next=s,s.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function ql(i,e,t,n){let s=Ec(i,e,t);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function _r(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Ec(i,e,t){return{i,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Gf(i,e,t,n){let s=0;for(let r=e,o=t-n;r<t;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}var Cc=class{static triangulate(e,t,n=2){return Ef(e,t,n)}},On=class i{static area(e){let t=e.length,n=0;for(let s=t-1,r=0;r<t;s=r++)n+=e[s].x*e[r].y-e[r].x*e[s].y;return n*.5}static isClockWise(e){return i.area(e)<0}static triangulateShape(e,t){let n=[],s=[],r=[];Yl(e),Zl(n,e);let o=e.length;t.forEach(Yl);for(let l=0;l<t.length;l++)s.push(o),o+=t[l].length,Zl(n,t[l]);let a=Cc.triangulate(n,s);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}};function Yl(i){let e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function Zl(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}var xr=class i extends Pt{constructor(e=new bi([new Pe(.5,.5),new Pe(-.5,.5),new Pe(-.5,-.5),new Pe(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,s=[],r=[];for(let a=0,l=e.length;a<l;a++){let c=e[a];o(c)}this.setAttribute("position",new st(s,3)),this.setAttribute("uv",new st(r,2)),this.computeVertexNormals();function o(a){let l=[],c=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,f=t.depth!==void 0?t.depth:1,d=t.bevelEnabled!==void 0?t.bevelEnabled:!0,p=t.bevelThickness!==void 0?t.bevelThickness:.2,g=t.bevelSize!==void 0?t.bevelSize:p-.1,y=t.bevelOffset!==void 0?t.bevelOffset:0,m=t.bevelSegments!==void 0?t.bevelSegments:3,u=t.extrudePath,M=t.UVGenerator!==void 0?t.UVGenerator:Wf,_,x=!1,A,E,R,P;u&&(_=u.getSpacedPoints(h),x=!0,d=!1,A=u.computeFrenetFrames(h,!1),E=new k,R=new k,P=new k),d||(m=0,p=0,g=0,y=0);let w=a.extractPoints(c),b=w.shape,I=w.holes;if(!On.isClockWise(b)){b=b.reverse();for(let xe=0,he=I.length;xe<he;xe++){let pe=I[xe];On.isClockWise(pe)&&(I[xe]=pe.reverse())}}function z(xe){let pe=10000000000000001e-36,fe=xe[0];for(let Te=1;Te<=xe.length;Te++){let be=Te%xe.length,we=xe[be],q=we.x-fe.x,ce=we.y-fe.y,S=q*q+ce*ce,v=Math.max(Math.abs(we.x),Math.abs(we.y),Math.abs(fe.x),Math.abs(fe.y)),B=pe*v*v;if(S<=B){xe.splice(be,1),Te--;continue}fe=we}}z(b),I.forEach(z);let G=I.length,j=b;for(let xe=0;xe<G;xe++){let he=I[xe];b=b.concat(he)}function V(xe,he,pe){return he||console.error("THREE.ExtrudeGeometry: vec does not exist"),xe.clone().addScaledVector(he,pe)}let ue=b.length;function J(xe,he,pe){let fe,Te,be,we=xe.x-he.x,q=xe.y-he.y,ce=pe.x-xe.x,S=pe.y-xe.y,v=we*we+q*q,B=we*S-q*ce;if(Math.abs(B)>Number.EPSILON){let Y=Math.sqrt(v),ee=Math.sqrt(ce*ce+S*S),W=he.x-q/Y,oe=he.y+we/Y,se=pe.x-S/ee,me=pe.y+ce/ee,D=((se-W)*S-(me-oe)*ce)/(we*S-q*ce);fe=W+we*D-xe.x,Te=oe+q*D-xe.y;let N=fe*fe+Te*Te;if(N<=2)return new Pe(fe,Te);be=Math.sqrt(N/2)}else{let Y=!1;we>Number.EPSILON?ce>Number.EPSILON&&(Y=!0):we<-Number.EPSILON?ce<-Number.EPSILON&&(Y=!0):Math.sign(q)===Math.sign(S)&&(Y=!0),Y?(fe=-q,Te=we,be=Math.sqrt(v)):(fe=we,Te=q,be=Math.sqrt(v/2))}return new Pe(fe/be,Te/be)}let ve=[];for(let xe=0,he=j.length,pe=he-1,fe=xe+1;xe<he;xe++,pe++,fe++)pe===he&&(pe=0),fe===he&&(fe=0),ve[xe]=J(j[xe],j[pe],j[fe]);let de=[],ye,Ne=ve.concat();for(let xe=0,he=G;xe<he;xe++){let pe=I[xe];ye=[];for(let fe=0,Te=pe.length,be=Te-1,we=fe+1;fe<Te;fe++,be++,we++)be===Te&&(be=0),we===Te&&(we=0),ye[fe]=J(pe[fe],pe[be],pe[we]);de.push(ye),Ne=Ne.concat(ye)}let Ve;if(m===0)Ve=On.triangulateShape(j,I);else{let xe=[],he=[];for(let pe=0;pe<m;pe++){let fe=pe/m,Te=p*Math.cos(fe*Math.PI/2),be=g*Math.sin(fe*Math.PI/2)+y;for(let we=0,q=j.length;we<q;we++){let ce=V(j[we],ve[we],be);Ie(ce.x,ce.y,-Te),fe===0&&xe.push(ce)}for(let we=0,q=G;we<q;we++){let ce=I[we];ye=de[we];let S=[];for(let v=0,B=ce.length;v<B;v++){let Y=V(ce[v],ye[v],be);Ie(Y.x,Y.y,-Te),fe===0&&S.push(Y)}fe===0&&he.push(S)}}Ve=On.triangulateShape(xe,he)}let We=Ve.length,Ze=g+y;for(let xe=0;xe<ue;xe++){let he=d?V(b[xe],Ne[xe],Ze):b[xe];x?(R.copy(A.normals[0]).multiplyScalar(he.x),E.copy(A.binormals[0]).multiplyScalar(he.y),P.copy(_[0]).add(R).add(E),Ie(P.x,P.y,P.z)):Ie(he.x,he.y,0)}for(let xe=1;xe<=h;xe++)for(let he=0;he<ue;he++){let pe=d?V(b[he],Ne[he],Ze):b[he];x?(R.copy(A.normals[xe]).multiplyScalar(pe.x),E.copy(A.binormals[xe]).multiplyScalar(pe.y),P.copy(_[xe]).add(R).add(E),Ie(P.x,P.y,P.z)):Ie(pe.x,pe.y,f/h*xe)}for(let xe=m-1;xe>=0;xe--){let he=xe/m,pe=p*Math.cos(he*Math.PI/2),fe=g*Math.sin(he*Math.PI/2)+y;for(let Te=0,be=j.length;Te<be;Te++){let we=V(j[Te],ve[Te],fe);Ie(we.x,we.y,f+pe)}for(let Te=0,be=I.length;Te<be;Te++){let we=I[Te];ye=de[Te];for(let q=0,ce=we.length;q<ce;q++){let S=V(we[q],ye[q],fe);x?Ie(S.x,S.y+_[h-1].y,_[h-1].x+pe):Ie(S.x,S.y,f+pe)}}}ae(),ge();function ae(){let xe=s.length/3;if(d){let he=0,pe=ue*he;for(let fe=0;fe<We;fe++){let Te=Ve[fe];Re(Te[2]+pe,Te[1]+pe,Te[0]+pe)}he=h+m*2,pe=ue*he;for(let fe=0;fe<We;fe++){let Te=Ve[fe];Re(Te[0]+pe,Te[1]+pe,Te[2]+pe)}}else{for(let he=0;he<We;he++){let pe=Ve[he];Re(pe[2],pe[1],pe[0])}for(let he=0;he<We;he++){let pe=Ve[he];Re(pe[0]+ue*h,pe[1]+ue*h,pe[2]+ue*h)}}n.addGroup(xe,s.length/3-xe,0)}function ge(){let xe=s.length/3,he=0;Se(j,he),he+=j.length;for(let pe=0,fe=I.length;pe<fe;pe++){let Te=I[pe];Se(Te,he),he+=Te.length}n.addGroup(xe,s.length/3-xe,1)}function Se(xe,he){let pe=xe.length;for(;--pe>=0;){let fe=pe,Te=pe-1;Te<0&&(Te=xe.length-1);for(let be=0,we=h+m*2;be<we;be++){let q=ue*be,ce=ue*(be+1),S=he+fe+q,v=he+Te+q,B=he+Te+ce,Y=he+fe+ce;He(S,v,B,Y)}}}function Ie(xe,he,pe){l.push(xe),l.push(he),l.push(pe)}function Re(xe,he,pe){Qe(xe),Qe(he),Qe(pe);let fe=s.length/3,Te=M.generateTopUV(n,s,fe-3,fe-2,fe-1);L(Te[0]),L(Te[1]),L(Te[2])}function He(xe,he,pe,fe){Qe(xe),Qe(he),Qe(fe),Qe(he),Qe(pe),Qe(fe);let Te=s.length/3,be=M.generateSideWallUV(n,s,Te-6,Te-3,Te-2,Te-1);L(be[0]),L(be[1]),L(be[3]),L(be[1]),L(be[2]),L(be[3])}function Qe(xe){s.push(l[xe*3+0]),s.push(l[xe*3+1]),s.push(l[xe*3+2])}function L(xe){r.push(xe.x),r.push(xe.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return Xf(t,n,e)}static fromJSON(e,t){let n=[];for(let r=0,o=e.shapes.length;r<o;r++){let a=t[e.shapes[r]];n.push(a)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new wo[s.type]().fromJSON(s)),new i(n,e.options)}},Wf={generateTopUV:function(i,e,t,n,s){let r=e[t*3],o=e[t*3+1],a=e[n*3],l=e[n*3+1],c=e[s*3],h=e[s*3+1];return[new Pe(r,o),new Pe(a,l),new Pe(c,h)]},generateSideWallUV:function(i,e,t,n,s,r){let o=e[t*3],a=e[t*3+1],l=e[t*3+2],c=e[n*3],h=e[n*3+1],f=e[n*3+2],d=e[s*3],p=e[s*3+1],g=e[s*3+2],y=e[r*3],m=e[r*3+1],u=e[r*3+2];return Math.abs(a-h)<Math.abs(o-c)?[new Pe(o,1-l),new Pe(c,1-f),new Pe(d,1-g),new Pe(y,1-u)]:[new Pe(a,1-l),new Pe(h,1-f),new Pe(p,1-g),new Pe(m,1-u)]}};function Xf(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];t.shapes.push(r.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var ei=class i extends Pt{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,o=t/2,a=Math.floor(n),l=Math.floor(s),c=a+1,h=l+1,f=e/a,d=t/l,p=[],g=[],y=[],m=[];for(let u=0;u<h;u++){let M=u*d-o;for(let _=0;_<c;_++){let x=_*f-r;g.push(x,-M,0),y.push(0,0,1),m.push(_/a),m.push(1-u/l)}}for(let u=0;u<l;u++)for(let M=0;M<a;M++){let _=M+c*u,x=M+c*(u+1),A=M+1+c*(u+1),E=M+1+c*u;p.push(_,x,E),p.push(x,A,E)}this.setIndex(p),this.setAttribute("position",new st(g,3)),this.setAttribute("normal",new st(y,3)),this.setAttribute("uv",new st(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}};var vr=class i extends Pt{constructor(e=new bi([new Pe(0,.5),new Pe(-.5,-.5),new Pe(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};let n=[],s=[],r=[],o=[],a=0,l=0;if(Array.isArray(e)===!1)c(e);else for(let h=0;h<e.length;h++)c(e[h]),this.addGroup(a,l,h),a+=l,l=0;this.setIndex(n),this.setAttribute("position",new st(s,3)),this.setAttribute("normal",new st(r,3)),this.setAttribute("uv",new st(o,2));function c(h){let f=s.length/3,d=h.extractPoints(t),p=d.shape,g=d.holes;On.isClockWise(p)===!1&&(p=p.reverse());for(let m=0,u=g.length;m<u;m++){let M=g[m];On.isClockWise(M)===!0&&(g[m]=M.reverse())}let y=On.triangulateShape(p,g);for(let m=0,u=g.length;m<u;m++){let M=g[m];p=p.concat(M)}for(let m=0,u=p.length;m<u;m++){let M=p[m];s.push(M.x,M.y,0),r.push(0,0,1),o.push(M.x,M.y)}for(let m=0,u=y.length;m<u;m++){let M=y[m],_=M[0]+f,x=M[1]+f,A=M[2]+f;n.push(_,x,A),l+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes;return qf(t,e)}static fromJSON(e,t){let n=[];for(let s=0,r=e.shapes.length;s<r;s++){let o=t[e.shapes[s]];n.push(o)}return new i(n,e.curveSegments)}};function qf(i,e){if(e.shapes=[],Array.isArray(i))for(let t=0,n=i.length;t<n;t++){let s=i[t];e.shapes.push(s.uuid)}else e.shapes.push(i.uuid);return e}var Si=class i extends Pt{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),c=0,h=[],f=new k,d=new k,p=[],g=[],y=[],m=[];for(let u=0;u<=n;u++){let M=[],_=u/n,x=0;u===0&&o===0?x=.5/t:u===n&&l===Math.PI&&(x=-.5/t);for(let A=0;A<=t;A++){let E=A/t;f.x=-e*Math.cos(s+E*r)*Math.sin(o+_*a),f.y=e*Math.cos(o+_*a),f.z=e*Math.sin(s+E*r)*Math.sin(o+_*a),g.push(f.x,f.y,f.z),d.copy(f).normalize(),y.push(d.x,d.y,d.z),m.push(E+x,1-_),M.push(c++)}h.push(M)}for(let u=0;u<n;u++)for(let M=0;M<t;M++){let _=h[u][M+1],x=h[u][M],A=h[u+1][M],E=h[u+1][M+1];(u!==0||o>0)&&p.push(_,x,E),(u!==n-1||l<Math.PI)&&p.push(x,A,E)}this.setIndex(p),this.setAttribute("position",new st(g,3)),this.setAttribute("normal",new st(y,3)),this.setAttribute("uv",new st(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var yr=class i extends Pt{constructor(e=1,t=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);let o=[],a=[],l=[],c=[],h=new k,f=new k,d=new k;for(let p=0;p<=n;p++)for(let g=0;g<=s;g++){let y=g/s*r,m=p/n*Math.PI*2;f.x=(e+t*Math.cos(m))*Math.cos(y),f.y=(e+t*Math.cos(m))*Math.sin(y),f.z=t*Math.sin(m),a.push(f.x,f.y,f.z),h.x=e*Math.cos(y),h.y=e*Math.sin(y),d.subVectors(f,h).normalize(),l.push(d.x,d.y,d.z),c.push(g/s),c.push(p/n)}for(let p=1;p<=n;p++)for(let g=1;g<=s;g++){let y=(s+1)*p+g-1,m=(s+1)*(p-1)+g-1,u=(s+1)*(p-1)+g,M=(s+1)*p+g;o.push(y,m,M),o.push(m,u,M)}this.setIndex(o),this.setAttribute("position",new st(a,3)),this.setAttribute("normal",new st(l,3)),this.setAttribute("uv",new st(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}};var Gi=class i extends Pt{constructor(e=new fr(new k(-1,-1,0),new k(-1,1,0),new k(1,1,0)),t=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:s,closed:r};let o=e.computeFrenetFrames(t,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new k,l=new k,c=new Pe,h=new k,f=[],d=[],p=[],g=[];y(),this.setIndex(g),this.setAttribute("position",new st(f,3)),this.setAttribute("normal",new st(d,3)),this.setAttribute("uv",new st(p,2));function y(){for(let _=0;_<t;_++)m(_);m(r===!1?t:0),M(),u()}function m(_){h=e.getPointAt(_/t,h);let x=o.normals[_],A=o.binormals[_];for(let E=0;E<=s;E++){let R=E/s*Math.PI*2,P=Math.sin(R),w=-Math.cos(R);l.x=w*x.x+P*A.x,l.y=w*x.y+P*A.y,l.z=w*x.z+P*A.z,l.normalize(),d.push(l.x,l.y,l.z),a.x=h.x+n*l.x,a.y=h.y+n*l.y,a.z=h.z+n*l.z,f.push(a.x,a.y,a.z)}}function u(){for(let _=1;_<=t;_++)for(let x=1;x<=s;x++){let A=(s+1)*(_-1)+(x-1),E=(s+1)*_+(x-1),R=(s+1)*_+x,P=(s+1)*(_-1)+x;g.push(A,E,P),g.push(E,R,P)}}function M(){for(let _=0;_<=t;_++)for(let x=0;x<=s;x++)c.x=_/t,c.y=x/s,p.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new i(new wo[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};var Mr=class extends xi{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new ot(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ot(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Yc,this.normalScale=new Pe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Dn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var To=class extends xi{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Eh,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Eo=class extends xi{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function oo(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function Yf(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var Wi=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let o;t:{i:if(!(e<s)){for(let a=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=t[++n],e<s)break e}o=t.length;break t}if(!(e>=r)){let a=t[1];e<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=t[--n-1],e>=r)break e}o=n,n=0;break t}break n}for(;n<o;){let a=n+o>>>1;e<t[a]?o=a:n=a+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let o=0;o!==s;++o)t[o]=n[r+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Co=class extends Wi{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Mc,endingEnd:Mc}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,o=e+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case bc:r=e,a=2*t-n;break;case Sc:r=s.length-2,a=t+s[r]-s[r+1];break;default:r=e,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case bc:o=e,l=2*n-t;break;case Sc:o=1,l=n+s[1]-s[0];break;default:o=e-1,l=t}let c=(n-t)*.5,h=this.valueSize;this._weightPrev=c/(t-a),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=this._offsetPrev,f=this._offsetNext,d=this._weightPrev,p=this._weightNext,g=(n-t)/(s-t),y=g*g,m=y*g,u=-d*m+2*d*y-d*g,M=(1+d)*m+(-1.5-2*d)*y+(-.5+d)*g+1,_=(-1-p)*m+(1.5+p)*y+.5*g,x=p*m-p*y;for(let A=0;A!==a;++A)r[A]=u*o[h+A]+M*o[c+A]+_*o[l+A]+x*o[f+A];return r}},Ro=class extends Wi{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=(n-t)/(s-t),f=1-h;for(let d=0;d!==a;++d)r[d]=o[c+d]*f+o[l+d]*h;return r}},Io=class extends Wi{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},dn=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=oo(t,this.TimeBufferType),this.values=oo(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:oo(e.times,Array),values:oo(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Io(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Ro(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Co(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case Zs:t=this.InterpolantFactoryMethodDiscrete;break;case fo:t=this.InterpolantFactoryMethodLinear;break;case ao:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Zs;case this.InterpolantFactoryMethodLinear:return fo;case this.InterpolantFactoryMethodSmooth:return ao}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e}return this}trim(e,t){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<e;)++r;for(;o!==-1&&n[o]>t;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),e=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),e=!1;break}o=l}if(s!==void 0&&Yf(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===ao,r=e.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=e[a],h=e[a+1];if(c!==h&&(a!==1||c!==e[0]))if(s)l=!0;else{let f=a*n,d=f-n,p=f+n;for(let g=0;g!==n;++g){let y=t[f+g];if(y!==t[d+g]||y!==t[p+g]){l=!0;break}}}if(l){if(a!==o){e[o]=e[a];let f=a*n,d=o*n;for(let p=0;p!==n;++p)t[d+p]=t[f+p]}++o}}if(r>0){e[o]=e[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)t[l+c]=t[a+c];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,s}};dn.prototype.ValueTypeName="";dn.prototype.TimeBufferType=Float32Array;dn.prototype.ValueBufferType=Float32Array;dn.prototype.DefaultInterpolation=fo;var wi=class extends dn{constructor(e,t,n){super(e,t,n)}};wi.prototype.ValueTypeName="bool";wi.prototype.ValueBufferType=Array;wi.prototype.DefaultInterpolation=Zs;wi.prototype.InterpolantFactoryMethodLinear=void 0;wi.prototype.InterpolantFactoryMethodSmooth=void 0;var Po=class extends dn{constructor(e,t,n,s){super(e,t,n,s)}};Po.prototype.ValueTypeName="color";var Lo=class extends dn{constructor(e,t,n,s){super(e,t,n,s)}};Lo.prototype.ValueTypeName="number";var Do=class extends Wi{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-t)/(s-t),c=e*a;for(let h=c+a;c!==h;c+=4)Qn.slerpFlat(r,0,o,c-a,o,c,l);return r}},br=class extends dn{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new Do(this.times,this.values,this.getValueSize(),e)}};br.prototype.ValueTypeName="quaternion";br.prototype.InterpolantFactoryMethodSmooth=void 0;var Ai=class extends dn{constructor(e,t,n){super(e,t,n)}};Ai.prototype.ValueTypeName="string";Ai.prototype.ValueBufferType=Array;Ai.prototype.DefaultInterpolation=Zs;Ai.prototype.InterpolantFactoryMethodLinear=void 0;Ai.prototype.InterpolantFactoryMethodSmooth=void 0;var Uo=class extends dn{constructor(e,t,n,s){super(e,t,n,s)}};Uo.prototype.ValueTypeName="vector";var No=class{constructor(e,t,n){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.abortController=new AbortController,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,f){return c.push(h,f),this},this.removeHandler=function(h){let f=c.indexOf(h);return f!==-1&&c.splice(f,2),this},this.getHandler=function(h){for(let f=0,d=c.length;f<d;f+=2){let p=c[f],g=c[f+1];if(p.global&&(p.lastIndex=0),p.test(h))return g}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},Xh=new No,Fo=class{constructor(e){this.manager=e!==void 0?e:Xh,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};Fo.DEFAULT_MATERIAL_NAME="__DEFAULT";var Sr=class extends Bt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new ot(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},wr=class extends Sr{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Bt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new ot(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},yc=new xt,Jl=new k,jl=new k,Rc=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Pe(512,512),this.mapType=Nn,this.map=null,this.mapPass=null,this.matrix=new xt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ms,this._frameExtents=new Pe(1,1),this._viewportCount=1,this._viewports=[new Et(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;Jl.setFromMatrixPosition(e.matrixWorld),t.position.copy(Jl),jl.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(jl),t.updateMatrixWorld(),yc.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(yc,t.coordinateSystem,t.reversedDepth),t.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(yc)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}};var Ti=class extends nr{constructor(e=-1,t=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,o=n+e,a=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Ic=class extends Rc{constructor(){super(new Ti(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},ws=class extends Sr{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Bt.DEFAULT_UP),this.updateMatrix(),this.target=new Bt,this.shadow=new Ic}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var Oo=class extends nn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}};var Qc="\\[\\]\\.:\\/",Zf=new RegExp("["+Qc+"]","g"),el="[^"+Qc+"]",Jf="[^"+Qc.replace("\\.","")+"]",jf=/((?:WC+[\/:])*)/.source.replace("WC",el),$f=/(WCOD+)?/.source.replace("WCOD",Jf),Kf=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",el),Qf=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",el),ed=new RegExp("^"+jf+$f+Kf+Qf+"$"),td=["material","materials","bones","map"],Pc=class{constructor(e,t,n){let s=n||yt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},yt=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Zf,"")}static parseTrackName(e){let t=ed.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);td.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let l=n(a.children);if(l)return l}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let o=e[s];if(o===void 0){let c=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};yt.Composite=Pc;yt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};yt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};yt.prototype.GetterByBindingType=[yt.prototype._getValue_direct,yt.prototype._getValue_array,yt.prototype._getValue_arrayElement,yt.prototype._getValue_toArray];yt.prototype.SetterByBindingTypeAndVersioning=[[yt.prototype._setValue_direct,yt.prototype._setValue_direct_setNeedsUpdate,yt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[yt.prototype._setValue_array,yt.prototype._setValue_array_setNeedsUpdate,yt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[yt.prototype._setValue_arrayElement,yt.prototype._setValue_arrayElement_setNeedsUpdate,yt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[yt.prototype._setValue_fromArray,yt.prototype._setValue_fromArray_setNeedsUpdate,yt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Qg=new Float32Array(1);function tl(i,e,t,n){let s=nd(n);switch(t){case Gc:return i*e;case Xc:return i*e/s.components*s.byteLength;case Ko:return i*e/s.components*s.byteLength;case qc:return i*e*2/s.components*s.byteLength;case Qo:return i*e*2/s.components*s.byteLength;case Wc:return i*e*3/s.components*s.byteLength;case Sn:return i*e*4/s.components*s.byteLength;case ea:return i*e*4/s.components*s.byteLength;case Er:case Cr:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Rr:case Ir:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case na:case sa:return Math.max(i,16)*Math.max(e,8)/4;case ta:case ia:return Math.max(i,8)*Math.max(e,8)/2;case ra:case oa:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case aa:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case ca:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case la:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case ha:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case ua:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case fa:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case da:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case pa:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case ma:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case ga:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case _a:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case xa:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case va:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case ya:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case Ma:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case ba:case Sa:case wa:return Math.ceil(i/4)*Math.ceil(e/4)*16;case Aa:case Ta:return Math.ceil(i/4)*Math.ceil(e/4)*8;case Ea:case Ca:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function nd(i){switch(i){case Nn:case zc:return{byteLength:1,components:1};case As:case kc:case Ts:return{byteLength:2,components:1};case jo:case $o:return{byteLength:2,components:4};case Ci:case Jo:case kn:return{byteLength:4,components:1};case Vc:case Hc:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");function mu(){let i=null,e=!1,t=null,n=null;function s(r,o){t(r,o),n=i.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function sd(i){let e=new WeakMap;function t(a,l){let c=a.array,h=a.usage,f=c.byteLength,d=i.createBuffer();i.bindBuffer(l,d),i.bufferData(l,c,h),a.onUploadCallback();let p;if(c instanceof Float32Array)p=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)p=i.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?p=i.HALF_FLOAT:p=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)p=i.SHORT;else if(c instanceof Uint32Array)p=i.UNSIGNED_INT;else if(c instanceof Int32Array)p=i.INT;else if(c instanceof Int8Array)p=i.BYTE;else if(c instanceof Uint8Array)p=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)p=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:p,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:f}}function n(a,l,c){let h=l.array,f=l.updateRanges;if(i.bindBuffer(c,a),f.length===0)i.bufferSubData(c,0,h);else{f.sort((p,g)=>p.start-g.start);let d=0;for(let p=1;p<f.length;p++){let g=f[d],y=f[p];y.start<=g.start+g.count+1?g.count=Math.max(g.count,y.start+y.count-g.start):(++d,f[d]=y)}f.length=d+1;for(let p=0,g=f.length;p<g;p++){let y=f[p];i.bufferSubData(c,y.start*h.BYTES_PER_ELEMENT,h,y.start,y.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=e.get(a);l&&(i.deleteBuffer(l.buffer),e.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=e.get(a);(!h||h.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=e.get(a);if(c===void 0)e.set(a,t(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:s,remove:r,update:o}}var rd=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,od=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,ad=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,cd=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,ld=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,hd=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,ud=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,fd=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,dd=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,pd=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,md=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,gd=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,_d=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,xd=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,vd=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,yd=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,Md=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,bd=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Sd=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,wd=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Ad=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Td=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Ed=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,Cd=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,Rd=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,Id=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,Pd=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Ld=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Dd=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Ud=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Nd="gl_FragColor = linearToOutputTexel( gl_FragColor );",Fd=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Od=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,Bd=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,zd=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,kd=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Vd=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,Hd=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Gd=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Wd=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Xd=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,qd=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,Yd=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Zd=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Jd=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,jd=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif`,$d=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,Kd=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Qd=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,ep=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,tp=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,np=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,ip=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		float v = 0.5 / ( gv + gl );
		return saturate(v);
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = material.clearcoatRoughness;
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,sp=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,rp=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,op=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,ap=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,cp=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,lp=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,hp=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,up=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,fp=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,dp=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,pp=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,mp=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,gp=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,_p=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,xp=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,vp=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,yp=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,Mp=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,bp=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,Sp=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,wp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Ap=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Tp=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Ep=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,Cp=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Rp=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Ip=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Pp=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Lp=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Dp=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,Up=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Np=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Fp=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Op=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Bp=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,zp=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,kp=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		float depth = unpackRGBAToDepth( texture2D( depths, uv ) );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			return step( depth, compare );
		#else
			return step( compare, depth );
		#endif
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow( sampler2D shadow, vec2 uv, float compare ) {
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			float hard_shadow = step( distribution.x, compare );
		#else
			float hard_shadow = step( compare, distribution.x );
		#endif
		if ( hard_shadow != 1.0 ) {
			float distance = compare - distribution.x;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,Vp=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,Hp=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,Gp=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,Wp=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Xp=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,qp=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Yp=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,Zp=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Jp=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,jp=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,$p=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,Kp=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,Qp=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,em=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,tm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,nm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,im=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,sm=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,rm=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,om=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,am=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,cm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,lm=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,hm=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,um=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,fm=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,dm=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,pm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,mm=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,gm=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,_m=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,xm=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,vm=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,ym=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Mm=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,bm=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,Sm=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,wm=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,Am=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,Tm=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Em=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Cm=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,Rm=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Im=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Pm=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Lm=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,Dm=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Um=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Nm=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,Fm=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,Om=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,tt={alphahash_fragment:rd,alphahash_pars_fragment:od,alphamap_fragment:ad,alphamap_pars_fragment:cd,alphatest_fragment:ld,alphatest_pars_fragment:hd,aomap_fragment:ud,aomap_pars_fragment:fd,batching_pars_vertex:dd,batching_vertex:pd,begin_vertex:md,beginnormal_vertex:gd,bsdfs:_d,iridescence_fragment:xd,bumpmap_pars_fragment:vd,clipping_planes_fragment:yd,clipping_planes_pars_fragment:Md,clipping_planes_pars_vertex:bd,clipping_planes_vertex:Sd,color_fragment:wd,color_pars_fragment:Ad,color_pars_vertex:Td,color_vertex:Ed,common:Cd,cube_uv_reflection_fragment:Rd,defaultnormal_vertex:Id,displacementmap_pars_vertex:Pd,displacementmap_vertex:Ld,emissivemap_fragment:Dd,emissivemap_pars_fragment:Ud,colorspace_fragment:Nd,colorspace_pars_fragment:Fd,envmap_fragment:Od,envmap_common_pars_fragment:Bd,envmap_pars_fragment:zd,envmap_pars_vertex:kd,envmap_physical_pars_fragment:$d,envmap_vertex:Vd,fog_vertex:Hd,fog_pars_vertex:Gd,fog_fragment:Wd,fog_pars_fragment:Xd,gradientmap_pars_fragment:qd,lightmap_pars_fragment:Yd,lights_lambert_fragment:Zd,lights_lambert_pars_fragment:Jd,lights_pars_begin:jd,lights_toon_fragment:Kd,lights_toon_pars_fragment:Qd,lights_phong_fragment:ep,lights_phong_pars_fragment:tp,lights_physical_fragment:np,lights_physical_pars_fragment:ip,lights_fragment_begin:sp,lights_fragment_maps:rp,lights_fragment_end:op,logdepthbuf_fragment:ap,logdepthbuf_pars_fragment:cp,logdepthbuf_pars_vertex:lp,logdepthbuf_vertex:hp,map_fragment:up,map_pars_fragment:fp,map_particle_fragment:dp,map_particle_pars_fragment:pp,metalnessmap_fragment:mp,metalnessmap_pars_fragment:gp,morphinstance_vertex:_p,morphcolor_vertex:xp,morphnormal_vertex:vp,morphtarget_pars_vertex:yp,morphtarget_vertex:Mp,normal_fragment_begin:bp,normal_fragment_maps:Sp,normal_pars_fragment:wp,normal_pars_vertex:Ap,normal_vertex:Tp,normalmap_pars_fragment:Ep,clearcoat_normal_fragment_begin:Cp,clearcoat_normal_fragment_maps:Rp,clearcoat_pars_fragment:Ip,iridescence_pars_fragment:Pp,opaque_fragment:Lp,packing:Dp,premultiplied_alpha_fragment:Up,project_vertex:Np,dithering_fragment:Fp,dithering_pars_fragment:Op,roughnessmap_fragment:Bp,roughnessmap_pars_fragment:zp,shadowmap_pars_fragment:kp,shadowmap_pars_vertex:Vp,shadowmap_vertex:Hp,shadowmask_pars_fragment:Gp,skinbase_vertex:Wp,skinning_pars_vertex:Xp,skinning_vertex:qp,skinnormal_vertex:Yp,specularmap_fragment:Zp,specularmap_pars_fragment:Jp,tonemapping_fragment:jp,tonemapping_pars_fragment:$p,transmission_fragment:Kp,transmission_pars_fragment:Qp,uv_pars_fragment:em,uv_pars_vertex:tm,uv_vertex:nm,worldpos_vertex:im,background_vert:sm,background_frag:rm,backgroundCube_vert:om,backgroundCube_frag:am,cube_vert:cm,cube_frag:lm,depth_vert:hm,depth_frag:um,distanceRGBA_vert:fm,distanceRGBA_frag:dm,equirect_vert:pm,equirect_frag:mm,linedashed_vert:gm,linedashed_frag:_m,meshbasic_vert:xm,meshbasic_frag:vm,meshlambert_vert:ym,meshlambert_frag:Mm,meshmatcap_vert:bm,meshmatcap_frag:Sm,meshnormal_vert:wm,meshnormal_frag:Am,meshphong_vert:Tm,meshphong_frag:Em,meshphysical_vert:Cm,meshphysical_frag:Rm,meshtoon_vert:Im,meshtoon_frag:Pm,points_vert:Lm,points_frag:Dm,shadow_vert:Um,shadow_frag:Nm,sprite_vert:Fm,sprite_frag:Om},Ue={common:{diffuse:{value:new ot(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ke},alphaMap:{value:null},alphaMapTransform:{value:new Ke},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ke}},envmap:{envMap:{value:null},envMapRotation:{value:new Ke},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ke}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ke}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ke},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ke},normalScale:{value:new Pe(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ke},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ke}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ke}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ke}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ot(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new ot(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ke},alphaTest:{value:0},uvTransform:{value:new Ke}},sprite:{diffuse:{value:new ot(16777215)},opacity:{value:1},center:{value:new Pe(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ke},alphaMap:{value:null},alphaMapTransform:{value:new Ke},alphaTest:{value:0}}},Vn={basic:{uniforms:Zt([Ue.common,Ue.specularmap,Ue.envmap,Ue.aomap,Ue.lightmap,Ue.fog]),vertexShader:tt.meshbasic_vert,fragmentShader:tt.meshbasic_frag},lambert:{uniforms:Zt([Ue.common,Ue.specularmap,Ue.envmap,Ue.aomap,Ue.lightmap,Ue.emissivemap,Ue.bumpmap,Ue.normalmap,Ue.displacementmap,Ue.fog,Ue.lights,{emissive:{value:new ot(0)}}]),vertexShader:tt.meshlambert_vert,fragmentShader:tt.meshlambert_frag},phong:{uniforms:Zt([Ue.common,Ue.specularmap,Ue.envmap,Ue.aomap,Ue.lightmap,Ue.emissivemap,Ue.bumpmap,Ue.normalmap,Ue.displacementmap,Ue.fog,Ue.lights,{emissive:{value:new ot(0)},specular:{value:new ot(1118481)},shininess:{value:30}}]),vertexShader:tt.meshphong_vert,fragmentShader:tt.meshphong_frag},standard:{uniforms:Zt([Ue.common,Ue.envmap,Ue.aomap,Ue.lightmap,Ue.emissivemap,Ue.bumpmap,Ue.normalmap,Ue.displacementmap,Ue.roughnessmap,Ue.metalnessmap,Ue.fog,Ue.lights,{emissive:{value:new ot(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:tt.meshphysical_vert,fragmentShader:tt.meshphysical_frag},toon:{uniforms:Zt([Ue.common,Ue.aomap,Ue.lightmap,Ue.emissivemap,Ue.bumpmap,Ue.normalmap,Ue.displacementmap,Ue.gradientmap,Ue.fog,Ue.lights,{emissive:{value:new ot(0)}}]),vertexShader:tt.meshtoon_vert,fragmentShader:tt.meshtoon_frag},matcap:{uniforms:Zt([Ue.common,Ue.bumpmap,Ue.normalmap,Ue.displacementmap,Ue.fog,{matcap:{value:null}}]),vertexShader:tt.meshmatcap_vert,fragmentShader:tt.meshmatcap_frag},points:{uniforms:Zt([Ue.points,Ue.fog]),vertexShader:tt.points_vert,fragmentShader:tt.points_frag},dashed:{uniforms:Zt([Ue.common,Ue.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:tt.linedashed_vert,fragmentShader:tt.linedashed_frag},depth:{uniforms:Zt([Ue.common,Ue.displacementmap]),vertexShader:tt.depth_vert,fragmentShader:tt.depth_frag},normal:{uniforms:Zt([Ue.common,Ue.bumpmap,Ue.normalmap,Ue.displacementmap,{opacity:{value:1}}]),vertexShader:tt.meshnormal_vert,fragmentShader:tt.meshnormal_frag},sprite:{uniforms:Zt([Ue.sprite,Ue.fog]),vertexShader:tt.sprite_vert,fragmentShader:tt.sprite_frag},background:{uniforms:{uvTransform:{value:new Ke},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:tt.background_vert,fragmentShader:tt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ke}},vertexShader:tt.backgroundCube_vert,fragmentShader:tt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:tt.cube_vert,fragmentShader:tt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:tt.equirect_vert,fragmentShader:tt.equirect_frag},distanceRGBA:{uniforms:Zt([Ue.common,Ue.displacementmap,{referencePosition:{value:new k},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:tt.distanceRGBA_vert,fragmentShader:tt.distanceRGBA_frag},shadow:{uniforms:Zt([Ue.lights,Ue.fog,{color:{value:new ot(0)},opacity:{value:1}}]),vertexShader:tt.shadow_vert,fragmentShader:tt.shadow_frag}};Vn.physical={uniforms:Zt([Vn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ke},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ke},clearcoatNormalScale:{value:new Pe(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ke},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ke},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ke},sheen:{value:0},sheenColor:{value:new ot(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ke},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ke},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ke},transmissionSamplerSize:{value:new Pe},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ke},attenuationDistance:{value:0},attenuationColor:{value:new ot(0)},specularColor:{value:new ot(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ke},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ke},anisotropyVector:{value:new Pe},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ke}}]),vertexShader:tt.meshphysical_vert,fragmentShader:tt.meshphysical_frag};var Ra={r:0,b:0,g:0},Zi=new Dn,Bm=new xt;function zm(i,e,t,n,s,r,o){let a=new ot(0),l=r===!0?0:1,c,h,f=null,d=0,p=null;function g(_){let x=_.isScene===!0?_.background:null;return x&&x.isTexture&&(x=(_.backgroundBlurriness>0?t:e).get(x)),x}function y(_){let x=!1,A=g(_);A===null?u(a,l):A&&A.isColor&&(u(A,1),x=!0);let E=i.xr.getEnvironmentBlendMode();E==="additive"?n.buffers.color.setClear(0,0,0,1,o):E==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||x)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function m(_,x){let A=g(x);A&&(A.isCubeTexture||A.mapping===Ar)?(h===void 0&&(h=new jt(new Mn(1,1,1),new Un({name:"BackgroundCubeMaterial",uniforms:Yi(Vn.backgroundCube.uniforms),vertexShader:Vn.backgroundCube.vertexShader,fragmentShader:Vn.backgroundCube.fragmentShader,side:$t,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(E,R,P){this.matrixWorld.copyPosition(P.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),Zi.copy(x.backgroundRotation),Zi.x*=-1,Zi.y*=-1,Zi.z*=-1,A.isCubeTexture&&A.isRenderTargetTexture===!1&&(Zi.y*=-1,Zi.z*=-1),h.material.uniforms.envMap.value=A,h.material.uniforms.flipEnvMap.value=A.isCubeTexture&&A.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=x.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(Bm.makeRotationFromEuler(Zi)),h.material.toneMapped=ct.getTransfer(A.colorSpace)!==_t,(f!==A||d!==A.version||p!==i.toneMapping)&&(h.material.needsUpdate=!0,f=A,d=A.version,p=i.toneMapping),h.layers.enableAll(),_.unshift(h,h.geometry,h.material,0,0,null)):A&&A.isTexture&&(c===void 0&&(c=new jt(new ei(2,2),new Un({name:"BackgroundMaterial",uniforms:Yi(Vn.background.uniforms),vertexShader:Vn.background.vertexShader,fragmentShader:Vn.background.fragmentShader,side:$n,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=A,c.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,c.material.toneMapped=ct.getTransfer(A.colorSpace)!==_t,A.matrixAutoUpdate===!0&&A.updateMatrix(),c.material.uniforms.uvTransform.value.copy(A.matrix),(f!==A||d!==A.version||p!==i.toneMapping)&&(c.material.needsUpdate=!0,f=A,d=A.version,p=i.toneMapping),c.layers.enableAll(),_.unshift(c,c.geometry,c.material,0,0,null))}function u(_,x){_.getRGB(Ra,$c(i)),n.buffers.color.setClear(Ra.r,Ra.g,Ra.b,x,o)}function M(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(_,x=1){a.set(_),l=x,u(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(_){l=_,u(a,l)},render:y,addToRenderList:m,dispose:M}}function km(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null),r=s,o=!1;function a(b,I,U,z,G){let j=!1,V=f(z,U,I);r!==V&&(r=V,c(r.object)),j=p(b,z,U,G),j&&g(b,z,U,G),G!==null&&e.update(G,i.ELEMENT_ARRAY_BUFFER),(j||o)&&(o=!1,x(b,I,U,z),G!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(G).buffer))}function l(){return i.createVertexArray()}function c(b){return i.bindVertexArray(b)}function h(b){return i.deleteVertexArray(b)}function f(b,I,U){let z=U.wireframe===!0,G=n[b.id];G===void 0&&(G={},n[b.id]=G);let j=G[I.id];j===void 0&&(j={},G[I.id]=j);let V=j[z];return V===void 0&&(V=d(l()),j[z]=V),V}function d(b){let I=[],U=[],z=[];for(let G=0;G<t;G++)I[G]=0,U[G]=0,z[G]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:I,enabledAttributes:U,attributeDivisors:z,object:b,attributes:{},index:null}}function p(b,I,U,z){let G=r.attributes,j=I.attributes,V=0,ue=U.getAttributes();for(let J in ue)if(ue[J].location>=0){let de=G[J],ye=j[J];if(ye===void 0&&(J==="instanceMatrix"&&b.instanceMatrix&&(ye=b.instanceMatrix),J==="instanceColor"&&b.instanceColor&&(ye=b.instanceColor)),de===void 0||de.attribute!==ye||ye&&de.data!==ye.data)return!0;V++}return r.attributesNum!==V||r.index!==z}function g(b,I,U,z){let G={},j=I.attributes,V=0,ue=U.getAttributes();for(let J in ue)if(ue[J].location>=0){let de=j[J];de===void 0&&(J==="instanceMatrix"&&b.instanceMatrix&&(de=b.instanceMatrix),J==="instanceColor"&&b.instanceColor&&(de=b.instanceColor));let ye={};ye.attribute=de,de&&de.data&&(ye.data=de.data),G[J]=ye,V++}r.attributes=G,r.attributesNum=V,r.index=z}function y(){let b=r.newAttributes;for(let I=0,U=b.length;I<U;I++)b[I]=0}function m(b){u(b,0)}function u(b,I){let U=r.newAttributes,z=r.enabledAttributes,G=r.attributeDivisors;U[b]=1,z[b]===0&&(i.enableVertexAttribArray(b),z[b]=1),G[b]!==I&&(i.vertexAttribDivisor(b,I),G[b]=I)}function M(){let b=r.newAttributes,I=r.enabledAttributes;for(let U=0,z=I.length;U<z;U++)I[U]!==b[U]&&(i.disableVertexAttribArray(U),I[U]=0)}function _(b,I,U,z,G,j,V){V===!0?i.vertexAttribIPointer(b,I,U,G,j):i.vertexAttribPointer(b,I,U,z,G,j)}function x(b,I,U,z){y();let G=z.attributes,j=U.getAttributes(),V=I.defaultAttributeValues;for(let ue in j){let J=j[ue];if(J.location>=0){let ve=G[ue];if(ve===void 0&&(ue==="instanceMatrix"&&b.instanceMatrix&&(ve=b.instanceMatrix),ue==="instanceColor"&&b.instanceColor&&(ve=b.instanceColor)),ve!==void 0){let de=ve.normalized,ye=ve.itemSize,Ne=e.get(ve);if(Ne===void 0)continue;let Ve=Ne.buffer,We=Ne.type,Ze=Ne.bytesPerElement,ae=We===i.INT||We===i.UNSIGNED_INT||ve.gpuType===Jo;if(ve.isInterleavedBufferAttribute){let ge=ve.data,Se=ge.stride,Ie=ve.offset;if(ge.isInstancedInterleavedBuffer){for(let Re=0;Re<J.locationSize;Re++)u(J.location+Re,ge.meshPerAttribute);b.isInstancedMesh!==!0&&z._maxInstanceCount===void 0&&(z._maxInstanceCount=ge.meshPerAttribute*ge.count)}else for(let Re=0;Re<J.locationSize;Re++)m(J.location+Re);i.bindBuffer(i.ARRAY_BUFFER,Ve);for(let Re=0;Re<J.locationSize;Re++)_(J.location+Re,ye/J.locationSize,We,de,Se*Ze,(Ie+ye/J.locationSize*Re)*Ze,ae)}else{if(ve.isInstancedBufferAttribute){for(let ge=0;ge<J.locationSize;ge++)u(J.location+ge,ve.meshPerAttribute);b.isInstancedMesh!==!0&&z._maxInstanceCount===void 0&&(z._maxInstanceCount=ve.meshPerAttribute*ve.count)}else for(let ge=0;ge<J.locationSize;ge++)m(J.location+ge);i.bindBuffer(i.ARRAY_BUFFER,Ve);for(let ge=0;ge<J.locationSize;ge++)_(J.location+ge,ye/J.locationSize,We,de,ye*Ze,ye/J.locationSize*ge*Ze,ae)}}else if(V!==void 0){let de=V[ue];if(de!==void 0)switch(de.length){case 2:i.vertexAttrib2fv(J.location,de);break;case 3:i.vertexAttrib3fv(J.location,de);break;case 4:i.vertexAttrib4fv(J.location,de);break;default:i.vertexAttrib1fv(J.location,de)}}}}M()}function A(){P();for(let b in n){let I=n[b];for(let U in I){let z=I[U];for(let G in z)h(z[G].object),delete z[G];delete I[U]}delete n[b]}}function E(b){if(n[b.id]===void 0)return;let I=n[b.id];for(let U in I){let z=I[U];for(let G in z)h(z[G].object),delete z[G];delete I[U]}delete n[b.id]}function R(b){for(let I in n){let U=n[I];if(U[b.id]===void 0)continue;let z=U[b.id];for(let G in z)h(z[G].object),delete z[G];delete U[b.id]}}function P(){w(),o=!0,r!==s&&(r=s,c(r.object))}function w(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:P,resetDefaultState:w,dispose:A,releaseStatesOfGeometry:E,releaseStatesOfProgram:R,initAttributes:y,enableAttribute:m,disableUnusedAttributes:M}}function Vm(i,e,t){let n;function s(c){n=c}function r(c,h){i.drawArrays(n,c,h),t.update(h,n,1)}function o(c,h,f){f!==0&&(i.drawArraysInstanced(n,c,h,f),t.update(h,n,f))}function a(c,h,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,h,0,f);let p=0;for(let g=0;g<f;g++)p+=h[g];t.update(p,n,1)}function l(c,h,f,d){if(f===0)return;let p=e.get("WEBGL_multi_draw");if(p===null)for(let g=0;g<c.length;g++)o(c[g],h[g],d[g]);else{p.multiDrawArraysInstancedWEBGL(n,c,0,h,0,d,0,f);let g=0;for(let y=0;y<f;y++)g+=h[y]*d[y];t.update(g,n,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function Hm(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let R=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(R.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(R){return!(R!==Sn&&n.convert(R)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(R){let P=R===Ts&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(R!==Nn&&n.convert(R)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&R!==kn&&!P)}function l(R){if(R==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";R="mediump"}return R==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let f=t.logarithmicDepthBuffer===!0,d=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),p=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),y=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),u=i.getParameter(i.MAX_VERTEX_ATTRIBS),M=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),_=i.getParameter(i.MAX_VARYING_VECTORS),x=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),A=g>0,E=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:f,reversedDepthBuffer:d,maxTextures:p,maxVertexTextures:g,maxTextureSize:y,maxCubemapSize:m,maxAttributes:u,maxVertexUniforms:M,maxVaryings:_,maxFragmentUniforms:x,vertexTextures:A,maxSamples:E}}function Gm(i){let e=this,t=null,n=0,s=!1,r=!1,o=new Fn,a=new Ke,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,d){let p=f.length!==0||d||n!==0||s;return s=d,n=f.length,p},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,d){t=h(f,d,0)},this.setState=function(f,d,p){let g=f.clippingPlanes,y=f.clipIntersection,m=f.clipShadows,u=i.get(f);if(!s||g===null||g.length===0||r&&!m)r?h(null):c();else{let M=r?0:n,_=M*4,x=u.clippingState||null;l.value=x,x=h(g,d,_,p);for(let A=0;A!==_;++A)x[A]=t[A];u.clippingState=x,this.numIntersection=y?this.numPlanes:0,this.numPlanes+=M}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(f,d,p,g){let y=f!==null?f.length:0,m=null;if(y!==0){if(m=l.value,g!==!0||m===null){let u=p+y*4,M=d.matrixWorldInverse;a.getNormalMatrix(M),(m===null||m.length<u)&&(m=new Float32Array(u));for(let _=0,x=p;_!==y;++_,x+=4)o.copy(f[_]).applyMatrix4(M,a),o.normal.toArray(m,x),m[x+3]=o.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=y,e.numIntersection=0,m}}function Wm(i){let e=new WeakMap;function t(o,a){return a===qo?o.mapping=Xi:a===Yo&&(o.mapping=qi),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===qo||a===Yo)if(e.has(o)){let l=e.get(o).texture;return t(l,o.mapping)}else{let l=o.image;if(l&&l.height>0){let c=new yo(l.height);return c.fromEquirectangularTexture(i,o),e.set(o,c),o.addEventListener("dispose",s),t(c.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let l=e.get(a);l!==void 0&&(e.delete(a),l.dispose())}function r(){e=new WeakMap}return{get:n,dispose:r}}var Ps=4,qh=[.125,.215,.35,.446,.526,.582],$i=20,nl=new Ti,Yh=new ot,il=null,sl=0,rl=0,ol=!1,ji=(1+Math.sqrt(5))/2,Is=1/ji,Zh=[new k(-ji,Is,0),new k(ji,Is,0),new k(-Is,0,ji),new k(Is,0,ji),new k(0,ji,-Is),new k(0,ji,Is),new k(-1,1,-1),new k(1,1,-1),new k(-1,1,1),new k(1,1,1)],Xm=new k,La=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,s=100,r={}){let{size:o=256,position:a=Xm}=r;il=this._renderer.getRenderTarget(),sl=this._renderer.getActiveCubeFace(),rl=this._renderer.getActiveMipmapLevel(),ol=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(e,n,s,l,a),t>0&&this._blur(l,0,0,t),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=$h(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=jh(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(il,sl,rl),this._renderer.xr.enabled=ol,e.scissorTest=!1,Ia(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Xi||e.mapping===qi?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),il=this._renderer.getRenderTarget(),sl=this._renderer.getActiveCubeFace(),rl=this._renderer.getActiveMipmapLevel(),ol=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:Ln,minFilter:Ln,generateMipmaps:!1,type:Ts,format:Sn,colorSpace:ki,depthBuffer:!1},s=Jh(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Jh(e,t,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=qm(r)),this._blurMaterial=Ym(r,e,t)}return s}_compileMaterial(e){let t=new jt(this._lodPlanes[0],e);this._renderer.compile(t,nl)}_sceneToCubeUV(e,t,n,s,r){let l=new nn(90,1,t,n),c=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],f=this._renderer,d=f.autoClear,p=f.toneMapping;f.getClearColor(Yh),f.toneMapping=ni,f.autoClear=!1,f.state.buffers.depth.getReversed()&&(f.setRenderTarget(s),f.clearDepth(),f.setRenderTarget(null));let y=new Vi({name:"PMREM.Background",side:$t,depthWrite:!1,depthTest:!1}),m=new jt(new Mn,y),u=!1,M=e.background;M?M.isColor&&(y.color.copy(M),e.background=null,u=!0):(y.color.copy(Yh),u=!0);for(let _=0;_<6;_++){let x=_%3;x===0?(l.up.set(0,c[_],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x+h[_],r.y,r.z)):x===1?(l.up.set(0,0,c[_]),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y+h[_],r.z)):(l.up.set(0,c[_],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y,r.z+h[_]));let A=this._cubeSize;Ia(s,x*A,_>2?A:0,A,A),f.setRenderTarget(s),u&&f.render(m,l),f.render(e,l)}m.geometry.dispose(),m.material.dispose(),f.toneMapping=p,f.autoClear=d,e.background=M}_textureToCubeUV(e,t){let n=this._renderer,s=e.mapping===Xi||e.mapping===qi;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=$h()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=jh());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new jt(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=e;let l=this._cubeSize;Ia(t,0,0,3*l,2*l),n.setRenderTarget(t),n.render(o,nl)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=Zh[(s-r-1)%Zh.length];this._blur(e,r-1,r,o,a)}t.autoClear=n}_blur(e,t,n,s,r){let o=this._pingPongRenderTarget;this._halfBlur(e,o,t,n,s,"latitudinal",r),this._halfBlur(o,e,n,n,s,"longitudinal",r)}_halfBlur(e,t,n,s,r,o,a){let l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,f=new jt(this._lodPlanes[s],c),d=c.uniforms,p=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*p):2*Math.PI/(2*$i-1),y=r/g,m=isFinite(r)?1+Math.floor(h*y):$i;m>$i&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${$i}`);let u=[],M=0;for(let R=0;R<$i;++R){let P=R/y,w=Math.exp(-P*P/2);u.push(w),R===0?M+=w:R<m&&(M+=2*w)}for(let R=0;R<u.length;R++)u[R]=u[R]/M;d.envMap.value=e.texture,d.samples.value=m,d.weights.value=u,d.latitudinal.value=o==="latitudinal",a&&(d.poleAxis.value=a);let{_lodMax:_}=this;d.dTheta.value=g,d.mipInt.value=_-n;let x=this._sizeLods[s],A=3*x*(s>_-Ps?s-_+Ps:0),E=4*(this._cubeSize-x);Ia(t,A,E,3*x,2*x),l.setRenderTarget(t),l.render(f,nl)}};function qm(i){let e=[],t=[],n=[],s=i,r=i-Ps+1+qh.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);t.push(a);let l=1/a;o>i-Ps?l=qh[o-i+Ps-1]:o===0&&(l=0),n.push(l);let c=1/(a-2),h=-c,f=1+c,d=[h,h,f,h,f,f,h,h,f,f,h,f],p=6,g=6,y=3,m=2,u=1,M=new Float32Array(y*g*p),_=new Float32Array(m*g*p),x=new Float32Array(u*g*p);for(let E=0;E<p;E++){let R=E%3*2/3-1,P=E>2?0:-1,w=[R,P,0,R+2/3,P,0,R+2/3,P+1,0,R,P,0,R+2/3,P+1,0,R,P+1,0];M.set(w,y*g*E),_.set(d,m*g*E);let b=[E,E,E,E,E,E];x.set(b,u*g*E)}let A=new Pt;A.setAttribute("position",new un(M,y)),A.setAttribute("uv",new un(_,m)),A.setAttribute("faceIndex",new un(x,u)),e.push(A),s>Ps&&s--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function Jh(i,e,t){let n=new Bn(i,e,t);return n.texture.mapping=Ar,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Ia(i,e,t,n,s){i.viewport.set(e,t,n,s),i.scissor.set(e,t,n,s)}function Ym(i,e,t){let n=new Float32Array($i),s=new k(0,1,0);return new Un({name:"SphericalGaussianBlur",defines:{n:$i,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:gl(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:ti,depthTest:!1,depthWrite:!1})}function jh(){return new Un({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:gl(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:ti,depthTest:!1,depthWrite:!1})}function $h(){return new Un({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:gl(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:ti,depthTest:!1,depthWrite:!1})}function gl(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function Zm(i){let e=new WeakMap,t=null;function n(a){if(a&&a.isTexture){let l=a.mapping,c=l===qo||l===Yo,h=l===Xi||l===qi;if(c||h){let f=e.get(a),d=f!==void 0?f.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==d)return t===null&&(t=new La(i)),f=c?t.fromEquirectangular(a,f):t.fromCubemap(a,f),f.texture.pmremVersion=a.pmremVersion,e.set(a,f),f.texture;if(f!==void 0)return f.texture;{let p=a.image;return c&&p&&p.height>0||h&&p&&s(p)?(t===null&&(t=new La(i)),f=c?t.fromEquirectangular(a):t.fromCubemap(a),f.texture.pmremVersion=a.pmremVersion,e.set(a,f),a.addEventListener("dispose",r),f.texture):null}}}return a}function s(a){let l=0,c=6;for(let h=0;h<c;h++)a[h]!==void 0&&l++;return l===c}function r(a){let l=a.target;l.removeEventListener("dispose",r);let c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:o}}function Jm(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&_s("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function jm(i,e,t,n){let s={},r=new WeakMap;function o(f){let d=f.target;d.index!==null&&e.remove(d.index);for(let g in d.attributes)e.remove(d.attributes[g]);d.removeEventListener("dispose",o),delete s[d.id];let p=r.get(d);p&&(e.remove(p),r.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,t.memory.geometries--}function a(f,d){return s[d.id]===!0||(d.addEventListener("dispose",o),s[d.id]=!0,t.memory.geometries++),d}function l(f){let d=f.attributes;for(let p in d)e.update(d[p],i.ARRAY_BUFFER)}function c(f){let d=[],p=f.index,g=f.attributes.position,y=0;if(p!==null){let M=p.array;y=p.version;for(let _=0,x=M.length;_<x;_+=3){let A=M[_+0],E=M[_+1],R=M[_+2];d.push(A,E,E,R,R,A)}}else if(g!==void 0){let M=g.array;y=g.version;for(let _=0,x=M.length/3-1;_<x;_+=3){let A=_+0,E=_+1,R=_+2;d.push(A,E,E,R,R,A)}}else return;let m=new(jc(d)?tr:er)(d,1);m.version=y;let u=r.get(f);u&&e.remove(u),r.set(f,m)}function h(f){let d=r.get(f);if(d){let p=f.index;p!==null&&d.version<p.version&&c(f)}else c(f);return r.get(f)}return{get:a,update:l,getWireframeAttribute:h}}function $m(i,e,t){let n;function s(d){n=d}let r,o;function a(d){r=d.type,o=d.bytesPerElement}function l(d,p){i.drawElements(n,p,r,d*o),t.update(p,n,1)}function c(d,p,g){g!==0&&(i.drawElementsInstanced(n,p,r,d*o,g),t.update(p,n,g))}function h(d,p,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,p,0,r,d,0,g);let m=0;for(let u=0;u<g;u++)m+=p[u];t.update(m,n,1)}function f(d,p,g,y){if(g===0)return;let m=e.get("WEBGL_multi_draw");if(m===null)for(let u=0;u<d.length;u++)c(d[u]/o,p[u],y[u]);else{m.multiDrawElementsInstancedWEBGL(n,p,0,r,d,0,y,0,g);let u=0;for(let M=0;M<g;M++)u+=p[M]*y[M];t.update(u,n,1)}}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=f}function Km(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(t.calls++,o){case i.TRIANGLES:t.triangles+=a*(r/3);break;case i.LINES:t.lines+=a*(r/2);break;case i.LINE_STRIP:t.lines+=a*(r-1);break;case i.LINE_LOOP:t.lines+=a*r;break;case i.POINTS:t.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function Qm(i,e,t){let n=new WeakMap,s=new Et;function r(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,f=h!==void 0?h.length:0,d=n.get(a);if(d===void 0||d.count!==f){let w=function(){R.dispose(),n.delete(a),a.removeEventListener("dispose",w)};d!==void 0&&d.texture.dispose();let p=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,y=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],u=a.morphAttributes.normal||[],M=a.morphAttributes.color||[],_=0;p===!0&&(_=1),g===!0&&(_=2),y===!0&&(_=3);let x=a.attributes.position.count*_,A=1;x>e.maxTextureSize&&(A=Math.ceil(x/e.maxTextureSize),x=e.maxTextureSize);let E=new Float32Array(x*A*4*f),R=new Ks(E,x,A,f);R.type=kn,R.needsUpdate=!0;let P=_*4;for(let b=0;b<f;b++){let I=m[b],U=u[b],z=M[b],G=x*A*4*b;for(let j=0;j<I.count;j++){let V=j*P;p===!0&&(s.fromBufferAttribute(I,j),E[G+V+0]=s.x,E[G+V+1]=s.y,E[G+V+2]=s.z,E[G+V+3]=0),g===!0&&(s.fromBufferAttribute(U,j),E[G+V+4]=s.x,E[G+V+5]=s.y,E[G+V+6]=s.z,E[G+V+7]=0),y===!0&&(s.fromBufferAttribute(z,j),E[G+V+8]=s.x,E[G+V+9]=s.y,E[G+V+10]=s.z,E[G+V+11]=z.itemSize===4?s.w:1)}}d={count:f,texture:R,size:new Pe(x,A)},n.set(a,d),a.addEventListener("dispose",w)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,t);else{let p=0;for(let y=0;y<c.length;y++)p+=c[y];let g=a.morphTargetsRelative?1:1-p;l.getUniforms().setValue(i,"morphTargetBaseInfluence",g),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",d.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:r}}function e0(i,e,t,n){let s=new WeakMap;function r(l){let c=n.render.frame,h=l.geometry,f=e.get(l,h);if(s.get(f)!==c&&(e.update(f),s.set(f,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),s.get(l)!==c&&(t.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,i.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){let d=l.skeleton;s.get(d)!==c&&(d.update(),s.set(d,c))}return f}function o(){s=new WeakMap}function a(l){let c=l.target;c.removeEventListener("dispose",a),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:r,dispose:o}}var gu=new sn,Kh=new ar(1,1),_u=new Ks,xu=new _o,vu=new ir,Qh=[],eu=[],tu=new Float32Array(16),nu=new Float32Array(9),iu=new Float32Array(4);function Ds(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=Qh[s];if(r===void 0&&(r=new Float32Array(s),Qh[s]=r),e!==0){n.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,i[o].toArray(r,a)}return r}function zt(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function kt(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function Ua(i,e){let t=eu[e];t===void 0&&(t=new Int32Array(e),eu[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function t0(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function n0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(zt(t,e))return;i.uniform2fv(this.addr,e),kt(t,e)}}function i0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(zt(t,e))return;i.uniform3fv(this.addr,e),kt(t,e)}}function s0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(zt(t,e))return;i.uniform4fv(this.addr,e),kt(t,e)}}function r0(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(zt(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),kt(t,e)}else{if(zt(t,n))return;iu.set(n),i.uniformMatrix2fv(this.addr,!1,iu),kt(t,n)}}function o0(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(zt(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),kt(t,e)}else{if(zt(t,n))return;nu.set(n),i.uniformMatrix3fv(this.addr,!1,nu),kt(t,n)}}function a0(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(zt(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),kt(t,e)}else{if(zt(t,n))return;tu.set(n),i.uniformMatrix4fv(this.addr,!1,tu),kt(t,n)}}function c0(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function l0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(zt(t,e))return;i.uniform2iv(this.addr,e),kt(t,e)}}function h0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(zt(t,e))return;i.uniform3iv(this.addr,e),kt(t,e)}}function u0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(zt(t,e))return;i.uniform4iv(this.addr,e),kt(t,e)}}function f0(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function d0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(zt(t,e))return;i.uniform2uiv(this.addr,e),kt(t,e)}}function p0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(zt(t,e))return;i.uniform3uiv(this.addr,e),kt(t,e)}}function m0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(zt(t,e))return;i.uniform4uiv(this.addr,e),kt(t,e)}}function g0(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(Kh.compareFunction=Zc,r=Kh):r=gu,t.setTexture2D(e||r,s)}function _0(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||xu,s)}function x0(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTextureCube(e||vu,s)}function v0(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||_u,s)}function y0(i){switch(i){case 5126:return t0;case 35664:return n0;case 35665:return i0;case 35666:return s0;case 35674:return r0;case 35675:return o0;case 35676:return a0;case 5124:case 35670:return c0;case 35667:case 35671:return l0;case 35668:case 35672:return h0;case 35669:case 35673:return u0;case 5125:return f0;case 36294:return d0;case 36295:return p0;case 36296:return m0;case 35678:case 36198:case 36298:case 36306:case 35682:return g0;case 35679:case 36299:case 36307:return _0;case 35680:case 36300:case 36308:case 36293:return x0;case 36289:case 36303:case 36311:case 36292:return v0}}function M0(i,e){i.uniform1fv(this.addr,e)}function b0(i,e){let t=Ds(e,this.size,2);i.uniform2fv(this.addr,t)}function S0(i,e){let t=Ds(e,this.size,3);i.uniform3fv(this.addr,t)}function w0(i,e){let t=Ds(e,this.size,4);i.uniform4fv(this.addr,t)}function A0(i,e){let t=Ds(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function T0(i,e){let t=Ds(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function E0(i,e){let t=Ds(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function C0(i,e){i.uniform1iv(this.addr,e)}function R0(i,e){i.uniform2iv(this.addr,e)}function I0(i,e){i.uniform3iv(this.addr,e)}function P0(i,e){i.uniform4iv(this.addr,e)}function L0(i,e){i.uniform1uiv(this.addr,e)}function D0(i,e){i.uniform2uiv(this.addr,e)}function U0(i,e){i.uniform3uiv(this.addr,e)}function N0(i,e){i.uniform4uiv(this.addr,e)}function F0(i,e,t){let n=this.cache,s=e.length,r=Ua(t,s);zt(n,r)||(i.uniform1iv(this.addr,r),kt(n,r));for(let o=0;o!==s;++o)t.setTexture2D(e[o]||gu,r[o])}function O0(i,e,t){let n=this.cache,s=e.length,r=Ua(t,s);zt(n,r)||(i.uniform1iv(this.addr,r),kt(n,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||xu,r[o])}function B0(i,e,t){let n=this.cache,s=e.length,r=Ua(t,s);zt(n,r)||(i.uniform1iv(this.addr,r),kt(n,r));for(let o=0;o!==s;++o)t.setTextureCube(e[o]||vu,r[o])}function z0(i,e,t){let n=this.cache,s=e.length,r=Ua(t,s);zt(n,r)||(i.uniform1iv(this.addr,r),kt(n,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||_u,r[o])}function k0(i){switch(i){case 5126:return M0;case 35664:return b0;case 35665:return S0;case 35666:return w0;case 35674:return A0;case 35675:return T0;case 35676:return E0;case 5124:case 35670:return C0;case 35667:case 35671:return R0;case 35668:case 35672:return I0;case 35669:case 35673:return P0;case 5125:return L0;case 36294:return D0;case 36295:return U0;case 36296:return N0;case 35678:case 36198:case 36298:case 36306:case 35682:return F0;case 35679:case 36299:case 36307:return O0;case 35680:case 36300:case 36308:case 36293:return B0;case 36289:case 36303:case 36311:case 36292:return z0}}var cl=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=y0(t.type)}},ll=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=k0(t.type)}},hl=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(e,t[a.id],n)}}},al=/(\w+)(\])?(\[|\.)?/g;function su(i,e){i.seq.push(e),i.map[e.id]=e}function V0(i,e,t){let n=i.name,s=n.length;for(al.lastIndex=0;;){let r=al.exec(n),o=al.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){su(t,c===void 0?new cl(a,i,e):new ll(a,i,e));break}else{let f=t.map[a];f===void 0&&(f=new hl(a),su(t,f)),t=f}}}var Ls=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=e.getActiveUniform(t,s),o=e.getUniformLocation(t,r.name);V0(r,o,this)}}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,o=t.length;r!==o;++r){let a=t[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let o=e[s];o.id in t&&n.push(o)}return n}};function ru(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var H0=37297,G0=0;function W0(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}var ou=new Ke;function X0(i){ct._getMatrix(ou,ct.workingColorSpace,i);let e=`mat3( ${ou.elements.map(t=>t.toFixed(4))} )`;switch(ct.getTransfer(i)){case Js:return[e,"LinearTransferOETF"];case _t:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function au(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+W0(i.getShaderSource(e),a)}else return r}function q0(i,e){let t=X0(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function Y0(i,e){let t;switch(e){case vh:t="Linear";break;case yh:t="Reinhard";break;case Mh:t="Cineon";break;case bh:t="ACESFilmic";break;case wh:t="AgX";break;case Ah:t="Neutral";break;case Sh:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Pa=new k;function Z0(){ct.getLuminanceCoefficients(Pa);let i=Pa.x.toFixed(4),e=Pa.y.toFixed(4),t=Pa.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function J0(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Pr).join(`
`)}function j0(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function $0(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:i.getAttribLocation(e,o),locationSize:a}}return t}function Pr(i){return i!==""}function cu(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function lu(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var K0=/^[ \t]*#include +<([\w\d./]+)>/gm;function ul(i){return i.replace(K0,eg)}var Q0=new Map;function eg(i,e){let t=tt[e];if(t===void 0){let n=Q0.get(e);if(n!==void 0)t=tt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return ul(t)}var tg=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function hu(i){return i.replace(tg,ng)}function ng(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function uu(i){let e=`precision ${i.precision} float;
	precision ${i.precision} int;
	precision ${i.precision} sampler2D;
	precision ${i.precision} samplerCube;
	precision ${i.precision} sampler3D;
	precision ${i.precision} sampler2DArray;
	precision ${i.precision} sampler2DShadow;
	precision ${i.precision} samplerCubeShadow;
	precision ${i.precision} sampler2DArrayShadow;
	precision ${i.precision} isampler2D;
	precision ${i.precision} isampler3D;
	precision ${i.precision} isamplerCube;
	precision ${i.precision} isampler2DArray;
	precision ${i.precision} usampler2D;
	precision ${i.precision} usampler3D;
	precision ${i.precision} usamplerCube;
	precision ${i.precision} usampler2DArray;
	`;return i.precision==="highp"?e+=`
#define HIGH_PRECISION`:i.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function ig(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===Dc?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===Bo?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===zn&&(e="SHADOWMAP_TYPE_VSM"),e}function sg(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Xi:case qi:e="ENVMAP_TYPE_CUBE";break;case Ar:e="ENVMAP_TYPE_CUBE_UV";break}return e}function rg(i){let e="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case qi:e="ENVMAP_MODE_REFRACTION";break}return e}function og(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Oc:e="ENVMAP_BLENDING_MULTIPLY";break;case _h:e="ENVMAP_BLENDING_MIX";break;case xh:e="ENVMAP_BLENDING_ADD";break}return e}function ag(i){let e=i.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function cg(i,e,t,n){let s=i.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,l=ig(t),c=sg(t),h=rg(t),f=og(t),d=ag(t),p=J0(t),g=j0(r),y=s.createProgram(),m,u,M=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Pr).join(`
`),m.length>0&&(m+=`
`),u=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Pr).join(`
`),u.length>0&&(u+=`
`)):(m=[uu(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Pr).join(`
`),u=[uu(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+f:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==ni?"#define TONE_MAPPING":"",t.toneMapping!==ni?tt.tonemapping_pars_fragment:"",t.toneMapping!==ni?Y0("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",tt.colorspace_pars_fragment,q0("linearToOutputTexel",t.outputColorSpace),Z0(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Pr).join(`
`)),o=ul(o),o=cu(o,t),o=lu(o,t),a=ul(a),a=cu(a,t),a=lu(a,t),o=hu(o),a=hu(a),t.isRawShaderMaterial!==!0&&(M=`#version 300 es
`,m=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,u=["#define varying in",t.glslVersion===Jc?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Jc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+u);let _=M+m+o,x=M+u+a,A=ru(s,s.VERTEX_SHADER,_),E=ru(s,s.FRAGMENT_SHADER,x);s.attachShader(y,A),s.attachShader(y,E),t.index0AttributeName!==void 0?s.bindAttribLocation(y,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(y,0,"position"),s.linkProgram(y);function R(I){if(i.debug.checkShaderErrors){let U=s.getProgramInfoLog(y)||"",z=s.getShaderInfoLog(A)||"",G=s.getShaderInfoLog(E)||"",j=U.trim(),V=z.trim(),ue=G.trim(),J=!0,ve=!0;if(s.getProgramParameter(y,s.LINK_STATUS)===!1)if(J=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,y,A,E);else{let de=au(s,A,"vertex"),ye=au(s,E,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(y,s.VALIDATE_STATUS)+`

Material Name: `+I.name+`
Material Type: `+I.type+`

Program Info Log: `+j+`
`+de+`
`+ye)}else j!==""?console.warn("THREE.WebGLProgram: Program Info Log:",j):(V===""||ue==="")&&(ve=!1);ve&&(I.diagnostics={runnable:J,programLog:j,vertexShader:{log:V,prefix:m},fragmentShader:{log:ue,prefix:u}})}s.deleteShader(A),s.deleteShader(E),P=new Ls(s,y),w=$0(s,y)}let P;this.getUniforms=function(){return P===void 0&&R(this),P};let w;this.getAttributes=function(){return w===void 0&&R(this),w};let b=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return b===!1&&(b=s.getProgramParameter(y,H0)),b},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(y),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=G0++,this.cacheKey=e,this.usedTimes=1,this.program=y,this.vertexShader=A,this.fragmentShader=E,this}var lg=0,fl=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(e);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new dl(e),t.set(e,n)),n}},dl=class{constructor(e){this.id=lg++,this.code=e,this.usedTimes=0}};function hg(i,e,t,n,s,r,o){let a=new Qs,l=new fl,c=new Set,h=[],f=s.logarithmicDepthBuffer,d=s.vertexTextures,p=s.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function y(w){return c.add(w),w===0?"uv":`uv${w}`}function m(w,b,I,U,z){let G=U.fog,j=z.geometry,V=w.isMeshStandardMaterial?U.environment:null,ue=(w.isMeshStandardMaterial?t:e).get(w.envMap||V),J=ue&&ue.mapping===Ar?ue.image.height:null,ve=g[w.type];w.precision!==null&&(p=s.getMaxPrecision(w.precision),p!==w.precision&&console.warn("THREE.WebGLProgram.getParameters:",w.precision,"not supported, using",p,"instead."));let de=j.morphAttributes.position||j.morphAttributes.normal||j.morphAttributes.color,ye=de!==void 0?de.length:0,Ne=0;j.morphAttributes.position!==void 0&&(Ne=1),j.morphAttributes.normal!==void 0&&(Ne=2),j.morphAttributes.color!==void 0&&(Ne=3);let Ve,We,Ze,ae;if(ve){let Be=Vn[ve];Ve=Be.vertexShader,We=Be.fragmentShader}else Ve=w.vertexShader,We=w.fragmentShader,l.update(w),Ze=l.getVertexShaderID(w),ae=l.getFragmentShaderID(w);let ge=i.getRenderTarget(),Se=i.state.buffers.depth.getReversed(),Ie=z.isInstancedMesh===!0,Re=z.isBatchedMesh===!0,He=!!w.map,Qe=!!w.matcap,L=!!ue,xe=!!w.aoMap,he=!!w.lightMap,pe=!!w.bumpMap,fe=!!w.normalMap,Te=!!w.displacementMap,be=!!w.emissiveMap,we=!!w.metalnessMap,q=!!w.roughnessMap,ce=w.anisotropy>0,S=w.clearcoat>0,v=w.dispersion>0,B=w.iridescence>0,Y=w.sheen>0,ee=w.transmission>0,W=ce&&!!w.anisotropyMap,oe=S&&!!w.clearcoatMap,se=S&&!!w.clearcoatNormalMap,me=S&&!!w.clearcoatRoughnessMap,D=B&&!!w.iridescenceMap,N=B&&!!w.iridescenceThicknessMap,H=Y&&!!w.sheenColorMap,re=Y&&!!w.sheenRoughnessMap,$=!!w.specularMap,F=!!w.specularColorMap,O=!!w.specularIntensityMap,C=ee&&!!w.transmissionMap,K=ee&&!!w.thicknessMap,ie=!!w.gradientMap,_e=!!w.alphaMap,le=w.alphaTest>0,Q=!!w.alphaHash,Ce=!!w.extensions,Le=ni;w.toneMapped&&(ge===null||ge.isXRRenderTarget===!0)&&(Le=i.toneMapping);let Ge={shaderID:ve,shaderType:w.type,shaderName:w.name,vertexShader:Ve,fragmentShader:We,defines:w.defines,customVertexShaderID:Ze,customFragmentShaderID:ae,isRawShaderMaterial:w.isRawShaderMaterial===!0,glslVersion:w.glslVersion,precision:p,batching:Re,batchingColor:Re&&z._colorsTexture!==null,instancing:Ie,instancingColor:Ie&&z.instanceColor!==null,instancingMorph:Ie&&z.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:ge===null?i.outputColorSpace:ge.isXRRenderTarget===!0?ge.texture.colorSpace:ki,alphaToCoverage:!!w.alphaToCoverage,map:He,matcap:Qe,envMap:L,envMapMode:L&&ue.mapping,envMapCubeUVHeight:J,aoMap:xe,lightMap:he,bumpMap:pe,normalMap:fe,displacementMap:d&&Te,emissiveMap:be,normalMapObjectSpace:fe&&w.normalMapType===Rh,normalMapTangentSpace:fe&&w.normalMapType===Yc,metalnessMap:we,roughnessMap:q,anisotropy:ce,anisotropyMap:W,clearcoat:S,clearcoatMap:oe,clearcoatNormalMap:se,clearcoatRoughnessMap:me,dispersion:v,iridescence:B,iridescenceMap:D,iridescenceThicknessMap:N,sheen:Y,sheenColorMap:H,sheenRoughnessMap:re,specularMap:$,specularColorMap:F,specularIntensityMap:O,transmission:ee,transmissionMap:C,thicknessMap:K,gradientMap:ie,opaque:w.transparent===!1&&w.blending===Bi&&w.alphaToCoverage===!1,alphaMap:_e,alphaTest:le,alphaHash:Q,combine:w.combine,mapUv:He&&y(w.map.channel),aoMapUv:xe&&y(w.aoMap.channel),lightMapUv:he&&y(w.lightMap.channel),bumpMapUv:pe&&y(w.bumpMap.channel),normalMapUv:fe&&y(w.normalMap.channel),displacementMapUv:Te&&y(w.displacementMap.channel),emissiveMapUv:be&&y(w.emissiveMap.channel),metalnessMapUv:we&&y(w.metalnessMap.channel),roughnessMapUv:q&&y(w.roughnessMap.channel),anisotropyMapUv:W&&y(w.anisotropyMap.channel),clearcoatMapUv:oe&&y(w.clearcoatMap.channel),clearcoatNormalMapUv:se&&y(w.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:me&&y(w.clearcoatRoughnessMap.channel),iridescenceMapUv:D&&y(w.iridescenceMap.channel),iridescenceThicknessMapUv:N&&y(w.iridescenceThicknessMap.channel),sheenColorMapUv:H&&y(w.sheenColorMap.channel),sheenRoughnessMapUv:re&&y(w.sheenRoughnessMap.channel),specularMapUv:$&&y(w.specularMap.channel),specularColorMapUv:F&&y(w.specularColorMap.channel),specularIntensityMapUv:O&&y(w.specularIntensityMap.channel),transmissionMapUv:C&&y(w.transmissionMap.channel),thicknessMapUv:K&&y(w.thicknessMap.channel),alphaMapUv:_e&&y(w.alphaMap.channel),vertexTangents:!!j.attributes.tangent&&(fe||ce),vertexColors:w.vertexColors,vertexAlphas:w.vertexColors===!0&&!!j.attributes.color&&j.attributes.color.itemSize===4,pointsUvs:z.isPoints===!0&&!!j.attributes.uv&&(He||_e),fog:!!G,useFog:w.fog===!0,fogExp2:!!G&&G.isFogExp2,flatShading:w.flatShading===!0&&w.wireframe===!1,sizeAttenuation:w.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:Se,skinning:z.isSkinnedMesh===!0,morphTargets:j.morphAttributes.position!==void 0,morphNormals:j.morphAttributes.normal!==void 0,morphColors:j.morphAttributes.color!==void 0,morphTargetsCount:ye,morphTextureStride:Ne,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbes:b.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:w.dithering,shadowMapEnabled:i.shadowMap.enabled&&I.length>0,shadowMapType:i.shadowMap.type,toneMapping:Le,decodeVideoTexture:He&&w.map.isVideoTexture===!0&&ct.getTransfer(w.map.colorSpace)===_t,decodeVideoTextureEmissive:be&&w.emissiveMap.isVideoTexture===!0&&ct.getTransfer(w.emissiveMap.colorSpace)===_t,premultipliedAlpha:w.premultipliedAlpha,doubleSided:w.side===bn,flipSided:w.side===$t,useDepthPacking:w.depthPacking>=0,depthPacking:w.depthPacking||0,index0AttributeName:w.index0AttributeName,extensionClipCullDistance:Ce&&w.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ce&&w.extensions.multiDraw===!0||Re)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:w.customProgramCacheKey()};return Ge.vertexUv1s=c.has(1),Ge.vertexUv2s=c.has(2),Ge.vertexUv3s=c.has(3),c.clear(),Ge}function u(w){let b=[];if(w.shaderID?b.push(w.shaderID):(b.push(w.customVertexShaderID),b.push(w.customFragmentShaderID)),w.defines!==void 0)for(let I in w.defines)b.push(I),b.push(w.defines[I]);return w.isRawShaderMaterial===!1&&(M(b,w),_(b,w),b.push(i.outputColorSpace)),b.push(w.customProgramCacheKey),b.join()}function M(w,b){w.push(b.precision),w.push(b.outputColorSpace),w.push(b.envMapMode),w.push(b.envMapCubeUVHeight),w.push(b.mapUv),w.push(b.alphaMapUv),w.push(b.lightMapUv),w.push(b.aoMapUv),w.push(b.bumpMapUv),w.push(b.normalMapUv),w.push(b.displacementMapUv),w.push(b.emissiveMapUv),w.push(b.metalnessMapUv),w.push(b.roughnessMapUv),w.push(b.anisotropyMapUv),w.push(b.clearcoatMapUv),w.push(b.clearcoatNormalMapUv),w.push(b.clearcoatRoughnessMapUv),w.push(b.iridescenceMapUv),w.push(b.iridescenceThicknessMapUv),w.push(b.sheenColorMapUv),w.push(b.sheenRoughnessMapUv),w.push(b.specularMapUv),w.push(b.specularColorMapUv),w.push(b.specularIntensityMapUv),w.push(b.transmissionMapUv),w.push(b.thicknessMapUv),w.push(b.combine),w.push(b.fogExp2),w.push(b.sizeAttenuation),w.push(b.morphTargetsCount),w.push(b.morphAttributeCount),w.push(b.numDirLights),w.push(b.numPointLights),w.push(b.numSpotLights),w.push(b.numSpotLightMaps),w.push(b.numHemiLights),w.push(b.numRectAreaLights),w.push(b.numDirLightShadows),w.push(b.numPointLightShadows),w.push(b.numSpotLightShadows),w.push(b.numSpotLightShadowsWithMaps),w.push(b.numLightProbes),w.push(b.shadowMapType),w.push(b.toneMapping),w.push(b.numClippingPlanes),w.push(b.numClipIntersection),w.push(b.depthPacking)}function _(w,b){a.disableAll(),b.supportsVertexTextures&&a.enable(0),b.instancing&&a.enable(1),b.instancingColor&&a.enable(2),b.instancingMorph&&a.enable(3),b.matcap&&a.enable(4),b.envMap&&a.enable(5),b.normalMapObjectSpace&&a.enable(6),b.normalMapTangentSpace&&a.enable(7),b.clearcoat&&a.enable(8),b.iridescence&&a.enable(9),b.alphaTest&&a.enable(10),b.vertexColors&&a.enable(11),b.vertexAlphas&&a.enable(12),b.vertexUv1s&&a.enable(13),b.vertexUv2s&&a.enable(14),b.vertexUv3s&&a.enable(15),b.vertexTangents&&a.enable(16),b.anisotropy&&a.enable(17),b.alphaHash&&a.enable(18),b.batching&&a.enable(19),b.dispersion&&a.enable(20),b.batchingColor&&a.enable(21),b.gradientMap&&a.enable(22),w.push(a.mask),a.disableAll(),b.fog&&a.enable(0),b.useFog&&a.enable(1),b.flatShading&&a.enable(2),b.logarithmicDepthBuffer&&a.enable(3),b.reversedDepthBuffer&&a.enable(4),b.skinning&&a.enable(5),b.morphTargets&&a.enable(6),b.morphNormals&&a.enable(7),b.morphColors&&a.enable(8),b.premultipliedAlpha&&a.enable(9),b.shadowMapEnabled&&a.enable(10),b.doubleSided&&a.enable(11),b.flipSided&&a.enable(12),b.useDepthPacking&&a.enable(13),b.dithering&&a.enable(14),b.transmission&&a.enable(15),b.sheen&&a.enable(16),b.opaque&&a.enable(17),b.pointsUvs&&a.enable(18),b.decodeVideoTexture&&a.enable(19),b.decodeVideoTextureEmissive&&a.enable(20),b.alphaToCoverage&&a.enable(21),w.push(a.mask)}function x(w){let b=g[w.type],I;if(b){let U=Vn[b];I=kh.clone(U.uniforms)}else I=w.uniforms;return I}function A(w,b){let I;for(let U=0,z=h.length;U<z;U++){let G=h[U];if(G.cacheKey===b){I=G,++I.usedTimes;break}}return I===void 0&&(I=new cg(i,b,w,r),h.push(I)),I}function E(w){if(--w.usedTimes===0){let b=h.indexOf(w);h[b]=h[h.length-1],h.pop(),w.destroy()}}function R(w){l.remove(w)}function P(){l.dispose()}return{getParameters:m,getProgramCacheKey:u,getUniforms:x,acquireProgram:A,releaseProgram:E,releaseShaderCache:R,programs:h,dispose:P}}function ug(){let i=new WeakMap;function e(o){return i.has(o)}function t(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,l){i.get(o)[a]=l}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function fg(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function fu(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function du(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function o(f,d,p,g,y,m){let u=i[e];return u===void 0?(u={id:f.id,object:f,geometry:d,material:p,groupOrder:g,renderOrder:f.renderOrder,z:y,group:m},i[e]=u):(u.id=f.id,u.object=f,u.geometry=d,u.material=p,u.groupOrder=g,u.renderOrder=f.renderOrder,u.z=y,u.group=m),e++,u}function a(f,d,p,g,y,m){let u=o(f,d,p,g,y,m);p.transmission>0?n.push(u):p.transparent===!0?s.push(u):t.push(u)}function l(f,d,p,g,y,m){let u=o(f,d,p,g,y,m);p.transmission>0?n.unshift(u):p.transparent===!0?s.unshift(u):t.unshift(u)}function c(f,d){t.length>1&&t.sort(f||fg),n.length>1&&n.sort(d||fu),s.length>1&&s.sort(d||fu)}function h(){for(let f=e,d=i.length;f<d;f++){let p=i[f];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:a,unshift:l,finish:h,sort:c}}function dg(){let i=new WeakMap;function e(n,s){let r=i.get(n),o;return r===void 0?(o=new du,i.set(n,[o])):s>=r.length?(o=new du,r.push(o)):o=r[s],o}function t(){i=new WeakMap}return{get:e,dispose:t}}function pg(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new k,color:new ot};break;case"SpotLight":t={position:new k,direction:new k,color:new ot,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new k,color:new ot,distance:0,decay:0};break;case"HemisphereLight":t={direction:new k,skyColor:new ot,groundColor:new ot};break;case"RectAreaLight":t={color:new ot,position:new k,halfWidth:new k,halfHeight:new k};break}return i[e.id]=t,t}}}function mg(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Pe};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Pe};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Pe,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var gg=0;function _g(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function xg(i){let e=new pg,t=mg(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new k);let s=new k,r=new xt,o=new xt;function a(c){let h=0,f=0,d=0;for(let w=0;w<9;w++)n.probe[w].set(0,0,0);let p=0,g=0,y=0,m=0,u=0,M=0,_=0,x=0,A=0,E=0,R=0;c.sort(_g);for(let w=0,b=c.length;w<b;w++){let I=c[w],U=I.color,z=I.intensity,G=I.distance,j=I.shadow&&I.shadow.map?I.shadow.map.texture:null;if(I.isAmbientLight)h+=U.r*z,f+=U.g*z,d+=U.b*z;else if(I.isLightProbe){for(let V=0;V<9;V++)n.probe[V].addScaledVector(I.sh.coefficients[V],z);R++}else if(I.isDirectionalLight){let V=e.get(I);if(V.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let ue=I.shadow,J=t.get(I);J.shadowIntensity=ue.intensity,J.shadowBias=ue.bias,J.shadowNormalBias=ue.normalBias,J.shadowRadius=ue.radius,J.shadowMapSize=ue.mapSize,n.directionalShadow[p]=J,n.directionalShadowMap[p]=j,n.directionalShadowMatrix[p]=I.shadow.matrix,M++}n.directional[p]=V,p++}else if(I.isSpotLight){let V=e.get(I);V.position.setFromMatrixPosition(I.matrixWorld),V.color.copy(U).multiplyScalar(z),V.distance=G,V.coneCos=Math.cos(I.angle),V.penumbraCos=Math.cos(I.angle*(1-I.penumbra)),V.decay=I.decay,n.spot[y]=V;let ue=I.shadow;if(I.map&&(n.spotLightMap[A]=I.map,A++,ue.updateMatrices(I),I.castShadow&&E++),n.spotLightMatrix[y]=ue.matrix,I.castShadow){let J=t.get(I);J.shadowIntensity=ue.intensity,J.shadowBias=ue.bias,J.shadowNormalBias=ue.normalBias,J.shadowRadius=ue.radius,J.shadowMapSize=ue.mapSize,n.spotShadow[y]=J,n.spotShadowMap[y]=j,x++}y++}else if(I.isRectAreaLight){let V=e.get(I);V.color.copy(U).multiplyScalar(z),V.halfWidth.set(I.width*.5,0,0),V.halfHeight.set(0,I.height*.5,0),n.rectArea[m]=V,m++}else if(I.isPointLight){let V=e.get(I);if(V.color.copy(I.color).multiplyScalar(I.intensity),V.distance=I.distance,V.decay=I.decay,I.castShadow){let ue=I.shadow,J=t.get(I);J.shadowIntensity=ue.intensity,J.shadowBias=ue.bias,J.shadowNormalBias=ue.normalBias,J.shadowRadius=ue.radius,J.shadowMapSize=ue.mapSize,J.shadowCameraNear=ue.camera.near,J.shadowCameraFar=ue.camera.far,n.pointShadow[g]=J,n.pointShadowMap[g]=j,n.pointShadowMatrix[g]=I.shadow.matrix,_++}n.point[g]=V,g++}else if(I.isHemisphereLight){let V=e.get(I);V.skyColor.copy(I.color).multiplyScalar(z),V.groundColor.copy(I.groundColor).multiplyScalar(z),n.hemi[u]=V,u++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Ue.LTC_FLOAT_1,n.rectAreaLTC2=Ue.LTC_FLOAT_2):(n.rectAreaLTC1=Ue.LTC_HALF_1,n.rectAreaLTC2=Ue.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=f,n.ambient[2]=d;let P=n.hash;(P.directionalLength!==p||P.pointLength!==g||P.spotLength!==y||P.rectAreaLength!==m||P.hemiLength!==u||P.numDirectionalShadows!==M||P.numPointShadows!==_||P.numSpotShadows!==x||P.numSpotMaps!==A||P.numLightProbes!==R)&&(n.directional.length=p,n.spot.length=y,n.rectArea.length=m,n.point.length=g,n.hemi.length=u,n.directionalShadow.length=M,n.directionalShadowMap.length=M,n.pointShadow.length=_,n.pointShadowMap.length=_,n.spotShadow.length=x,n.spotShadowMap.length=x,n.directionalShadowMatrix.length=M,n.pointShadowMatrix.length=_,n.spotLightMatrix.length=x+A-E,n.spotLightMap.length=A,n.numSpotLightShadowsWithMaps=E,n.numLightProbes=R,P.directionalLength=p,P.pointLength=g,P.spotLength=y,P.rectAreaLength=m,P.hemiLength=u,P.numDirectionalShadows=M,P.numPointShadows=_,P.numSpotShadows=x,P.numSpotMaps=A,P.numLightProbes=R,n.version=gg++)}function l(c,h){let f=0,d=0,p=0,g=0,y=0,m=h.matrixWorldInverse;for(let u=0,M=c.length;u<M;u++){let _=c[u];if(_.isDirectionalLight){let x=n.directional[f];x.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),x.direction.sub(s),x.direction.transformDirection(m),f++}else if(_.isSpotLight){let x=n.spot[p];x.position.setFromMatrixPosition(_.matrixWorld),x.position.applyMatrix4(m),x.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),x.direction.sub(s),x.direction.transformDirection(m),p++}else if(_.isRectAreaLight){let x=n.rectArea[g];x.position.setFromMatrixPosition(_.matrixWorld),x.position.applyMatrix4(m),o.identity(),r.copy(_.matrixWorld),r.premultiply(m),o.extractRotation(r),x.halfWidth.set(_.width*.5,0,0),x.halfHeight.set(0,_.height*.5,0),x.halfWidth.applyMatrix4(o),x.halfHeight.applyMatrix4(o),g++}else if(_.isPointLight){let x=n.point[d];x.position.setFromMatrixPosition(_.matrixWorld),x.position.applyMatrix4(m),d++}else if(_.isHemisphereLight){let x=n.hemi[y];x.direction.setFromMatrixPosition(_.matrixWorld),x.direction.transformDirection(m),y++}}}return{setup:a,setupView:l,state:n}}function pu(i){let e=new xg(i),t=[],n=[];function s(h){c.camera=h,t.length=0,n.length=0}function r(h){t.push(h)}function o(h){n.push(h)}function a(){e.setup(t)}function l(h){e.setupView(t,h)}let c={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:a,setupLightsView:l,pushLight:r,pushShadow:o}}function vg(i){let e=new WeakMap;function t(s,r=0){let o=e.get(s),a;return o===void 0?(a=new pu(i),e.set(s,[a])):r>=o.length?(a=new pu(i),o.push(a)):a=o[r],a}function n(){e=new WeakMap}return{get:t,dispose:n}}var yg=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Mg=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function bg(i,e,t){let n=new Ms,s=new Pe,r=new Pe,o=new Et,a=new To({depthPacking:Ch}),l=new Eo,c={},h=t.maxTextureSize,f={[$n]:$t,[$t]:$n,[bn]:bn},d=new Un({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Pe},radius:{value:4}},vertexShader:yg,fragmentShader:Mg}),p=d.clone();p.defines.HORIZONTAL_PASS=1;let g=new Pt;g.setAttribute("position",new un(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let y=new jt(g,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Dc;let u=this.type;this.render=function(E,R,P){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||E.length===0)return;let w=i.getRenderTarget(),b=i.getActiveCubeFace(),I=i.getActiveMipmapLevel(),U=i.state;U.setBlending(ti),U.buffers.depth.getReversed()===!0?U.buffers.color.setClear(0,0,0,0):U.buffers.color.setClear(1,1,1,1),U.buffers.depth.setTest(!0),U.setScissorTest(!1);let z=u!==zn&&this.type===zn,G=u===zn&&this.type!==zn;for(let j=0,V=E.length;j<V;j++){let ue=E[j],J=ue.shadow;if(J===void 0){console.warn("THREE.WebGLShadowMap:",ue,"has no shadow.");continue}if(J.autoUpdate===!1&&J.needsUpdate===!1)continue;s.copy(J.mapSize);let ve=J.getFrameExtents();if(s.multiply(ve),r.copy(J.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/ve.x),s.x=r.x*ve.x,J.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/ve.y),s.y=r.y*ve.y,J.mapSize.y=r.y)),J.map===null||z===!0||G===!0){let ye=this.type!==zn?{minFilter:yn,magFilter:yn}:{};J.map!==null&&J.map.dispose(),J.map=new Bn(s.x,s.y,ye),J.map.texture.name=ue.name+".shadowMap",J.camera.updateProjectionMatrix()}i.setRenderTarget(J.map),i.clear();let de=J.getViewportCount();for(let ye=0;ye<de;ye++){let Ne=J.getViewport(ye);o.set(r.x*Ne.x,r.y*Ne.y,r.x*Ne.z,r.y*Ne.w),U.viewport(o),J.updateMatrices(ue,ye),n=J.getFrustum(),x(R,P,J.camera,ue,this.type)}J.isPointLightShadow!==!0&&this.type===zn&&M(J,P),J.needsUpdate=!1}u=this.type,m.needsUpdate=!1,i.setRenderTarget(w,b,I)};function M(E,R){let P=e.update(y);d.defines.VSM_SAMPLES!==E.blurSamples&&(d.defines.VSM_SAMPLES=E.blurSamples,p.defines.VSM_SAMPLES=E.blurSamples,d.needsUpdate=!0,p.needsUpdate=!0),E.mapPass===null&&(E.mapPass=new Bn(s.x,s.y)),d.uniforms.shadow_pass.value=E.map.texture,d.uniforms.resolution.value=E.mapSize,d.uniforms.radius.value=E.radius,i.setRenderTarget(E.mapPass),i.clear(),i.renderBufferDirect(R,null,P,d,y,null),p.uniforms.shadow_pass.value=E.mapPass.texture,p.uniforms.resolution.value=E.mapSize,p.uniforms.radius.value=E.radius,i.setRenderTarget(E.map),i.clear(),i.renderBufferDirect(R,null,P,p,y,null)}function _(E,R,P,w){let b=null,I=P.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(I!==void 0)b=I;else if(b=P.isPointLight===!0?l:a,i.localClippingEnabled&&R.clipShadows===!0&&Array.isArray(R.clippingPlanes)&&R.clippingPlanes.length!==0||R.displacementMap&&R.displacementScale!==0||R.alphaMap&&R.alphaTest>0||R.map&&R.alphaTest>0||R.alphaToCoverage===!0){let U=b.uuid,z=R.uuid,G=c[U];G===void 0&&(G={},c[U]=G);let j=G[z];j===void 0&&(j=b.clone(),G[z]=j,R.addEventListener("dispose",A)),b=j}if(b.visible=R.visible,b.wireframe=R.wireframe,w===zn?b.side=R.shadowSide!==null?R.shadowSide:R.side:b.side=R.shadowSide!==null?R.shadowSide:f[R.side],b.alphaMap=R.alphaMap,b.alphaTest=R.alphaToCoverage===!0?.5:R.alphaTest,b.map=R.map,b.clipShadows=R.clipShadows,b.clippingPlanes=R.clippingPlanes,b.clipIntersection=R.clipIntersection,b.displacementMap=R.displacementMap,b.displacementScale=R.displacementScale,b.displacementBias=R.displacementBias,b.wireframeLinewidth=R.wireframeLinewidth,b.linewidth=R.linewidth,P.isPointLight===!0&&b.isMeshDistanceMaterial===!0){let U=i.properties.get(b);U.light=P}return b}function x(E,R,P,w,b){if(E.visible===!1)return;if(E.layers.test(R.layers)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&b===zn)&&(!E.frustumCulled||n.intersectsObject(E))){E.modelViewMatrix.multiplyMatrices(P.matrixWorldInverse,E.matrixWorld);let z=e.update(E),G=E.material;if(Array.isArray(G)){let j=z.groups;for(let V=0,ue=j.length;V<ue;V++){let J=j[V],ve=G[J.materialIndex];if(ve&&ve.visible){let de=_(E,ve,w,b);E.onBeforeShadow(i,E,R,P,z,de,J),i.renderBufferDirect(P,null,z,de,E,J),E.onAfterShadow(i,E,R,P,z,de,J)}}}else if(G.visible){let j=_(E,G,w,b);E.onBeforeShadow(i,E,R,P,z,j,null),i.renderBufferDirect(P,null,z,j,E,null),E.onAfterShadow(i,E,R,P,z,j,null)}}let U=E.children;for(let z=0,G=U.length;z<G;z++)x(U[z],R,P,w,b)}function A(E){E.target.removeEventListener("dispose",A);for(let P in c){let w=c[P],b=E.target.uuid;b in w&&(w[b].dispose(),delete w[b])}}}var Sg={[zo]:ko,[Vo]:Wo,[Ho]:Xo,[zi]:Go,[ko]:zo,[Wo]:Vo,[Xo]:Ho,[Go]:zi};function wg(i,e){function t(){let C=!1,K=new Et,ie=null,_e=new Et(0,0,0,0);return{setMask:function(le){ie!==le&&!C&&(i.colorMask(le,le,le,le),ie=le)},setLocked:function(le){C=le},setClear:function(le,Q,Ce,Le,Ge){Ge===!0&&(le*=Le,Q*=Le,Ce*=Le),K.set(le,Q,Ce,Le),_e.equals(K)===!1&&(i.clearColor(le,Q,Ce,Le),_e.copy(K))},reset:function(){C=!1,ie=null,_e.set(-1,0,0,0)}}}function n(){let C=!1,K=!1,ie=null,_e=null,le=null;return{setReversed:function(Q){if(K!==Q){let Ce=e.get("EXT_clip_control");Q?Ce.clipControlEXT(Ce.LOWER_LEFT_EXT,Ce.ZERO_TO_ONE_EXT):Ce.clipControlEXT(Ce.LOWER_LEFT_EXT,Ce.NEGATIVE_ONE_TO_ONE_EXT),K=Q;let Le=le;le=null,this.setClear(Le)}},getReversed:function(){return K},setTest:function(Q){Q?ge(i.DEPTH_TEST):Se(i.DEPTH_TEST)},setMask:function(Q){ie!==Q&&!C&&(i.depthMask(Q),ie=Q)},setFunc:function(Q){if(K&&(Q=Sg[Q]),_e!==Q){switch(Q){case zo:i.depthFunc(i.NEVER);break;case ko:i.depthFunc(i.ALWAYS);break;case Vo:i.depthFunc(i.LESS);break;case zi:i.depthFunc(i.LEQUAL);break;case Ho:i.depthFunc(i.EQUAL);break;case Go:i.depthFunc(i.GEQUAL);break;case Wo:i.depthFunc(i.GREATER);break;case Xo:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}_e=Q}},setLocked:function(Q){C=Q},setClear:function(Q){le!==Q&&(K&&(Q=1-Q),i.clearDepth(Q),le=Q)},reset:function(){C=!1,ie=null,_e=null,le=null,K=!1}}}function s(){let C=!1,K=null,ie=null,_e=null,le=null,Q=null,Ce=null,Le=null,Ge=null;return{setTest:function(Be){C||(Be?ge(i.STENCIL_TEST):Se(i.STENCIL_TEST))},setMask:function(Be){K!==Be&&!C&&(i.stencilMask(Be),K=Be)},setFunc:function(Be,Ye,et){(ie!==Be||_e!==Ye||le!==et)&&(i.stencilFunc(Be,Ye,et),ie=Be,_e=Ye,le=et)},setOp:function(Be,Ye,et){(Q!==Be||Ce!==Ye||Le!==et)&&(i.stencilOp(Be,Ye,et),Q=Be,Ce=Ye,Le=et)},setLocked:function(Be){C=Be},setClear:function(Be){Ge!==Be&&(i.clearStencil(Be),Ge=Be)},reset:function(){C=!1,K=null,ie=null,_e=null,le=null,Q=null,Ce=null,Le=null,Ge=null}}}let r=new t,o=new n,a=new s,l=new WeakMap,c=new WeakMap,h={},f={},d=new WeakMap,p=[],g=null,y=!1,m=null,u=null,M=null,_=null,x=null,A=null,E=null,R=new ot(0,0,0),P=0,w=!1,b=null,I=null,U=null,z=null,G=null,j=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),V=!1,ue=0,J=i.getParameter(i.VERSION);J.indexOf("WebGL")!==-1?(ue=parseFloat(/^WebGL (\d)/.exec(J)[1]),V=ue>=1):J.indexOf("OpenGL ES")!==-1&&(ue=parseFloat(/^OpenGL ES (\d)/.exec(J)[1]),V=ue>=2);let ve=null,de={},ye=i.getParameter(i.SCISSOR_BOX),Ne=i.getParameter(i.VIEWPORT),Ve=new Et().fromArray(ye),We=new Et().fromArray(Ne);function Ze(C,K,ie,_e){let le=new Uint8Array(4),Q=i.createTexture();i.bindTexture(C,Q),i.texParameteri(C,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(C,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Ce=0;Ce<ie;Ce++)C===i.TEXTURE_3D||C===i.TEXTURE_2D_ARRAY?i.texImage3D(K,0,i.RGBA,1,1,_e,0,i.RGBA,i.UNSIGNED_BYTE,le):i.texImage2D(K+Ce,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,le);return Q}let ae={};ae[i.TEXTURE_2D]=Ze(i.TEXTURE_2D,i.TEXTURE_2D,1),ae[i.TEXTURE_CUBE_MAP]=Ze(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),ae[i.TEXTURE_2D_ARRAY]=Ze(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),ae[i.TEXTURE_3D]=Ze(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),ge(i.DEPTH_TEST),o.setFunc(zi),pe(!1),fe(Lc),ge(i.CULL_FACE),xe(ti);function ge(C){h[C]!==!0&&(i.enable(C),h[C]=!0)}function Se(C){h[C]!==!1&&(i.disable(C),h[C]=!1)}function Ie(C,K){return f[C]!==K?(i.bindFramebuffer(C,K),f[C]=K,C===i.DRAW_FRAMEBUFFER&&(f[i.FRAMEBUFFER]=K),C===i.FRAMEBUFFER&&(f[i.DRAW_FRAMEBUFFER]=K),!0):!1}function Re(C,K){let ie=p,_e=!1;if(C){ie=d.get(K),ie===void 0&&(ie=[],d.set(K,ie));let le=C.textures;if(ie.length!==le.length||ie[0]!==i.COLOR_ATTACHMENT0){for(let Q=0,Ce=le.length;Q<Ce;Q++)ie[Q]=i.COLOR_ATTACHMENT0+Q;ie.length=le.length,_e=!0}}else ie[0]!==i.BACK&&(ie[0]=i.BACK,_e=!0);_e&&i.drawBuffers(ie)}function He(C){return g!==C?(i.useProgram(C),g=C,!0):!1}let Qe={[gi]:i.FUNC_ADD,[eh]:i.FUNC_SUBTRACT,[th]:i.FUNC_REVERSE_SUBTRACT};Qe[nh]=i.MIN,Qe[ih]=i.MAX;let L={[sh]:i.ZERO,[rh]:i.ONE,[oh]:i.SRC_COLOR,[co]:i.SRC_ALPHA,[fh]:i.SRC_ALPHA_SATURATE,[hh]:i.DST_COLOR,[ch]:i.DST_ALPHA,[ah]:i.ONE_MINUS_SRC_COLOR,[lo]:i.ONE_MINUS_SRC_ALPHA,[uh]:i.ONE_MINUS_DST_COLOR,[lh]:i.ONE_MINUS_DST_ALPHA,[dh]:i.CONSTANT_COLOR,[ph]:i.ONE_MINUS_CONSTANT_COLOR,[mh]:i.CONSTANT_ALPHA,[gh]:i.ONE_MINUS_CONSTANT_ALPHA};function xe(C,K,ie,_e,le,Q,Ce,Le,Ge,Be){if(C===ti){y===!0&&(Se(i.BLEND),y=!1);return}if(y===!1&&(ge(i.BLEND),y=!0),C!==Ql){if(C!==m||Be!==w){if((u!==gi||x!==gi)&&(i.blendEquation(i.FUNC_ADD),u=gi,x=gi),Be)switch(C){case Bi:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Uc:i.blendFunc(i.ONE,i.ONE);break;case Nc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Fc:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",C);break}else switch(C){case Bi:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Uc:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Nc:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Fc:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",C);break}M=null,_=null,A=null,E=null,R.set(0,0,0),P=0,m=C,w=Be}return}le=le||K,Q=Q||ie,Ce=Ce||_e,(K!==u||le!==x)&&(i.blendEquationSeparate(Qe[K],Qe[le]),u=K,x=le),(ie!==M||_e!==_||Q!==A||Ce!==E)&&(i.blendFuncSeparate(L[ie],L[_e],L[Q],L[Ce]),M=ie,_=_e,A=Q,E=Ce),(Le.equals(R)===!1||Ge!==P)&&(i.blendColor(Le.r,Le.g,Le.b,Ge),R.copy(Le),P=Ge),m=C,w=!1}function he(C,K){C.side===bn?Se(i.CULL_FACE):ge(i.CULL_FACE);let ie=C.side===$t;K&&(ie=!ie),pe(ie),C.blending===Bi&&C.transparent===!1?xe(ti):xe(C.blending,C.blendEquation,C.blendSrc,C.blendDst,C.blendEquationAlpha,C.blendSrcAlpha,C.blendDstAlpha,C.blendColor,C.blendAlpha,C.premultipliedAlpha),o.setFunc(C.depthFunc),o.setTest(C.depthTest),o.setMask(C.depthWrite),r.setMask(C.colorWrite);let _e=C.stencilWrite;a.setTest(_e),_e&&(a.setMask(C.stencilWriteMask),a.setFunc(C.stencilFunc,C.stencilRef,C.stencilFuncMask),a.setOp(C.stencilFail,C.stencilZFail,C.stencilZPass)),be(C.polygonOffset,C.polygonOffsetFactor,C.polygonOffsetUnits),C.alphaToCoverage===!0?ge(i.SAMPLE_ALPHA_TO_COVERAGE):Se(i.SAMPLE_ALPHA_TO_COVERAGE)}function pe(C){b!==C&&(C?i.frontFace(i.CW):i.frontFace(i.CCW),b=C)}function fe(C){C!==$l?(ge(i.CULL_FACE),C!==I&&(C===Lc?i.cullFace(i.BACK):C===Kl?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Se(i.CULL_FACE),I=C}function Te(C){C!==U&&(V&&i.lineWidth(C),U=C)}function be(C,K,ie){C?(ge(i.POLYGON_OFFSET_FILL),(z!==K||G!==ie)&&(i.polygonOffset(K,ie),z=K,G=ie)):Se(i.POLYGON_OFFSET_FILL)}function we(C){C?ge(i.SCISSOR_TEST):Se(i.SCISSOR_TEST)}function q(C){C===void 0&&(C=i.TEXTURE0+j-1),ve!==C&&(i.activeTexture(C),ve=C)}function ce(C,K,ie){ie===void 0&&(ve===null?ie=i.TEXTURE0+j-1:ie=ve);let _e=de[ie];_e===void 0&&(_e={type:void 0,texture:void 0},de[ie]=_e),(_e.type!==C||_e.texture!==K)&&(ve!==ie&&(i.activeTexture(ie),ve=ie),i.bindTexture(C,K||ae[C]),_e.type=C,_e.texture=K)}function S(){let C=de[ve];C!==void 0&&C.type!==void 0&&(i.bindTexture(C.type,null),C.type=void 0,C.texture=void 0)}function v(){try{i.compressedTexImage2D(...arguments)}catch(C){console.error("THREE.WebGLState:",C)}}function B(){try{i.compressedTexImage3D(...arguments)}catch(C){console.error("THREE.WebGLState:",C)}}function Y(){try{i.texSubImage2D(...arguments)}catch(C){console.error("THREE.WebGLState:",C)}}function ee(){try{i.texSubImage3D(...arguments)}catch(C){console.error("THREE.WebGLState:",C)}}function W(){try{i.compressedTexSubImage2D(...arguments)}catch(C){console.error("THREE.WebGLState:",C)}}function oe(){try{i.compressedTexSubImage3D(...arguments)}catch(C){console.error("THREE.WebGLState:",C)}}function se(){try{i.texStorage2D(...arguments)}catch(C){console.error("THREE.WebGLState:",C)}}function me(){try{i.texStorage3D(...arguments)}catch(C){console.error("THREE.WebGLState:",C)}}function D(){try{i.texImage2D(...arguments)}catch(C){console.error("THREE.WebGLState:",C)}}function N(){try{i.texImage3D(...arguments)}catch(C){console.error("THREE.WebGLState:",C)}}function H(C){Ve.equals(C)===!1&&(i.scissor(C.x,C.y,C.z,C.w),Ve.copy(C))}function re(C){We.equals(C)===!1&&(i.viewport(C.x,C.y,C.z,C.w),We.copy(C))}function $(C,K){let ie=c.get(K);ie===void 0&&(ie=new WeakMap,c.set(K,ie));let _e=ie.get(C);_e===void 0&&(_e=i.getUniformBlockIndex(K,C.name),ie.set(C,_e))}function F(C,K){let _e=c.get(K).get(C);l.get(K)!==_e&&(i.uniformBlockBinding(K,_e,C.__bindingPointIndex),l.set(K,_e))}function O(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},ve=null,de={},f={},d=new WeakMap,p=[],g=null,y=!1,m=null,u=null,M=null,_=null,x=null,A=null,E=null,R=new ot(0,0,0),P=0,w=!1,b=null,I=null,U=null,z=null,G=null,Ve.set(0,0,i.canvas.width,i.canvas.height),We.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:ge,disable:Se,bindFramebuffer:Ie,drawBuffers:Re,useProgram:He,setBlending:xe,setMaterial:he,setFlipSided:pe,setCullFace:fe,setLineWidth:Te,setPolygonOffset:be,setScissorTest:we,activeTexture:q,bindTexture:ce,unbindTexture:S,compressedTexImage2D:v,compressedTexImage3D:B,texImage2D:D,texImage3D:N,updateUBOMapping:$,uniformBlockBinding:F,texStorage2D:se,texStorage3D:me,texSubImage2D:Y,texSubImage3D:ee,compressedTexSubImage2D:W,compressedTexSubImage3D:oe,scissor:H,viewport:re,reset:O}}function Ag(i,e,t,n,s,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Pe,h=new WeakMap,f,d=new WeakMap,p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(S,v){return p?new OffscreenCanvas(S,v):$s("canvas")}function y(S,v,B){let Y=1,ee=ce(S);if((ee.width>B||ee.height>B)&&(Y=B/Math.max(ee.width,ee.height)),Y<1)if(typeof HTMLImageElement<"u"&&S instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&S instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&S instanceof ImageBitmap||typeof VideoFrame<"u"&&S instanceof VideoFrame){let W=Math.floor(Y*ee.width),oe=Math.floor(Y*ee.height);f===void 0&&(f=g(W,oe));let se=v?g(W,oe):f;return se.width=W,se.height=oe,se.getContext("2d").drawImage(S,0,0,W,oe),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+ee.width+"x"+ee.height+") to ("+W+"x"+oe+")."),se}else return"data"in S&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+ee.width+"x"+ee.height+")."),S;return S}function m(S){return S.generateMipmaps}function u(S){i.generateMipmap(S)}function M(S){return S.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:S.isWebGL3DRenderTarget?i.TEXTURE_3D:S.isWebGLArrayRenderTarget||S.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function _(S,v,B,Y,ee=!1){if(S!==null){if(i[S]!==void 0)return i[S];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+S+"'")}let W=v;if(v===i.RED&&(B===i.FLOAT&&(W=i.R32F),B===i.HALF_FLOAT&&(W=i.R16F),B===i.UNSIGNED_BYTE&&(W=i.R8)),v===i.RED_INTEGER&&(B===i.UNSIGNED_BYTE&&(W=i.R8UI),B===i.UNSIGNED_SHORT&&(W=i.R16UI),B===i.UNSIGNED_INT&&(W=i.R32UI),B===i.BYTE&&(W=i.R8I),B===i.SHORT&&(W=i.R16I),B===i.INT&&(W=i.R32I)),v===i.RG&&(B===i.FLOAT&&(W=i.RG32F),B===i.HALF_FLOAT&&(W=i.RG16F),B===i.UNSIGNED_BYTE&&(W=i.RG8)),v===i.RG_INTEGER&&(B===i.UNSIGNED_BYTE&&(W=i.RG8UI),B===i.UNSIGNED_SHORT&&(W=i.RG16UI),B===i.UNSIGNED_INT&&(W=i.RG32UI),B===i.BYTE&&(W=i.RG8I),B===i.SHORT&&(W=i.RG16I),B===i.INT&&(W=i.RG32I)),v===i.RGB_INTEGER&&(B===i.UNSIGNED_BYTE&&(W=i.RGB8UI),B===i.UNSIGNED_SHORT&&(W=i.RGB16UI),B===i.UNSIGNED_INT&&(W=i.RGB32UI),B===i.BYTE&&(W=i.RGB8I),B===i.SHORT&&(W=i.RGB16I),B===i.INT&&(W=i.RGB32I)),v===i.RGBA_INTEGER&&(B===i.UNSIGNED_BYTE&&(W=i.RGBA8UI),B===i.UNSIGNED_SHORT&&(W=i.RGBA16UI),B===i.UNSIGNED_INT&&(W=i.RGBA32UI),B===i.BYTE&&(W=i.RGBA8I),B===i.SHORT&&(W=i.RGBA16I),B===i.INT&&(W=i.RGBA32I)),v===i.RGB&&(B===i.UNSIGNED_INT_5_9_9_9_REV&&(W=i.RGB9_E5),B===i.UNSIGNED_INT_10F_11F_11F_REV&&(W=i.R11F_G11F_B10F)),v===i.RGBA){let oe=ee?Js:ct.getTransfer(Y);B===i.FLOAT&&(W=i.RGBA32F),B===i.HALF_FLOAT&&(W=i.RGBA16F),B===i.UNSIGNED_BYTE&&(W=oe===_t?i.SRGB8_ALPHA8:i.RGBA8),B===i.UNSIGNED_SHORT_4_4_4_4&&(W=i.RGBA4),B===i.UNSIGNED_SHORT_5_5_5_1&&(W=i.RGB5_A1)}return(W===i.R16F||W===i.R32F||W===i.RG16F||W===i.RG32F||W===i.RGBA16F||W===i.RGBA32F)&&e.get("EXT_color_buffer_float"),W}function x(S,v){let B;return S?v===null||v===Ci||v===Es?B=i.DEPTH24_STENCIL8:v===kn?B=i.DEPTH32F_STENCIL8:v===As&&(B=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):v===null||v===Ci||v===Es?B=i.DEPTH_COMPONENT24:v===kn?B=i.DEPTH_COMPONENT32F:v===As&&(B=i.DEPTH_COMPONENT16),B}function A(S,v){return m(S)===!0||S.isFramebufferTexture&&S.minFilter!==yn&&S.minFilter!==Ln?Math.log2(Math.max(v.width,v.height))+1:S.mipmaps!==void 0&&S.mipmaps.length>0?S.mipmaps.length:S.isCompressedTexture&&Array.isArray(S.image)?v.mipmaps.length:1}function E(S){let v=S.target;v.removeEventListener("dispose",E),P(v),v.isVideoTexture&&h.delete(v)}function R(S){let v=S.target;v.removeEventListener("dispose",R),b(v)}function P(S){let v=n.get(S);if(v.__webglInit===void 0)return;let B=S.source,Y=d.get(B);if(Y){let ee=Y[v.__cacheKey];ee.usedTimes--,ee.usedTimes===0&&w(S),Object.keys(Y).length===0&&d.delete(B)}n.remove(S)}function w(S){let v=n.get(S);i.deleteTexture(v.__webglTexture);let B=S.source,Y=d.get(B);delete Y[v.__cacheKey],o.memory.textures--}function b(S){let v=n.get(S);if(S.depthTexture&&(S.depthTexture.dispose(),n.remove(S.depthTexture)),S.isWebGLCubeRenderTarget)for(let Y=0;Y<6;Y++){if(Array.isArray(v.__webglFramebuffer[Y]))for(let ee=0;ee<v.__webglFramebuffer[Y].length;ee++)i.deleteFramebuffer(v.__webglFramebuffer[Y][ee]);else i.deleteFramebuffer(v.__webglFramebuffer[Y]);v.__webglDepthbuffer&&i.deleteRenderbuffer(v.__webglDepthbuffer[Y])}else{if(Array.isArray(v.__webglFramebuffer))for(let Y=0;Y<v.__webglFramebuffer.length;Y++)i.deleteFramebuffer(v.__webglFramebuffer[Y]);else i.deleteFramebuffer(v.__webglFramebuffer);if(v.__webglDepthbuffer&&i.deleteRenderbuffer(v.__webglDepthbuffer),v.__webglMultisampledFramebuffer&&i.deleteFramebuffer(v.__webglMultisampledFramebuffer),v.__webglColorRenderbuffer)for(let Y=0;Y<v.__webglColorRenderbuffer.length;Y++)v.__webglColorRenderbuffer[Y]&&i.deleteRenderbuffer(v.__webglColorRenderbuffer[Y]);v.__webglDepthRenderbuffer&&i.deleteRenderbuffer(v.__webglDepthRenderbuffer)}let B=S.textures;for(let Y=0,ee=B.length;Y<ee;Y++){let W=n.get(B[Y]);W.__webglTexture&&(i.deleteTexture(W.__webglTexture),o.memory.textures--),n.remove(B[Y])}n.remove(S)}let I=0;function U(){I=0}function z(){let S=I;return S>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+S+" texture units while this GPU supports only "+s.maxTextures),I+=1,S}function G(S){let v=[];return v.push(S.wrapS),v.push(S.wrapT),v.push(S.wrapR||0),v.push(S.magFilter),v.push(S.minFilter),v.push(S.anisotropy),v.push(S.internalFormat),v.push(S.format),v.push(S.type),v.push(S.generateMipmaps),v.push(S.premultiplyAlpha),v.push(S.flipY),v.push(S.unpackAlignment),v.push(S.colorSpace),v.join()}function j(S,v){let B=n.get(S);if(S.isVideoTexture&&we(S),S.isRenderTargetTexture===!1&&S.isExternalTexture!==!0&&S.version>0&&B.__version!==S.version){let Y=S.image;if(Y===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(Y.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{ae(B,S,v);return}}else S.isExternalTexture&&(B.__webglTexture=S.sourceTexture?S.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,B.__webglTexture,i.TEXTURE0+v)}function V(S,v){let B=n.get(S);if(S.isRenderTargetTexture===!1&&S.version>0&&B.__version!==S.version){ae(B,S,v);return}t.bindTexture(i.TEXTURE_2D_ARRAY,B.__webglTexture,i.TEXTURE0+v)}function ue(S,v){let B=n.get(S);if(S.isRenderTargetTexture===!1&&S.version>0&&B.__version!==S.version){ae(B,S,v);return}t.bindTexture(i.TEXTURE_3D,B.__webglTexture,i.TEXTURE0+v)}function J(S,v){let B=n.get(S);if(S.version>0&&B.__version!==S.version){ge(B,S,v);return}t.bindTexture(i.TEXTURE_CUBE_MAP,B.__webglTexture,i.TEXTURE0+v)}let ve={[ho]:i.REPEAT,[mi]:i.CLAMP_TO_EDGE,[uo]:i.MIRRORED_REPEAT},de={[yn]:i.NEAREST,[Th]:i.NEAREST_MIPMAP_NEAREST,[Tr]:i.NEAREST_MIPMAP_LINEAR,[Ln]:i.LINEAR,[Zo]:i.LINEAR_MIPMAP_NEAREST,[Ei]:i.LINEAR_MIPMAP_LINEAR},ye={[Ih]:i.NEVER,[Fh]:i.ALWAYS,[Ph]:i.LESS,[Zc]:i.LEQUAL,[Lh]:i.EQUAL,[Nh]:i.GEQUAL,[Dh]:i.GREATER,[Uh]:i.NOTEQUAL};function Ne(S,v){if(v.type===kn&&e.has("OES_texture_float_linear")===!1&&(v.magFilter===Ln||v.magFilter===Zo||v.magFilter===Tr||v.magFilter===Ei||v.minFilter===Ln||v.minFilter===Zo||v.minFilter===Tr||v.minFilter===Ei)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(S,i.TEXTURE_WRAP_S,ve[v.wrapS]),i.texParameteri(S,i.TEXTURE_WRAP_T,ve[v.wrapT]),(S===i.TEXTURE_3D||S===i.TEXTURE_2D_ARRAY)&&i.texParameteri(S,i.TEXTURE_WRAP_R,ve[v.wrapR]),i.texParameteri(S,i.TEXTURE_MAG_FILTER,de[v.magFilter]),i.texParameteri(S,i.TEXTURE_MIN_FILTER,de[v.minFilter]),v.compareFunction&&(i.texParameteri(S,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(S,i.TEXTURE_COMPARE_FUNC,ye[v.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(v.magFilter===yn||v.minFilter!==Tr&&v.minFilter!==Ei||v.type===kn&&e.has("OES_texture_float_linear")===!1)return;if(v.anisotropy>1||n.get(v).__currentAnisotropy){let B=e.get("EXT_texture_filter_anisotropic");i.texParameterf(S,B.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(v.anisotropy,s.getMaxAnisotropy())),n.get(v).__currentAnisotropy=v.anisotropy}}}function Ve(S,v){let B=!1;S.__webglInit===void 0&&(S.__webglInit=!0,v.addEventListener("dispose",E));let Y=v.source,ee=d.get(Y);ee===void 0&&(ee={},d.set(Y,ee));let W=G(v);if(W!==S.__cacheKey){ee[W]===void 0&&(ee[W]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,B=!0),ee[W].usedTimes++;let oe=ee[S.__cacheKey];oe!==void 0&&(ee[S.__cacheKey].usedTimes--,oe.usedTimes===0&&w(v)),S.__cacheKey=W,S.__webglTexture=ee[W].texture}return B}function We(S,v,B){return Math.floor(Math.floor(S/B)/v)}function Ze(S,v,B,Y){let W=S.updateRanges;if(W.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,v.width,v.height,B,Y,v.data);else{W.sort((N,H)=>N.start-H.start);let oe=0;for(let N=1;N<W.length;N++){let H=W[oe],re=W[N],$=H.start+H.count,F=We(re.start,v.width,4),O=We(H.start,v.width,4);re.start<=$+1&&F===O&&We(re.start+re.count-1,v.width,4)===F?H.count=Math.max(H.count,re.start+re.count-H.start):(++oe,W[oe]=re)}W.length=oe+1;let se=i.getParameter(i.UNPACK_ROW_LENGTH),me=i.getParameter(i.UNPACK_SKIP_PIXELS),D=i.getParameter(i.UNPACK_SKIP_ROWS);i.pixelStorei(i.UNPACK_ROW_LENGTH,v.width);for(let N=0,H=W.length;N<H;N++){let re=W[N],$=Math.floor(re.start/4),F=Math.ceil(re.count/4),O=$%v.width,C=Math.floor($/v.width),K=F,ie=1;i.pixelStorei(i.UNPACK_SKIP_PIXELS,O),i.pixelStorei(i.UNPACK_SKIP_ROWS,C),t.texSubImage2D(i.TEXTURE_2D,0,O,C,K,ie,B,Y,v.data)}S.clearUpdateRanges(),i.pixelStorei(i.UNPACK_ROW_LENGTH,se),i.pixelStorei(i.UNPACK_SKIP_PIXELS,me),i.pixelStorei(i.UNPACK_SKIP_ROWS,D)}}function ae(S,v,B){let Y=i.TEXTURE_2D;(v.isDataArrayTexture||v.isCompressedArrayTexture)&&(Y=i.TEXTURE_2D_ARRAY),v.isData3DTexture&&(Y=i.TEXTURE_3D);let ee=Ve(S,v),W=v.source;t.bindTexture(Y,S.__webglTexture,i.TEXTURE0+B);let oe=n.get(W);if(W.version!==oe.__version||ee===!0){t.activeTexture(i.TEXTURE0+B);let se=ct.getPrimaries(ct.workingColorSpace),me=v.colorSpace===ii?null:ct.getPrimaries(v.colorSpace),D=v.colorSpace===ii||se===me?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,v.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,v.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,D);let N=y(v.image,!1,s.maxTextureSize);N=q(v,N);let H=r.convert(v.format,v.colorSpace),re=r.convert(v.type),$=_(v.internalFormat,H,re,v.colorSpace,v.isVideoTexture);Ne(Y,v);let F,O=v.mipmaps,C=v.isVideoTexture!==!0,K=oe.__version===void 0||ee===!0,ie=W.dataReady,_e=A(v,N);if(v.isDepthTexture)$=x(v.format===Cs,v.type),K&&(C?t.texStorage2D(i.TEXTURE_2D,1,$,N.width,N.height):t.texImage2D(i.TEXTURE_2D,0,$,N.width,N.height,0,H,re,null));else if(v.isDataTexture)if(O.length>0){C&&K&&t.texStorage2D(i.TEXTURE_2D,_e,$,O[0].width,O[0].height);for(let le=0,Q=O.length;le<Q;le++)F=O[le],C?ie&&t.texSubImage2D(i.TEXTURE_2D,le,0,0,F.width,F.height,H,re,F.data):t.texImage2D(i.TEXTURE_2D,le,$,F.width,F.height,0,H,re,F.data);v.generateMipmaps=!1}else C?(K&&t.texStorage2D(i.TEXTURE_2D,_e,$,N.width,N.height),ie&&Ze(v,N,H,re)):t.texImage2D(i.TEXTURE_2D,0,$,N.width,N.height,0,H,re,N.data);else if(v.isCompressedTexture)if(v.isCompressedArrayTexture){C&&K&&t.texStorage3D(i.TEXTURE_2D_ARRAY,_e,$,O[0].width,O[0].height,N.depth);for(let le=0,Q=O.length;le<Q;le++)if(F=O[le],v.format!==Sn)if(H!==null)if(C){if(ie)if(v.layerUpdates.size>0){let Ce=tl(F.width,F.height,v.format,v.type);for(let Le of v.layerUpdates){let Ge=F.data.subarray(Le*Ce/F.data.BYTES_PER_ELEMENT,(Le+1)*Ce/F.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,le,0,0,Le,F.width,F.height,1,H,Ge)}v.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,le,0,0,0,F.width,F.height,N.depth,H,F.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,le,$,F.width,F.height,N.depth,0,F.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else C?ie&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,le,0,0,0,F.width,F.height,N.depth,H,re,F.data):t.texImage3D(i.TEXTURE_2D_ARRAY,le,$,F.width,F.height,N.depth,0,H,re,F.data)}else{C&&K&&t.texStorage2D(i.TEXTURE_2D,_e,$,O[0].width,O[0].height);for(let le=0,Q=O.length;le<Q;le++)F=O[le],v.format!==Sn?H!==null?C?ie&&t.compressedTexSubImage2D(i.TEXTURE_2D,le,0,0,F.width,F.height,H,F.data):t.compressedTexImage2D(i.TEXTURE_2D,le,$,F.width,F.height,0,F.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):C?ie&&t.texSubImage2D(i.TEXTURE_2D,le,0,0,F.width,F.height,H,re,F.data):t.texImage2D(i.TEXTURE_2D,le,$,F.width,F.height,0,H,re,F.data)}else if(v.isDataArrayTexture)if(C){if(K&&t.texStorage3D(i.TEXTURE_2D_ARRAY,_e,$,N.width,N.height,N.depth),ie)if(v.layerUpdates.size>0){let le=tl(N.width,N.height,v.format,v.type);for(let Q of v.layerUpdates){let Ce=N.data.subarray(Q*le/N.data.BYTES_PER_ELEMENT,(Q+1)*le/N.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Q,N.width,N.height,1,H,re,Ce)}v.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,N.width,N.height,N.depth,H,re,N.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,$,N.width,N.height,N.depth,0,H,re,N.data);else if(v.isData3DTexture)C?(K&&t.texStorage3D(i.TEXTURE_3D,_e,$,N.width,N.height,N.depth),ie&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,N.width,N.height,N.depth,H,re,N.data)):t.texImage3D(i.TEXTURE_3D,0,$,N.width,N.height,N.depth,0,H,re,N.data);else if(v.isFramebufferTexture){if(K)if(C)t.texStorage2D(i.TEXTURE_2D,_e,$,N.width,N.height);else{let le=N.width,Q=N.height;for(let Ce=0;Ce<_e;Ce++)t.texImage2D(i.TEXTURE_2D,Ce,$,le,Q,0,H,re,null),le>>=1,Q>>=1}}else if(O.length>0){if(C&&K){let le=ce(O[0]);t.texStorage2D(i.TEXTURE_2D,_e,$,le.width,le.height)}for(let le=0,Q=O.length;le<Q;le++)F=O[le],C?ie&&t.texSubImage2D(i.TEXTURE_2D,le,0,0,H,re,F):t.texImage2D(i.TEXTURE_2D,le,$,H,re,F);v.generateMipmaps=!1}else if(C){if(K){let le=ce(N);t.texStorage2D(i.TEXTURE_2D,_e,$,le.width,le.height)}ie&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,H,re,N)}else t.texImage2D(i.TEXTURE_2D,0,$,H,re,N);m(v)&&u(Y),oe.__version=W.version,v.onUpdate&&v.onUpdate(v)}S.__version=v.version}function ge(S,v,B){if(v.image.length!==6)return;let Y=Ve(S,v),ee=v.source;t.bindTexture(i.TEXTURE_CUBE_MAP,S.__webglTexture,i.TEXTURE0+B);let W=n.get(ee);if(ee.version!==W.__version||Y===!0){t.activeTexture(i.TEXTURE0+B);let oe=ct.getPrimaries(ct.workingColorSpace),se=v.colorSpace===ii?null:ct.getPrimaries(v.colorSpace),me=v.colorSpace===ii||oe===se?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,v.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,v.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,me);let D=v.isCompressedTexture||v.image[0].isCompressedTexture,N=v.image[0]&&v.image[0].isDataTexture,H=[];for(let Q=0;Q<6;Q++)!D&&!N?H[Q]=y(v.image[Q],!0,s.maxCubemapSize):H[Q]=N?v.image[Q].image:v.image[Q],H[Q]=q(v,H[Q]);let re=H[0],$=r.convert(v.format,v.colorSpace),F=r.convert(v.type),O=_(v.internalFormat,$,F,v.colorSpace),C=v.isVideoTexture!==!0,K=W.__version===void 0||Y===!0,ie=ee.dataReady,_e=A(v,re);Ne(i.TEXTURE_CUBE_MAP,v);let le;if(D){C&&K&&t.texStorage2D(i.TEXTURE_CUBE_MAP,_e,O,re.width,re.height);for(let Q=0;Q<6;Q++){le=H[Q].mipmaps;for(let Ce=0;Ce<le.length;Ce++){let Le=le[Ce];v.format!==Sn?$!==null?C?ie&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,Ce,0,0,Le.width,Le.height,$,Le.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,Ce,O,Le.width,Le.height,0,Le.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):C?ie&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,Ce,0,0,Le.width,Le.height,$,F,Le.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,Ce,O,Le.width,Le.height,0,$,F,Le.data)}}}else{if(le=v.mipmaps,C&&K){le.length>0&&_e++;let Q=ce(H[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,_e,O,Q.width,Q.height)}for(let Q=0;Q<6;Q++)if(N){C?ie&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,0,0,H[Q].width,H[Q].height,$,F,H[Q].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,O,H[Q].width,H[Q].height,0,$,F,H[Q].data);for(let Ce=0;Ce<le.length;Ce++){let Ge=le[Ce].image[Q].image;C?ie&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,Ce+1,0,0,Ge.width,Ge.height,$,F,Ge.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,Ce+1,O,Ge.width,Ge.height,0,$,F,Ge.data)}}else{C?ie&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,0,0,$,F,H[Q]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,O,$,F,H[Q]);for(let Ce=0;Ce<le.length;Ce++){let Le=le[Ce];C?ie&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,Ce+1,0,0,$,F,Le.image[Q]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,Ce+1,O,$,F,Le.image[Q])}}}m(v)&&u(i.TEXTURE_CUBE_MAP),W.__version=ee.version,v.onUpdate&&v.onUpdate(v)}S.__version=v.version}function Se(S,v,B,Y,ee,W){let oe=r.convert(B.format,B.colorSpace),se=r.convert(B.type),me=_(B.internalFormat,oe,se,B.colorSpace),D=n.get(v),N=n.get(B);if(N.__renderTarget=v,!D.__hasExternalTextures){let H=Math.max(1,v.width>>W),re=Math.max(1,v.height>>W);ee===i.TEXTURE_3D||ee===i.TEXTURE_2D_ARRAY?t.texImage3D(ee,W,me,H,re,v.depth,0,oe,se,null):t.texImage2D(ee,W,me,H,re,0,oe,se,null)}t.bindFramebuffer(i.FRAMEBUFFER,S),be(v)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Y,ee,N.__webglTexture,0,Te(v)):(ee===i.TEXTURE_2D||ee>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&ee<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,Y,ee,N.__webglTexture,W),t.bindFramebuffer(i.FRAMEBUFFER,null)}function Ie(S,v,B){if(i.bindRenderbuffer(i.RENDERBUFFER,S),v.depthBuffer){let Y=v.depthTexture,ee=Y&&Y.isDepthTexture?Y.type:null,W=x(v.stencilBuffer,ee),oe=v.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,se=Te(v);be(v)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,se,W,v.width,v.height):B?i.renderbufferStorageMultisample(i.RENDERBUFFER,se,W,v.width,v.height):i.renderbufferStorage(i.RENDERBUFFER,W,v.width,v.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,oe,i.RENDERBUFFER,S)}else{let Y=v.textures;for(let ee=0;ee<Y.length;ee++){let W=Y[ee],oe=r.convert(W.format,W.colorSpace),se=r.convert(W.type),me=_(W.internalFormat,oe,se,W.colorSpace),D=Te(v);B&&be(v)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,D,me,v.width,v.height):be(v)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,D,me,v.width,v.height):i.renderbufferStorage(i.RENDERBUFFER,me,v.width,v.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Re(S,v){if(v&&v.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,S),!(v.depthTexture&&v.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let Y=n.get(v.depthTexture);Y.__renderTarget=v,(!Y.__webglTexture||v.depthTexture.image.width!==v.width||v.depthTexture.image.height!==v.height)&&(v.depthTexture.image.width=v.width,v.depthTexture.image.height=v.height,v.depthTexture.needsUpdate=!0),j(v.depthTexture,0);let ee=Y.__webglTexture,W=Te(v);if(v.depthTexture.format===gs)be(v)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,ee,0,W):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,ee,0);else if(v.depthTexture.format===Cs)be(v)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,ee,0,W):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,ee,0);else throw new Error("Unknown depthTexture format")}function He(S){let v=n.get(S),B=S.isWebGLCubeRenderTarget===!0;if(v.__boundDepthTexture!==S.depthTexture){let Y=S.depthTexture;if(v.__depthDisposeCallback&&v.__depthDisposeCallback(),Y){let ee=()=>{delete v.__boundDepthTexture,delete v.__depthDisposeCallback,Y.removeEventListener("dispose",ee)};Y.addEventListener("dispose",ee),v.__depthDisposeCallback=ee}v.__boundDepthTexture=Y}if(S.depthTexture&&!v.__autoAllocateDepthBuffer){if(B)throw new Error("target.depthTexture not supported in Cube render targets");let Y=S.texture.mipmaps;Y&&Y.length>0?Re(v.__webglFramebuffer[0],S):Re(v.__webglFramebuffer,S)}else if(B){v.__webglDepthbuffer=[];for(let Y=0;Y<6;Y++)if(t.bindFramebuffer(i.FRAMEBUFFER,v.__webglFramebuffer[Y]),v.__webglDepthbuffer[Y]===void 0)v.__webglDepthbuffer[Y]=i.createRenderbuffer(),Ie(v.__webglDepthbuffer[Y],S,!1);else{let ee=S.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,W=v.__webglDepthbuffer[Y];i.bindRenderbuffer(i.RENDERBUFFER,W),i.framebufferRenderbuffer(i.FRAMEBUFFER,ee,i.RENDERBUFFER,W)}}else{let Y=S.texture.mipmaps;if(Y&&Y.length>0?t.bindFramebuffer(i.FRAMEBUFFER,v.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,v.__webglFramebuffer),v.__webglDepthbuffer===void 0)v.__webglDepthbuffer=i.createRenderbuffer(),Ie(v.__webglDepthbuffer,S,!1);else{let ee=S.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,W=v.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,W),i.framebufferRenderbuffer(i.FRAMEBUFFER,ee,i.RENDERBUFFER,W)}}t.bindFramebuffer(i.FRAMEBUFFER,null)}function Qe(S,v,B){let Y=n.get(S);v!==void 0&&Se(Y.__webglFramebuffer,S,S.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),B!==void 0&&He(S)}function L(S){let v=S.texture,B=n.get(S),Y=n.get(v);S.addEventListener("dispose",R);let ee=S.textures,W=S.isWebGLCubeRenderTarget===!0,oe=ee.length>1;if(oe||(Y.__webglTexture===void 0&&(Y.__webglTexture=i.createTexture()),Y.__version=v.version,o.memory.textures++),W){B.__webglFramebuffer=[];for(let se=0;se<6;se++)if(v.mipmaps&&v.mipmaps.length>0){B.__webglFramebuffer[se]=[];for(let me=0;me<v.mipmaps.length;me++)B.__webglFramebuffer[se][me]=i.createFramebuffer()}else B.__webglFramebuffer[se]=i.createFramebuffer()}else{if(v.mipmaps&&v.mipmaps.length>0){B.__webglFramebuffer=[];for(let se=0;se<v.mipmaps.length;se++)B.__webglFramebuffer[se]=i.createFramebuffer()}else B.__webglFramebuffer=i.createFramebuffer();if(oe)for(let se=0,me=ee.length;se<me;se++){let D=n.get(ee[se]);D.__webglTexture===void 0&&(D.__webglTexture=i.createTexture(),o.memory.textures++)}if(S.samples>0&&be(S)===!1){B.__webglMultisampledFramebuffer=i.createFramebuffer(),B.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,B.__webglMultisampledFramebuffer);for(let se=0;se<ee.length;se++){let me=ee[se];B.__webglColorRenderbuffer[se]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,B.__webglColorRenderbuffer[se]);let D=r.convert(me.format,me.colorSpace),N=r.convert(me.type),H=_(me.internalFormat,D,N,me.colorSpace,S.isXRRenderTarget===!0),re=Te(S);i.renderbufferStorageMultisample(i.RENDERBUFFER,re,H,S.width,S.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+se,i.RENDERBUFFER,B.__webglColorRenderbuffer[se])}i.bindRenderbuffer(i.RENDERBUFFER,null),S.depthBuffer&&(B.__webglDepthRenderbuffer=i.createRenderbuffer(),Ie(B.__webglDepthRenderbuffer,S,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(W){t.bindTexture(i.TEXTURE_CUBE_MAP,Y.__webglTexture),Ne(i.TEXTURE_CUBE_MAP,v);for(let se=0;se<6;se++)if(v.mipmaps&&v.mipmaps.length>0)for(let me=0;me<v.mipmaps.length;me++)Se(B.__webglFramebuffer[se][me],S,v,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+se,me);else Se(B.__webglFramebuffer[se],S,v,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+se,0);m(v)&&u(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(oe){for(let se=0,me=ee.length;se<me;se++){let D=ee[se],N=n.get(D),H=i.TEXTURE_2D;(S.isWebGL3DRenderTarget||S.isWebGLArrayRenderTarget)&&(H=S.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(H,N.__webglTexture),Ne(H,D),Se(B.__webglFramebuffer,S,D,i.COLOR_ATTACHMENT0+se,H,0),m(D)&&u(H)}t.unbindTexture()}else{let se=i.TEXTURE_2D;if((S.isWebGL3DRenderTarget||S.isWebGLArrayRenderTarget)&&(se=S.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(se,Y.__webglTexture),Ne(se,v),v.mipmaps&&v.mipmaps.length>0)for(let me=0;me<v.mipmaps.length;me++)Se(B.__webglFramebuffer[me],S,v,i.COLOR_ATTACHMENT0,se,me);else Se(B.__webglFramebuffer,S,v,i.COLOR_ATTACHMENT0,se,0);m(v)&&u(se),t.unbindTexture()}S.depthBuffer&&He(S)}function xe(S){let v=S.textures;for(let B=0,Y=v.length;B<Y;B++){let ee=v[B];if(m(ee)){let W=M(S),oe=n.get(ee).__webglTexture;t.bindTexture(W,oe),u(W),t.unbindTexture()}}}let he=[],pe=[];function fe(S){if(S.samples>0){if(be(S)===!1){let v=S.textures,B=S.width,Y=S.height,ee=i.COLOR_BUFFER_BIT,W=S.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,oe=n.get(S),se=v.length>1;if(se)for(let D=0;D<v.length;D++)t.bindFramebuffer(i.FRAMEBUFFER,oe.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+D,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,oe.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+D,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,oe.__webglMultisampledFramebuffer);let me=S.texture.mipmaps;me&&me.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,oe.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,oe.__webglFramebuffer);for(let D=0;D<v.length;D++){if(S.resolveDepthBuffer&&(S.depthBuffer&&(ee|=i.DEPTH_BUFFER_BIT),S.stencilBuffer&&S.resolveStencilBuffer&&(ee|=i.STENCIL_BUFFER_BIT)),se){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,oe.__webglColorRenderbuffer[D]);let N=n.get(v[D]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,N,0)}i.blitFramebuffer(0,0,B,Y,0,0,B,Y,ee,i.NEAREST),l===!0&&(he.length=0,pe.length=0,he.push(i.COLOR_ATTACHMENT0+D),S.depthBuffer&&S.resolveDepthBuffer===!1&&(he.push(W),pe.push(W),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,pe)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,he))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),se)for(let D=0;D<v.length;D++){t.bindFramebuffer(i.FRAMEBUFFER,oe.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+D,i.RENDERBUFFER,oe.__webglColorRenderbuffer[D]);let N=n.get(v[D]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,oe.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+D,i.TEXTURE_2D,N,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,oe.__webglMultisampledFramebuffer)}else if(S.depthBuffer&&S.resolveDepthBuffer===!1&&l){let v=S.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[v])}}}function Te(S){return Math.min(s.maxSamples,S.samples)}function be(S){let v=n.get(S);return S.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&v.__useRenderToTexture!==!1}function we(S){let v=o.render.frame;h.get(S)!==v&&(h.set(S,v),S.update())}function q(S,v){let B=S.colorSpace,Y=S.format,ee=S.type;return S.isCompressedTexture===!0||S.isVideoTexture===!0||B!==ki&&B!==ii&&(ct.getTransfer(B)===_t?(Y!==Sn||ee!==Nn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",B)),v}function ce(S){return typeof HTMLImageElement<"u"&&S instanceof HTMLImageElement?(c.width=S.naturalWidth||S.width,c.height=S.naturalHeight||S.height):typeof VideoFrame<"u"&&S instanceof VideoFrame?(c.width=S.displayWidth,c.height=S.displayHeight):(c.width=S.width,c.height=S.height),c}this.allocateTextureUnit=z,this.resetTextureUnits=U,this.setTexture2D=j,this.setTexture2DArray=V,this.setTexture3D=ue,this.setTextureCube=J,this.rebindTextures=Qe,this.setupRenderTarget=L,this.updateRenderTargetMipmap=xe,this.updateMultisampleRenderTarget=fe,this.setupDepthRenderbuffer=He,this.setupFrameBufferTexture=Se,this.useMultisampledRTT=be}function Tg(i,e){function t(n,s=ii){let r,o=ct.getTransfer(s);if(n===Nn)return i.UNSIGNED_BYTE;if(n===jo)return i.UNSIGNED_SHORT_4_4_4_4;if(n===$o)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Vc)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Hc)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===zc)return i.BYTE;if(n===kc)return i.SHORT;if(n===As)return i.UNSIGNED_SHORT;if(n===Jo)return i.INT;if(n===Ci)return i.UNSIGNED_INT;if(n===kn)return i.FLOAT;if(n===Ts)return i.HALF_FLOAT;if(n===Gc)return i.ALPHA;if(n===Wc)return i.RGB;if(n===Sn)return i.RGBA;if(n===gs)return i.DEPTH_COMPONENT;if(n===Cs)return i.DEPTH_STENCIL;if(n===Xc)return i.RED;if(n===Ko)return i.RED_INTEGER;if(n===qc)return i.RG;if(n===Qo)return i.RG_INTEGER;if(n===ea)return i.RGBA_INTEGER;if(n===Er||n===Cr||n===Rr||n===Ir)if(o===_t)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Er)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Cr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Rr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Ir)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Er)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Cr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Rr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Ir)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===ta||n===na||n===ia||n===sa)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===ta)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===na)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===ia)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===sa)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===ra||n===oa||n===aa)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===ra||n===oa)return o===_t?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===aa)return o===_t?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===ca||n===la||n===ha||n===ua||n===fa||n===da||n===pa||n===ma||n===ga||n===_a||n===xa||n===va||n===ya||n===Ma)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===ca)return o===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===la)return o===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===ha)return o===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===ua)return o===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===fa)return o===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===da)return o===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===pa)return o===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===ma)return o===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===ga)return o===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===_a)return o===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===xa)return o===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===va)return o===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===ya)return o===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Ma)return o===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===ba||n===Sa||n===wa)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===ba)return o===_t?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Sa)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===wa)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Aa||n===Ta||n===Ea||n===Ca)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===Aa)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Ta)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Ea)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Ca)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Es?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var Eg=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Cg=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,pl=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new cr(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Un({vertexShader:Eg,fragmentShader:Cg,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new jt(new ei(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},ml=class extends Kn{constructor(e,t){super();let n=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,f=null,d=null,p=null,g=null,y=typeof XRWebGLBinding<"u",m=new pl,u={},M=t.getContextAttributes(),_=null,x=null,A=[],E=[],R=new Pe,P=null,w=new nn;w.viewport=new Et;let b=new nn;b.viewport=new Et;let I=[w,b],U=new Oo,z=null,G=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(ae){let ge=A[ae];return ge===void 0&&(ge=new ys,A[ae]=ge),ge.getTargetRaySpace()},this.getControllerGrip=function(ae){let ge=A[ae];return ge===void 0&&(ge=new ys,A[ae]=ge),ge.getGripSpace()},this.getHand=function(ae){let ge=A[ae];return ge===void 0&&(ge=new ys,A[ae]=ge),ge.getHandSpace()};function j(ae){let ge=E.indexOf(ae.inputSource);if(ge===-1)return;let Se=A[ge];Se!==void 0&&(Se.update(ae.inputSource,ae.frame,c||o),Se.dispatchEvent({type:ae.type,data:ae.inputSource}))}function V(){s.removeEventListener("select",j),s.removeEventListener("selectstart",j),s.removeEventListener("selectend",j),s.removeEventListener("squeeze",j),s.removeEventListener("squeezestart",j),s.removeEventListener("squeezeend",j),s.removeEventListener("end",V),s.removeEventListener("inputsourceschange",ue);for(let ae=0;ae<A.length;ae++){let ge=E[ae];ge!==null&&(E[ae]=null,A[ae].disconnect(ge))}z=null,G=null,m.reset();for(let ae in u)delete u[ae];e.setRenderTarget(_),p=null,d=null,f=null,s=null,x=null,Ze.stop(),n.isPresenting=!1,e.setPixelRatio(P),e.setSize(R.width,R.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(ae){r=ae,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(ae){a=ae,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(ae){c=ae},this.getBaseLayer=function(){return d!==null?d:p},this.getBinding=function(){return f===null&&y&&(f=new XRWebGLBinding(s,t)),f},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(ae){if(s=ae,s!==null){if(_=e.getRenderTarget(),s.addEventListener("select",j),s.addEventListener("selectstart",j),s.addEventListener("selectend",j),s.addEventListener("squeeze",j),s.addEventListener("squeezestart",j),s.addEventListener("squeezeend",j),s.addEventListener("end",V),s.addEventListener("inputsourceschange",ue),M.xrCompatible!==!0&&await t.makeXRCompatible(),P=e.getPixelRatio(),e.getSize(R),y&&"createProjectionLayer"in XRWebGLBinding.prototype){let Se=null,Ie=null,Re=null;M.depth&&(Re=M.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Se=M.stencil?Cs:gs,Ie=M.stencil?Es:Ci);let He={colorFormat:t.RGBA8,depthFormat:Re,scaleFactor:r};f=this.getBinding(),d=f.createProjectionLayer(He),s.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),x=new Bn(d.textureWidth,d.textureHeight,{format:Sn,type:Nn,depthTexture:new ar(d.textureWidth,d.textureHeight,Ie,void 0,void 0,void 0,void 0,void 0,void 0,Se),stencilBuffer:M.stencil,colorSpace:e.outputColorSpace,samples:M.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}else{let Se={antialias:M.antialias,alpha:!0,depth:M.depth,stencil:M.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(s,t,Se),s.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),x=new Bn(p.framebufferWidth,p.framebufferHeight,{format:Sn,type:Nn,colorSpace:e.outputColorSpace,stencilBuffer:M.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1})}x.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),Ze.setContext(s),Ze.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function ue(ae){for(let ge=0;ge<ae.removed.length;ge++){let Se=ae.removed[ge],Ie=E.indexOf(Se);Ie>=0&&(E[Ie]=null,A[Ie].disconnect(Se))}for(let ge=0;ge<ae.added.length;ge++){let Se=ae.added[ge],Ie=E.indexOf(Se);if(Ie===-1){for(let He=0;He<A.length;He++)if(He>=E.length){E.push(Se),Ie=He;break}else if(E[He]===null){E[He]=Se,Ie=He;break}if(Ie===-1)break}let Re=A[Ie];Re&&Re.connect(Se)}}let J=new k,ve=new k;function de(ae,ge,Se){J.setFromMatrixPosition(ge.matrixWorld),ve.setFromMatrixPosition(Se.matrixWorld);let Ie=J.distanceTo(ve),Re=ge.projectionMatrix.elements,He=Se.projectionMatrix.elements,Qe=Re[14]/(Re[10]-1),L=Re[14]/(Re[10]+1),xe=(Re[9]+1)/Re[5],he=(Re[9]-1)/Re[5],pe=(Re[8]-1)/Re[0],fe=(He[8]+1)/He[0],Te=Qe*pe,be=Qe*fe,we=Ie/(-pe+fe),q=we*-pe;if(ge.matrixWorld.decompose(ae.position,ae.quaternion,ae.scale),ae.translateX(q),ae.translateZ(we),ae.matrixWorld.compose(ae.position,ae.quaternion,ae.scale),ae.matrixWorldInverse.copy(ae.matrixWorld).invert(),Re[10]===-1)ae.projectionMatrix.copy(ge.projectionMatrix),ae.projectionMatrixInverse.copy(ge.projectionMatrixInverse);else{let ce=Qe+we,S=L+we,v=Te-q,B=be+(Ie-q),Y=xe*L/S*ce,ee=he*L/S*ce;ae.projectionMatrix.makePerspective(v,B,Y,ee,ce,S),ae.projectionMatrixInverse.copy(ae.projectionMatrix).invert()}}function ye(ae,ge){ge===null?ae.matrixWorld.copy(ae.matrix):ae.matrixWorld.multiplyMatrices(ge.matrixWorld,ae.matrix),ae.matrixWorldInverse.copy(ae.matrixWorld).invert()}this.updateCamera=function(ae){if(s===null)return;let ge=ae.near,Se=ae.far;m.texture!==null&&(m.depthNear>0&&(ge=m.depthNear),m.depthFar>0&&(Se=m.depthFar)),U.near=b.near=w.near=ge,U.far=b.far=w.far=Se,(z!==U.near||G!==U.far)&&(s.updateRenderState({depthNear:U.near,depthFar:U.far}),z=U.near,G=U.far),U.layers.mask=ae.layers.mask|6,w.layers.mask=U.layers.mask&3,b.layers.mask=U.layers.mask&5;let Ie=ae.parent,Re=U.cameras;ye(U,Ie);for(let He=0;He<Re.length;He++)ye(Re[He],Ie);Re.length===2?de(U,w,b):U.projectionMatrix.copy(w.projectionMatrix),Ne(ae,U,Ie)};function Ne(ae,ge,Se){Se===null?ae.matrix.copy(ge.matrixWorld):(ae.matrix.copy(Se.matrixWorld),ae.matrix.invert(),ae.matrix.multiply(ge.matrixWorld)),ae.matrix.decompose(ae.position,ae.quaternion,ae.scale),ae.updateMatrixWorld(!0),ae.projectionMatrix.copy(ge.projectionMatrix),ae.projectionMatrixInverse.copy(ge.projectionMatrixInverse),ae.isPerspectiveCamera&&(ae.fov=po*2*Math.atan(1/ae.projectionMatrix.elements[5]),ae.zoom=1)}this.getCamera=function(){return U},this.getFoveation=function(){if(!(d===null&&p===null))return l},this.setFoveation=function(ae){l=ae,d!==null&&(d.fixedFoveation=ae),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=ae)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(U)},this.getCameraTexture=function(ae){return u[ae]};let Ve=null;function We(ae,ge){if(h=ge.getViewerPose(c||o),g=ge,h!==null){let Se=h.views;p!==null&&(e.setRenderTargetFramebuffer(x,p.framebuffer),e.setRenderTarget(x));let Ie=!1;Se.length!==U.cameras.length&&(U.cameras.length=0,Ie=!0);for(let L=0;L<Se.length;L++){let xe=Se[L],he=null;if(p!==null)he=p.getViewport(xe);else{let fe=f.getViewSubImage(d,xe);he=fe.viewport,L===0&&(e.setRenderTargetTextures(x,fe.colorTexture,fe.depthStencilTexture),e.setRenderTarget(x))}let pe=I[L];pe===void 0&&(pe=new nn,pe.layers.enable(L),pe.viewport=new Et,I[L]=pe),pe.matrix.fromArray(xe.transform.matrix),pe.matrix.decompose(pe.position,pe.quaternion,pe.scale),pe.projectionMatrix.fromArray(xe.projectionMatrix),pe.projectionMatrixInverse.copy(pe.projectionMatrix).invert(),pe.viewport.set(he.x,he.y,he.width,he.height),L===0&&(U.matrix.copy(pe.matrix),U.matrix.decompose(U.position,U.quaternion,U.scale)),Ie===!0&&U.cameras.push(pe)}let Re=s.enabledFeatures;if(Re&&Re.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&y){f=n.getBinding();let L=f.getDepthInformation(Se[0]);L&&L.isValid&&L.texture&&m.init(L,s.renderState)}if(Re&&Re.includes("camera-access")&&y){e.state.unbindTexture(),f=n.getBinding();for(let L=0;L<Se.length;L++){let xe=Se[L].camera;if(xe){let he=u[xe];he||(he=new cr,u[xe]=he);let pe=f.getCameraImage(xe);he.sourceTexture=pe}}}}for(let Se=0;Se<A.length;Se++){let Ie=E[Se],Re=A[Se];Ie!==null&&Re!==void 0&&Re.update(Ie,ge,c||o)}Ve&&Ve(ae,ge),ge.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ge}),g=null}let Ze=new mu;Ze.setAnimationLoop(We),this.setAnimationLoop=function(ae){Ve=ae},this.dispose=function(){}}},Ji=new Dn,Rg=new xt;function Ig(i,e){function t(m,u){m.matrixAutoUpdate===!0&&m.updateMatrix(),u.value.copy(m.matrix)}function n(m,u){u.color.getRGB(m.fogColor.value,$c(i)),u.isFog?(m.fogNear.value=u.near,m.fogFar.value=u.far):u.isFogExp2&&(m.fogDensity.value=u.density)}function s(m,u,M,_,x){u.isMeshBasicMaterial||u.isMeshLambertMaterial?r(m,u):u.isMeshToonMaterial?(r(m,u),f(m,u)):u.isMeshPhongMaterial?(r(m,u),h(m,u)):u.isMeshStandardMaterial?(r(m,u),d(m,u),u.isMeshPhysicalMaterial&&p(m,u,x)):u.isMeshMatcapMaterial?(r(m,u),g(m,u)):u.isMeshDepthMaterial?r(m,u):u.isMeshDistanceMaterial?(r(m,u),y(m,u)):u.isMeshNormalMaterial?r(m,u):u.isLineBasicMaterial?(o(m,u),u.isLineDashedMaterial&&a(m,u)):u.isPointsMaterial?l(m,u,M,_):u.isSpriteMaterial?c(m,u):u.isShadowMaterial?(m.color.value.copy(u.color),m.opacity.value=u.opacity):u.isShaderMaterial&&(u.uniformsNeedUpdate=!1)}function r(m,u){m.opacity.value=u.opacity,u.color&&m.diffuse.value.copy(u.color),u.emissive&&m.emissive.value.copy(u.emissive).multiplyScalar(u.emissiveIntensity),u.map&&(m.map.value=u.map,t(u.map,m.mapTransform)),u.alphaMap&&(m.alphaMap.value=u.alphaMap,t(u.alphaMap,m.alphaMapTransform)),u.bumpMap&&(m.bumpMap.value=u.bumpMap,t(u.bumpMap,m.bumpMapTransform),m.bumpScale.value=u.bumpScale,u.side===$t&&(m.bumpScale.value*=-1)),u.normalMap&&(m.normalMap.value=u.normalMap,t(u.normalMap,m.normalMapTransform),m.normalScale.value.copy(u.normalScale),u.side===$t&&m.normalScale.value.negate()),u.displacementMap&&(m.displacementMap.value=u.displacementMap,t(u.displacementMap,m.displacementMapTransform),m.displacementScale.value=u.displacementScale,m.displacementBias.value=u.displacementBias),u.emissiveMap&&(m.emissiveMap.value=u.emissiveMap,t(u.emissiveMap,m.emissiveMapTransform)),u.specularMap&&(m.specularMap.value=u.specularMap,t(u.specularMap,m.specularMapTransform)),u.alphaTest>0&&(m.alphaTest.value=u.alphaTest);let M=e.get(u),_=M.envMap,x=M.envMapRotation;_&&(m.envMap.value=_,Ji.copy(x),Ji.x*=-1,Ji.y*=-1,Ji.z*=-1,_.isCubeTexture&&_.isRenderTargetTexture===!1&&(Ji.y*=-1,Ji.z*=-1),m.envMapRotation.value.setFromMatrix4(Rg.makeRotationFromEuler(Ji)),m.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=u.reflectivity,m.ior.value=u.ior,m.refractionRatio.value=u.refractionRatio),u.lightMap&&(m.lightMap.value=u.lightMap,m.lightMapIntensity.value=u.lightMapIntensity,t(u.lightMap,m.lightMapTransform)),u.aoMap&&(m.aoMap.value=u.aoMap,m.aoMapIntensity.value=u.aoMapIntensity,t(u.aoMap,m.aoMapTransform))}function o(m,u){m.diffuse.value.copy(u.color),m.opacity.value=u.opacity,u.map&&(m.map.value=u.map,t(u.map,m.mapTransform))}function a(m,u){m.dashSize.value=u.dashSize,m.totalSize.value=u.dashSize+u.gapSize,m.scale.value=u.scale}function l(m,u,M,_){m.diffuse.value.copy(u.color),m.opacity.value=u.opacity,m.size.value=u.size*M,m.scale.value=_*.5,u.map&&(m.map.value=u.map,t(u.map,m.uvTransform)),u.alphaMap&&(m.alphaMap.value=u.alphaMap,t(u.alphaMap,m.alphaMapTransform)),u.alphaTest>0&&(m.alphaTest.value=u.alphaTest)}function c(m,u){m.diffuse.value.copy(u.color),m.opacity.value=u.opacity,m.rotation.value=u.rotation,u.map&&(m.map.value=u.map,t(u.map,m.mapTransform)),u.alphaMap&&(m.alphaMap.value=u.alphaMap,t(u.alphaMap,m.alphaMapTransform)),u.alphaTest>0&&(m.alphaTest.value=u.alphaTest)}function h(m,u){m.specular.value.copy(u.specular),m.shininess.value=Math.max(u.shininess,1e-4)}function f(m,u){u.gradientMap&&(m.gradientMap.value=u.gradientMap)}function d(m,u){m.metalness.value=u.metalness,u.metalnessMap&&(m.metalnessMap.value=u.metalnessMap,t(u.metalnessMap,m.metalnessMapTransform)),m.roughness.value=u.roughness,u.roughnessMap&&(m.roughnessMap.value=u.roughnessMap,t(u.roughnessMap,m.roughnessMapTransform)),u.envMap&&(m.envMapIntensity.value=u.envMapIntensity)}function p(m,u,M){m.ior.value=u.ior,u.sheen>0&&(m.sheenColor.value.copy(u.sheenColor).multiplyScalar(u.sheen),m.sheenRoughness.value=u.sheenRoughness,u.sheenColorMap&&(m.sheenColorMap.value=u.sheenColorMap,t(u.sheenColorMap,m.sheenColorMapTransform)),u.sheenRoughnessMap&&(m.sheenRoughnessMap.value=u.sheenRoughnessMap,t(u.sheenRoughnessMap,m.sheenRoughnessMapTransform))),u.clearcoat>0&&(m.clearcoat.value=u.clearcoat,m.clearcoatRoughness.value=u.clearcoatRoughness,u.clearcoatMap&&(m.clearcoatMap.value=u.clearcoatMap,t(u.clearcoatMap,m.clearcoatMapTransform)),u.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=u.clearcoatRoughnessMap,t(u.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),u.clearcoatNormalMap&&(m.clearcoatNormalMap.value=u.clearcoatNormalMap,t(u.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(u.clearcoatNormalScale),u.side===$t&&m.clearcoatNormalScale.value.negate())),u.dispersion>0&&(m.dispersion.value=u.dispersion),u.iridescence>0&&(m.iridescence.value=u.iridescence,m.iridescenceIOR.value=u.iridescenceIOR,m.iridescenceThicknessMinimum.value=u.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=u.iridescenceThicknessRange[1],u.iridescenceMap&&(m.iridescenceMap.value=u.iridescenceMap,t(u.iridescenceMap,m.iridescenceMapTransform)),u.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=u.iridescenceThicknessMap,t(u.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),u.transmission>0&&(m.transmission.value=u.transmission,m.transmissionSamplerMap.value=M.texture,m.transmissionSamplerSize.value.set(M.width,M.height),u.transmissionMap&&(m.transmissionMap.value=u.transmissionMap,t(u.transmissionMap,m.transmissionMapTransform)),m.thickness.value=u.thickness,u.thicknessMap&&(m.thicknessMap.value=u.thicknessMap,t(u.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=u.attenuationDistance,m.attenuationColor.value.copy(u.attenuationColor)),u.anisotropy>0&&(m.anisotropyVector.value.set(u.anisotropy*Math.cos(u.anisotropyRotation),u.anisotropy*Math.sin(u.anisotropyRotation)),u.anisotropyMap&&(m.anisotropyMap.value=u.anisotropyMap,t(u.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=u.specularIntensity,m.specularColor.value.copy(u.specularColor),u.specularColorMap&&(m.specularColorMap.value=u.specularColorMap,t(u.specularColorMap,m.specularColorMapTransform)),u.specularIntensityMap&&(m.specularIntensityMap.value=u.specularIntensityMap,t(u.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,u){u.matcap&&(m.matcap.value=u.matcap)}function y(m,u){let M=e.get(u).light;m.referencePosition.value.setFromMatrixPosition(M.matrixWorld),m.nearDistance.value=M.shadow.camera.near,m.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Pg(i,e,t,n){let s={},r={},o=[],a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(M,_){let x=_.program;n.uniformBlockBinding(M,x)}function c(M,_){let x=s[M.id];x===void 0&&(g(M),x=h(M),s[M.id]=x,M.addEventListener("dispose",m));let A=_.program;n.updateUBOMapping(M,A);let E=e.render.frame;r[M.id]!==E&&(d(M),r[M.id]=E)}function h(M){let _=f();M.__bindingPointIndex=_;let x=i.createBuffer(),A=M.__size,E=M.usage;return i.bindBuffer(i.UNIFORM_BUFFER,x),i.bufferData(i.UNIFORM_BUFFER,A,E),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,_,x),x}function f(){for(let M=0;M<a;M++)if(o.indexOf(M)===-1)return o.push(M),M;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(M){let _=s[M.id],x=M.uniforms,A=M.__cache;i.bindBuffer(i.UNIFORM_BUFFER,_);for(let E=0,R=x.length;E<R;E++){let P=Array.isArray(x[E])?x[E]:[x[E]];for(let w=0,b=P.length;w<b;w++){let I=P[w];if(p(I,E,w,A)===!0){let U=I.__offset,z=Array.isArray(I.value)?I.value:[I.value],G=0;for(let j=0;j<z.length;j++){let V=z[j],ue=y(V);typeof V=="number"||typeof V=="boolean"?(I.__data[0]=V,i.bufferSubData(i.UNIFORM_BUFFER,U+G,I.__data)):V.isMatrix3?(I.__data[0]=V.elements[0],I.__data[1]=V.elements[1],I.__data[2]=V.elements[2],I.__data[3]=0,I.__data[4]=V.elements[3],I.__data[5]=V.elements[4],I.__data[6]=V.elements[5],I.__data[7]=0,I.__data[8]=V.elements[6],I.__data[9]=V.elements[7],I.__data[10]=V.elements[8],I.__data[11]=0):(V.toArray(I.__data,G),G+=ue.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,U,I.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function p(M,_,x,A){let E=M.value,R=_+"_"+x;if(A[R]===void 0)return typeof E=="number"||typeof E=="boolean"?A[R]=E:A[R]=E.clone(),!0;{let P=A[R];if(typeof E=="number"||typeof E=="boolean"){if(P!==E)return A[R]=E,!0}else if(P.equals(E)===!1)return P.copy(E),!0}return!1}function g(M){let _=M.uniforms,x=0,A=16;for(let R=0,P=_.length;R<P;R++){let w=Array.isArray(_[R])?_[R]:[_[R]];for(let b=0,I=w.length;b<I;b++){let U=w[b],z=Array.isArray(U.value)?U.value:[U.value];for(let G=0,j=z.length;G<j;G++){let V=z[G],ue=y(V),J=x%A,ve=J%ue.boundary,de=J+ve;x+=ve,de!==0&&A-de<ue.storage&&(x+=A-de),U.__data=new Float32Array(ue.storage/Float32Array.BYTES_PER_ELEMENT),U.__offset=x,x+=ue.storage}}}let E=x%A;return E>0&&(x+=A-E),M.__size=x,M.__cache={},this}function y(M){let _={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(_.boundary=4,_.storage=4):M.isVector2?(_.boundary=8,_.storage=8):M.isVector3||M.isColor?(_.boundary=16,_.storage=12):M.isVector4?(_.boundary=16,_.storage=16):M.isMatrix3?(_.boundary=48,_.storage=48):M.isMatrix4?(_.boundary=64,_.storage=64):M.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",M),_}function m(M){let _=M.target;_.removeEventListener("dispose",m);let x=o.indexOf(_.__bindingPointIndex);o.splice(x,1),i.deleteBuffer(s[_.id]),delete s[_.id],delete r[_.id]}function u(){for(let M in s)i.deleteBuffer(s[M]);o=[],s={},r={}}return{bind:l,update:c,dispose:u}}var Da=class{constructor(e={}){let{canvas:t=Oh(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:d=!1}=e;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=o;let g=new Uint32Array(4),y=new Int32Array(4),m=null,u=null,M=[],_=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ni,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let x=this,A=!1;this._outputColorSpace=hn;let E=0,R=0,P=null,w=-1,b=null,I=new Et,U=new Et,z=null,G=new ot(0),j=0,V=t.width,ue=t.height,J=1,ve=null,de=null,ye=new Et(0,0,V,ue),Ne=new Et(0,0,V,ue),Ve=!1,We=new Ms,Ze=!1,ae=!1,ge=new xt,Se=new k,Ie=new Et,Re={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},He=!1;function Qe(){return P===null?J:1}let L=n;function xe(T,Z){return t.getContext(T,Z)}try{let T={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:f};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"180"}`),t.addEventListener("webglcontextlost",ie,!1),t.addEventListener("webglcontextrestored",_e,!1),t.addEventListener("webglcontextcreationerror",le,!1),L===null){let Z="webgl2";if(L=xe(Z,T),L===null)throw xe(Z)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(T){throw console.error("THREE.WebGLRenderer: "+T.message),T}let he,pe,fe,Te,be,we,q,ce,S,v,B,Y,ee,W,oe,se,me,D,N,H,re,$,F,O;function C(){he=new Jm(L),he.init(),$=new Tg(L,he),pe=new Hm(L,he,e,$),fe=new wg(L,he),pe.reversedDepthBuffer&&d&&fe.buffers.depth.setReversed(!0),Te=new Km(L),be=new ug,we=new Ag(L,he,fe,be,pe,$,Te),q=new Wm(x),ce=new Zm(x),S=new sd(L),F=new km(L,S),v=new jm(L,S,Te,F),B=new e0(L,v,S,Te),N=new Qm(L,pe,we),se=new Gm(be),Y=new hg(x,q,ce,he,pe,F,se),ee=new Ig(x,be),W=new dg,oe=new vg(he),D=new zm(x,q,ce,fe,B,p,l),me=new bg(x,B,pe),O=new Pg(L,Te,pe,fe),H=new Vm(L,he,Te),re=new $m(L,he,Te),Te.programs=Y.programs,x.capabilities=pe,x.extensions=he,x.properties=be,x.renderLists=W,x.shadowMap=me,x.state=fe,x.info=Te}C();let K=new ml(x,L);this.xr=K,this.getContext=function(){return L},this.getContextAttributes=function(){return L.getContextAttributes()},this.forceContextLoss=function(){let T=he.get("WEBGL_lose_context");T&&T.loseContext()},this.forceContextRestore=function(){let T=he.get("WEBGL_lose_context");T&&T.restoreContext()},this.getPixelRatio=function(){return J},this.setPixelRatio=function(T){T!==void 0&&(J=T,this.setSize(V,ue,!1))},this.getSize=function(T){return T.set(V,ue)},this.setSize=function(T,Z,ne=!0){if(K.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}V=T,ue=Z,t.width=Math.floor(T*J),t.height=Math.floor(Z*J),ne===!0&&(t.style.width=T+"px",t.style.height=Z+"px"),this.setViewport(0,0,T,Z)},this.getDrawingBufferSize=function(T){return T.set(V*J,ue*J).floor()},this.setDrawingBufferSize=function(T,Z,ne){V=T,ue=Z,J=ne,t.width=Math.floor(T*ne),t.height=Math.floor(Z*ne),this.setViewport(0,0,T,Z)},this.getCurrentViewport=function(T){return T.copy(I)},this.getViewport=function(T){return T.copy(ye)},this.setViewport=function(T,Z,ne,te){T.isVector4?ye.set(T.x,T.y,T.z,T.w):ye.set(T,Z,ne,te),fe.viewport(I.copy(ye).multiplyScalar(J).round())},this.getScissor=function(T){return T.copy(Ne)},this.setScissor=function(T,Z,ne,te){T.isVector4?Ne.set(T.x,T.y,T.z,T.w):Ne.set(T,Z,ne,te),fe.scissor(U.copy(Ne).multiplyScalar(J).round())},this.getScissorTest=function(){return Ve},this.setScissorTest=function(T){fe.setScissorTest(Ve=T)},this.setOpaqueSort=function(T){ve=T},this.setTransparentSort=function(T){de=T},this.getClearColor=function(T){return T.copy(D.getClearColor())},this.setClearColor=function(){D.setClearColor(...arguments)},this.getClearAlpha=function(){return D.getClearAlpha()},this.setClearAlpha=function(){D.setClearAlpha(...arguments)},this.clear=function(T=!0,Z=!0,ne=!0){let te=0;if(T){let X=!1;if(P!==null){let Ae=P.texture.format;X=Ae===ea||Ae===Qo||Ae===Ko}if(X){let Ae=P.texture.type,De=Ae===Nn||Ae===Ci||Ae===As||Ae===Es||Ae===jo||Ae===$o,Me=D.getClearColor(),Ee=D.getClearAlpha(),ke=Me.r,Oe=Me.g,Fe=Me.b;De?(g[0]=ke,g[1]=Oe,g[2]=Fe,g[3]=Ee,L.clearBufferuiv(L.COLOR,0,g)):(y[0]=ke,y[1]=Oe,y[2]=Fe,y[3]=Ee,L.clearBufferiv(L.COLOR,0,y))}else te|=L.COLOR_BUFFER_BIT}Z&&(te|=L.DEPTH_BUFFER_BIT),ne&&(te|=L.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),L.clear(te)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",ie,!1),t.removeEventListener("webglcontextrestored",_e,!1),t.removeEventListener("webglcontextcreationerror",le,!1),D.dispose(),W.dispose(),oe.dispose(),be.dispose(),q.dispose(),ce.dispose(),B.dispose(),F.dispose(),O.dispose(),Y.dispose(),K.dispose(),K.removeEventListener("sessionstart",et),K.removeEventListener("sessionend",Mt),ze.stop()};function ie(T){T.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),A=!0}function _e(){console.log("THREE.WebGLRenderer: Context Restored."),A=!1;let T=Te.autoReset,Z=me.enabled,ne=me.autoUpdate,te=me.needsUpdate,X=me.type;C(),Te.autoReset=T,me.enabled=Z,me.autoUpdate=ne,me.needsUpdate=te,me.type=X}function le(T){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",T.statusMessage)}function Q(T){let Z=T.target;Z.removeEventListener("dispose",Q),Ce(Z)}function Ce(T){Le(T),be.remove(T)}function Le(T){let Z=be.get(T).programs;Z!==void 0&&(Z.forEach(function(ne){Y.releaseProgram(ne)}),T.isShaderMaterial&&Y.releaseShaderCache(T))}this.renderBufferDirect=function(T,Z,ne,te,X,Ae){Z===null&&(Z=Re);let De=X.isMesh&&X.matrixWorld.determinant()<0,Me=Ut(T,Z,ne,te,X);fe.setMaterial(te,De);let Ee=ne.index,ke=1;if(te.wireframe===!0){if(Ee=v.getWireframeAttribute(ne),Ee===void 0)return;ke=2}let Oe=ne.drawRange,Fe=ne.attributes.position,$e=Oe.start*ke,ut=(Oe.start+Oe.count)*ke;Ae!==null&&($e=Math.max($e,Ae.start*ke),ut=Math.min(ut,(Ae.start+Ae.count)*ke)),Ee!==null?($e=Math.max($e,0),ut=Math.min(ut,Ee.count)):Fe!=null&&($e=Math.max($e,0),ut=Math.min(ut,Fe.count));let gt=ut-$e;if(gt<0||gt===1/0)return;F.setup(X,te,Me,ne,Ee);let dt,ft=H;if(Ee!==null&&(dt=S.get(Ee),ft=re,ft.setIndex(dt)),X.isMesh)te.wireframe===!0?(fe.setLineWidth(te.wireframeLinewidth*Qe()),ft.setMode(L.LINES)):ft.setMode(L.TRIANGLES);else if(X.isLine){let qe=te.linewidth;qe===void 0&&(qe=1),fe.setLineWidth(qe*Qe()),X.isLineSegments?ft.setMode(L.LINES):X.isLineLoop?ft.setMode(L.LINE_LOOP):ft.setMode(L.LINE_STRIP)}else X.isPoints?ft.setMode(L.POINTS):X.isSprite&&ft.setMode(L.TRIANGLES);if(X.isBatchedMesh)if(X._multiDrawInstances!==null)_s("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),ft.renderMultiDrawInstances(X._multiDrawStarts,X._multiDrawCounts,X._multiDrawCount,X._multiDrawInstances);else if(he.get("WEBGL_multi_draw"))ft.renderMultiDraw(X._multiDrawStarts,X._multiDrawCounts,X._multiDrawCount);else{let qe=X._multiDrawStarts,wt=X._multiDrawCounts,lt=X._multiDrawCount,on=Ee?S.get(Ee).bytesPerElement:1,ns=be.get(te).currentProgram.getUniforms();for(let an=0;an<lt;an++)ns.setValue(L,"_gl_DrawID",an),ft.render(qe[an]/on,wt[an])}else if(X.isInstancedMesh)ft.renderInstances($e,gt,X.count);else if(ne.isInstancedBufferGeometry){let qe=ne._maxInstanceCount!==void 0?ne._maxInstanceCount:1/0,wt=Math.min(ne.instanceCount,qe);ft.renderInstances($e,gt,wt)}else ft.render($e,gt)};function Ge(T,Z,ne){T.transparent===!0&&T.side===bn&&T.forceSinglePass===!1?(T.side=$t,T.needsUpdate=!0,St(T,Z,ne),T.side=$n,T.needsUpdate=!0,St(T,Z,ne),T.side=bn):St(T,Z,ne)}this.compile=function(T,Z,ne=null){ne===null&&(ne=T),u=oe.get(ne),u.init(Z),_.push(u),ne.traverseVisible(function(X){X.isLight&&X.layers.test(Z.layers)&&(u.pushLight(X),X.castShadow&&u.pushShadow(X))}),T!==ne&&T.traverseVisible(function(X){X.isLight&&X.layers.test(Z.layers)&&(u.pushLight(X),X.castShadow&&u.pushShadow(X))}),u.setupLights();let te=new Set;return T.traverse(function(X){if(!(X.isMesh||X.isPoints||X.isLine||X.isSprite))return;let Ae=X.material;if(Ae)if(Array.isArray(Ae))for(let De=0;De<Ae.length;De++){let Me=Ae[De];Ge(Me,ne,X),te.add(Me)}else Ge(Ae,ne,X),te.add(Ae)}),u=_.pop(),te},this.compileAsync=function(T,Z,ne=null){let te=this.compile(T,Z,ne);return new Promise(X=>{function Ae(){if(te.forEach(function(De){be.get(De).currentProgram.isReady()&&te.delete(De)}),te.size===0){X(T);return}setTimeout(Ae,10)}he.get("KHR_parallel_shader_compile")!==null?Ae():setTimeout(Ae,10)})};let Be=null;function Ye(T){Be&&Be(T)}function et(){ze.stop()}function Mt(){ze.start()}let ze=new mu;ze.setAnimationLoop(Ye),typeof self<"u"&&ze.setContext(self),this.setAnimationLoop=function(T){Be=T,K.setAnimationLoop(T),T===null?ze.stop():ze.start()},K.addEventListener("sessionstart",et),K.addEventListener("sessionend",Mt),this.render=function(T,Z){if(Z!==void 0&&Z.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(A===!0)return;if(T.matrixWorldAutoUpdate===!0&&T.updateMatrixWorld(),Z.parent===null&&Z.matrixWorldAutoUpdate===!0&&Z.updateMatrixWorld(),K.enabled===!0&&K.isPresenting===!0&&(K.cameraAutoUpdate===!0&&K.updateCamera(Z),Z=K.getCamera()),T.isScene===!0&&T.onBeforeRender(x,T,Z,P),u=oe.get(T,_.length),u.init(Z),_.push(u),ge.multiplyMatrices(Z.projectionMatrix,Z.matrixWorldInverse),We.setFromProjectionMatrix(ge,Pn,Z.reversedDepth),ae=this.localClippingEnabled,Ze=se.init(this.clippingPlanes,ae),m=W.get(T,M.length),m.init(),M.push(m),K.enabled===!0&&K.isPresenting===!0){let Ae=x.xr.getDepthSensingMesh();Ae!==null&&Je(Ae,Z,-1/0,x.sortObjects)}Je(T,Z,0,x.sortObjects),m.finish(),x.sortObjects===!0&&m.sort(ve,de),He=K.enabled===!1||K.isPresenting===!1||K.hasDepthSensing()===!1,He&&D.addToRenderList(m,T),this.info.render.frame++,Ze===!0&&se.beginShadows();let ne=u.state.shadowsArray;me.render(ne,T,Z),Ze===!0&&se.endShadows(),this.info.autoReset===!0&&this.info.reset();let te=m.opaque,X=m.transmissive;if(u.setupLights(),Z.isArrayCamera){let Ae=Z.cameras;if(X.length>0)for(let De=0,Me=Ae.length;De<Me;De++){let Ee=Ae[De];pt(te,X,T,Ee)}He&&D.render(T);for(let De=0,Me=Ae.length;De<Me;De++){let Ee=Ae[De];rt(m,T,Ee,Ee.viewport)}}else X.length>0&&pt(te,X,T,Z),He&&D.render(T),rt(m,T,Z);P!==null&&R===0&&(we.updateMultisampleRenderTarget(P),we.updateRenderTargetMipmap(P)),T.isScene===!0&&T.onAfterRender(x,T,Z),F.resetDefaultState(),w=-1,b=null,_.pop(),_.length>0?(u=_[_.length-1],Ze===!0&&se.setGlobalState(x.clippingPlanes,u.state.camera)):u=null,M.pop(),M.length>0?m=M[M.length-1]:m=null};function Je(T,Z,ne,te){if(T.visible===!1)return;if(T.layers.test(Z.layers)){if(T.isGroup)ne=T.renderOrder;else if(T.isLOD)T.autoUpdate===!0&&T.update(Z);else if(T.isLight)u.pushLight(T),T.castShadow&&u.pushShadow(T);else if(T.isSprite){if(!T.frustumCulled||We.intersectsSprite(T)){te&&Ie.setFromMatrixPosition(T.matrixWorld).applyMatrix4(ge);let De=B.update(T),Me=T.material;Me.visible&&m.push(T,De,Me,ne,Ie.z,null)}}else if((T.isMesh||T.isLine||T.isPoints)&&(!T.frustumCulled||We.intersectsObject(T))){let De=B.update(T),Me=T.material;if(te&&(T.boundingSphere!==void 0?(T.boundingSphere===null&&T.computeBoundingSphere(),Ie.copy(T.boundingSphere.center)):(De.boundingSphere===null&&De.computeBoundingSphere(),Ie.copy(De.boundingSphere.center)),Ie.applyMatrix4(T.matrixWorld).applyMatrix4(ge)),Array.isArray(Me)){let Ee=De.groups;for(let ke=0,Oe=Ee.length;ke<Oe;ke++){let Fe=Ee[ke],$e=Me[Fe.materialIndex];$e&&$e.visible&&m.push(T,De,$e,ne,Ie.z,Fe)}}else Me.visible&&m.push(T,De,Me,ne,Ie.z,null)}}let Ae=T.children;for(let De=0,Me=Ae.length;De<Me;De++)Je(Ae[De],Z,ne,te)}function rt(T,Z,ne,te){let X=T.opaque,Ae=T.transmissive,De=T.transparent;u.setupLightsView(ne),Ze===!0&&se.setGlobalState(x.clippingPlanes,ne),te&&fe.viewport(I.copy(te)),X.length>0&&je(X,Z,ne),Ae.length>0&&je(Ae,Z,ne),De.length>0&&je(De,Z,ne),fe.buffers.depth.setTest(!0),fe.buffers.depth.setMask(!0),fe.buffers.color.setMask(!0),fe.setPolygonOffset(!1)}function pt(T,Z,ne,te){if((ne.isScene===!0?ne.overrideMaterial:null)!==null)return;u.state.transmissionRenderTarget[te.id]===void 0&&(u.state.transmissionRenderTarget[te.id]=new Bn(1,1,{generateMipmaps:!0,type:he.has("EXT_color_buffer_half_float")||he.has("EXT_color_buffer_float")?Ts:Nn,minFilter:Ei,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ct.workingColorSpace}));let Ae=u.state.transmissionRenderTarget[te.id],De=te.viewport||I;Ae.setSize(De.z*x.transmissionResolutionScale,De.w*x.transmissionResolutionScale);let Me=x.getRenderTarget(),Ee=x.getActiveCubeFace(),ke=x.getActiveMipmapLevel();x.setRenderTarget(Ae),x.getClearColor(G),j=x.getClearAlpha(),j<1&&x.setClearColor(16777215,.5),x.clear(),He&&D.render(ne);let Oe=x.toneMapping;x.toneMapping=ni;let Fe=te.viewport;if(te.viewport!==void 0&&(te.viewport=void 0),u.setupLightsView(te),Ze===!0&&se.setGlobalState(x.clippingPlanes,te),je(T,ne,te),we.updateMultisampleRenderTarget(Ae),we.updateRenderTargetMipmap(Ae),he.has("WEBGL_multisampled_render_to_texture")===!1){let $e=!1;for(let ut=0,gt=Z.length;ut<gt;ut++){let dt=Z[ut],ft=dt.object,qe=dt.geometry,wt=dt.material,lt=dt.group;if(wt.side===bn&&ft.layers.test(te.layers)){let on=wt.side;wt.side=$t,wt.needsUpdate=!0,mt(ft,ne,te,qe,wt,lt),wt.side=on,wt.needsUpdate=!0,$e=!0}}$e===!0&&(we.updateMultisampleRenderTarget(Ae),we.updateRenderTargetMipmap(Ae))}x.setRenderTarget(Me,Ee,ke),x.setClearColor(G,j),Fe!==void 0&&(te.viewport=Fe),x.toneMapping=Oe}function je(T,Z,ne){let te=Z.isScene===!0?Z.overrideMaterial:null;for(let X=0,Ae=T.length;X<Ae;X++){let De=T[X],Me=De.object,Ee=De.geometry,ke=De.group,Oe=De.material;Oe.allowOverride===!0&&te!==null&&(Oe=te),Me.layers.test(ne.layers)&&mt(Me,Z,ne,Ee,Oe,ke)}}function mt(T,Z,ne,te,X,Ae){T.onBeforeRender(x,Z,ne,te,X,Ae),T.modelViewMatrix.multiplyMatrices(ne.matrixWorldInverse,T.matrixWorld),T.normalMatrix.getNormalMatrix(T.modelViewMatrix),X.onBeforeRender(x,Z,ne,te,T,Ae),X.transparent===!0&&X.side===bn&&X.forceSinglePass===!1?(X.side=$t,X.needsUpdate=!0,x.renderBufferDirect(ne,Z,te,X,T,Ae),X.side=$n,X.needsUpdate=!0,x.renderBufferDirect(ne,Z,te,X,T,Ae),X.side=bn):x.renderBufferDirect(ne,Z,te,X,T,Ae),T.onAfterRender(x,Z,ne,te,X,Ae)}function St(T,Z,ne){Z.isScene!==!0&&(Z=Re);let te=be.get(T),X=u.state.lights,Ae=u.state.shadowsArray,De=X.state.version,Me=Y.getParameters(T,X.state,Ae,Z,ne),Ee=Y.getProgramCacheKey(Me),ke=te.programs;te.environment=T.isMeshStandardMaterial?Z.environment:null,te.fog=Z.fog,te.envMap=(T.isMeshStandardMaterial?ce:q).get(T.envMap||te.environment),te.envMapRotation=te.environment!==null&&T.envMap===null?Z.environmentRotation:T.envMapRotation,ke===void 0&&(T.addEventListener("dispose",Q),ke=new Map,te.programs=ke);let Oe=ke.get(Ee);if(Oe!==void 0){if(te.currentProgram===Oe&&te.lightsStateVersion===De)return Qt(T,Me),Oe}else Me.uniforms=Y.getUniforms(T),T.onBeforeCompile(Me,x),Oe=Y.acquireProgram(Me,Ee),ke.set(Ee,Oe),te.uniforms=Me.uniforms;let Fe=te.uniforms;return(!T.isShaderMaterial&&!T.isRawShaderMaterial||T.clipping===!0)&&(Fe.clippingPlanes=se.uniform),Qt(T,Me),te.needsLights=Xt(T),te.lightsStateVersion=De,te.needsLights&&(Fe.ambientLightColor.value=X.state.ambient,Fe.lightProbe.value=X.state.probe,Fe.directionalLights.value=X.state.directional,Fe.directionalLightShadows.value=X.state.directionalShadow,Fe.spotLights.value=X.state.spot,Fe.spotLightShadows.value=X.state.spotShadow,Fe.rectAreaLights.value=X.state.rectArea,Fe.ltc_1.value=X.state.rectAreaLTC1,Fe.ltc_2.value=X.state.rectAreaLTC2,Fe.pointLights.value=X.state.point,Fe.pointLightShadows.value=X.state.pointShadow,Fe.hemisphereLights.value=X.state.hemi,Fe.directionalShadowMap.value=X.state.directionalShadowMap,Fe.directionalShadowMatrix.value=X.state.directionalShadowMatrix,Fe.spotShadowMap.value=X.state.spotShadowMap,Fe.spotLightMatrix.value=X.state.spotLightMatrix,Fe.spotLightMap.value=X.state.spotLightMap,Fe.pointShadowMap.value=X.state.pointShadowMap,Fe.pointShadowMatrix.value=X.state.pointShadowMatrix),te.currentProgram=Oe,te.uniformsList=null,Oe}function at(T){if(T.uniformsList===null){let Z=T.currentProgram.getUniforms();T.uniformsList=Ls.seqWithValue(Z.seq,T.uniforms)}return T.uniformsList}function Qt(T,Z){let ne=be.get(T);ne.outputColorSpace=Z.outputColorSpace,ne.batching=Z.batching,ne.batchingColor=Z.batchingColor,ne.instancing=Z.instancing,ne.instancingColor=Z.instancingColor,ne.instancingMorph=Z.instancingMorph,ne.skinning=Z.skinning,ne.morphTargets=Z.morphTargets,ne.morphNormals=Z.morphNormals,ne.morphColors=Z.morphColors,ne.morphTargetsCount=Z.morphTargetsCount,ne.numClippingPlanes=Z.numClippingPlanes,ne.numIntersection=Z.numClipIntersection,ne.vertexAlphas=Z.vertexAlphas,ne.vertexTangents=Z.vertexTangents,ne.toneMapping=Z.toneMapping}function Ut(T,Z,ne,te,X){Z.isScene!==!0&&(Z=Re),we.resetTextureUnits();let Ae=Z.fog,De=te.isMeshStandardMaterial?Z.environment:null,Me=P===null?x.outputColorSpace:P.isXRRenderTarget===!0?P.texture.colorSpace:ki,Ee=(te.isMeshStandardMaterial?ce:q).get(te.envMap||De),ke=te.vertexColors===!0&&!!ne.attributes.color&&ne.attributes.color.itemSize===4,Oe=!!ne.attributes.tangent&&(!!te.normalMap||te.anisotropy>0),Fe=!!ne.morphAttributes.position,$e=!!ne.morphAttributes.normal,ut=!!ne.morphAttributes.color,gt=ni;te.toneMapped&&(P===null||P.isXRRenderTarget===!0)&&(gt=x.toneMapping);let dt=ne.morphAttributes.position||ne.morphAttributes.normal||ne.morphAttributes.color,ft=dt!==void 0?dt.length:0,qe=be.get(te),wt=u.state.lights;if(Ze===!0&&(ae===!0||T!==b)){let Jt=T===b&&te.id===w;se.setState(te,T,Jt)}let lt=!1;te.version===qe.__version?(qe.needsLights&&qe.lightsStateVersion!==wt.state.version||qe.outputColorSpace!==Me||X.isBatchedMesh&&qe.batching===!1||!X.isBatchedMesh&&qe.batching===!0||X.isBatchedMesh&&qe.batchingColor===!0&&X.colorTexture===null||X.isBatchedMesh&&qe.batchingColor===!1&&X.colorTexture!==null||X.isInstancedMesh&&qe.instancing===!1||!X.isInstancedMesh&&qe.instancing===!0||X.isSkinnedMesh&&qe.skinning===!1||!X.isSkinnedMesh&&qe.skinning===!0||X.isInstancedMesh&&qe.instancingColor===!0&&X.instanceColor===null||X.isInstancedMesh&&qe.instancingColor===!1&&X.instanceColor!==null||X.isInstancedMesh&&qe.instancingMorph===!0&&X.morphTexture===null||X.isInstancedMesh&&qe.instancingMorph===!1&&X.morphTexture!==null||qe.envMap!==Ee||te.fog===!0&&qe.fog!==Ae||qe.numClippingPlanes!==void 0&&(qe.numClippingPlanes!==se.numPlanes||qe.numIntersection!==se.numIntersection)||qe.vertexAlphas!==ke||qe.vertexTangents!==Oe||qe.morphTargets!==Fe||qe.morphNormals!==$e||qe.morphColors!==ut||qe.toneMapping!==gt||qe.morphTargetsCount!==ft)&&(lt=!0):(lt=!0,qe.__version=te.version);let on=qe.currentProgram;lt===!0&&(on=St(te,Z,X));let ns=!1,an=!1,zs=!1,At=on.getUniforms(),_n=qe.uniforms;if(fe.useProgram(on.program)&&(ns=!0,an=!0,zs=!0),te.id!==w&&(w=te.id,an=!0),ns||b!==T){fe.buffers.depth.getReversed()&&T.reversedDepth!==!0&&(T._reversedDepth=!0,T.updateProjectionMatrix()),At.setValue(L,"projectionMatrix",T.projectionMatrix),At.setValue(L,"viewMatrix",T.matrixWorldInverse);let en=At.map.cameraPosition;en!==void 0&&en.setValue(L,Se.setFromMatrixPosition(T.matrixWorld)),pe.logarithmicDepthBuffer&&At.setValue(L,"logDepthBufFC",2/(Math.log(T.far+1)/Math.LN2)),(te.isMeshPhongMaterial||te.isMeshToonMaterial||te.isMeshLambertMaterial||te.isMeshBasicMaterial||te.isMeshStandardMaterial||te.isShaderMaterial)&&At.setValue(L,"isOrthographic",T.isOrthographicCamera===!0),b!==T&&(b=T,an=!0,zs=!0)}if(X.isSkinnedMesh){At.setOptional(L,X,"bindMatrix"),At.setOptional(L,X,"bindMatrixInverse");let Jt=X.skeleton;Jt&&(Jt.boneTexture===null&&Jt.computeBoneTexture(),At.setValue(L,"boneTexture",Jt.boneTexture,we))}X.isBatchedMesh&&(At.setOptional(L,X,"batchingTexture"),At.setValue(L,"batchingTexture",X._matricesTexture,we),At.setOptional(L,X,"batchingIdTexture"),At.setValue(L,"batchingIdTexture",X._indirectTexture,we),At.setOptional(L,X,"batchingColorTexture"),X._colorsTexture!==null&&At.setValue(L,"batchingColorTexture",X._colorsTexture,we));let xn=ne.morphAttributes;if((xn.position!==void 0||xn.normal!==void 0||xn.color!==void 0)&&N.update(X,ne,on),(an||qe.receiveShadow!==X.receiveShadow)&&(qe.receiveShadow=X.receiveShadow,At.setValue(L,"receiveShadow",X.receiveShadow)),te.isMeshGouraudMaterial&&te.envMap!==null&&(_n.envMap.value=Ee,_n.flipEnvMap.value=Ee.isCubeTexture&&Ee.isRenderTargetTexture===!1?-1:1),te.isMeshStandardMaterial&&te.envMap===null&&Z.environment!==null&&(_n.envMapIntensity.value=Z.environmentIntensity),an&&(At.setValue(L,"toneMappingExposure",x.toneMappingExposure),qe.needsLights&&gn(_n,zs),Ae&&te.fog===!0&&ee.refreshFogUniforms(_n,Ae),ee.refreshMaterialUniforms(_n,te,J,ue,u.state.transmissionRenderTarget[T.id]),Ls.upload(L,at(qe),_n,we)),te.isShaderMaterial&&te.uniformsNeedUpdate===!0&&(Ls.upload(L,at(qe),_n,we),te.uniformsNeedUpdate=!1),te.isSpriteMaterial&&At.setValue(L,"center",X.center),At.setValue(L,"modelViewMatrix",X.modelViewMatrix),At.setValue(L,"normalMatrix",X.normalMatrix),At.setValue(L,"modelMatrix",X.matrixWorld),te.isShaderMaterial||te.isRawShaderMaterial){let Jt=te.uniformsGroups;for(let en=0,qa=Jt.length;en<qa;en++){let Li=Jt[en];O.update(Li,on),O.bind(Li,on)}}return on}function gn(T,Z){T.ambientLightColor.needsUpdate=Z,T.lightProbe.needsUpdate=Z,T.directionalLights.needsUpdate=Z,T.directionalLightShadows.needsUpdate=Z,T.pointLights.needsUpdate=Z,T.pointLightShadows.needsUpdate=Z,T.spotLights.needsUpdate=Z,T.spotLightShadows.needsUpdate=Z,T.rectAreaLights.needsUpdate=Z,T.hemisphereLights.needsUpdate=Z}function Xt(T){return T.isMeshLambertMaterial||T.isMeshToonMaterial||T.isMeshPhongMaterial||T.isMeshStandardMaterial||T.isShadowMaterial||T.isShaderMaterial&&T.lights===!0}this.getActiveCubeFace=function(){return E},this.getActiveMipmapLevel=function(){return R},this.getRenderTarget=function(){return P},this.setRenderTargetTextures=function(T,Z,ne){let te=be.get(T);te.__autoAllocateDepthBuffer=T.resolveDepthBuffer===!1,te.__autoAllocateDepthBuffer===!1&&(te.__useRenderToTexture=!1),be.get(T.texture).__webglTexture=Z,be.get(T.depthTexture).__webglTexture=te.__autoAllocateDepthBuffer?void 0:ne,te.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(T,Z){let ne=be.get(T);ne.__webglFramebuffer=Z,ne.__useDefaultFramebuffer=Z===void 0};let Rt=L.createFramebuffer();this.setRenderTarget=function(T,Z=0,ne=0){P=T,E=Z,R=ne;let te=!0,X=null,Ae=!1,De=!1;if(T){let Ee=be.get(T);if(Ee.__useDefaultFramebuffer!==void 0)fe.bindFramebuffer(L.FRAMEBUFFER,null),te=!1;else if(Ee.__webglFramebuffer===void 0)we.setupRenderTarget(T);else if(Ee.__hasExternalTextures)we.rebindTextures(T,be.get(T.texture).__webglTexture,be.get(T.depthTexture).__webglTexture);else if(T.depthBuffer){let Fe=T.depthTexture;if(Ee.__boundDepthTexture!==Fe){if(Fe!==null&&be.has(Fe)&&(T.width!==Fe.image.width||T.height!==Fe.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");we.setupDepthRenderbuffer(T)}}let ke=T.texture;(ke.isData3DTexture||ke.isDataArrayTexture||ke.isCompressedArrayTexture)&&(De=!0);let Oe=be.get(T).__webglFramebuffer;T.isWebGLCubeRenderTarget?(Array.isArray(Oe[Z])?X=Oe[Z][ne]:X=Oe[Z],Ae=!0):T.samples>0&&we.useMultisampledRTT(T)===!1?X=be.get(T).__webglMultisampledFramebuffer:Array.isArray(Oe)?X=Oe[ne]:X=Oe,I.copy(T.viewport),U.copy(T.scissor),z=T.scissorTest}else I.copy(ye).multiplyScalar(J).floor(),U.copy(Ne).multiplyScalar(J).floor(),z=Ve;if(ne!==0&&(X=Rt),fe.bindFramebuffer(L.FRAMEBUFFER,X)&&te&&fe.drawBuffers(T,X),fe.viewport(I),fe.scissor(U),fe.setScissorTest(z),Ae){let Ee=be.get(T.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_CUBE_MAP_POSITIVE_X+Z,Ee.__webglTexture,ne)}else if(De){let Ee=Z;for(let ke=0;ke<T.textures.length;ke++){let Oe=be.get(T.textures[ke]);L.framebufferTextureLayer(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0+ke,Oe.__webglTexture,ne,Ee)}}else if(T!==null&&ne!==0){let Ee=be.get(T.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,Ee.__webglTexture,ne)}w=-1},this.readRenderTargetPixels=function(T,Z,ne,te,X,Ae,De,Me=0){if(!(T&&T.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ee=be.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&De!==void 0&&(Ee=Ee[De]),Ee){fe.bindFramebuffer(L.FRAMEBUFFER,Ee);try{let ke=T.textures[Me],Oe=ke.format,Fe=ke.type;if(!pe.textureFormatReadable(Oe)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!pe.textureTypeReadable(Fe)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}Z>=0&&Z<=T.width-te&&ne>=0&&ne<=T.height-X&&(T.textures.length>1&&L.readBuffer(L.COLOR_ATTACHMENT0+Me),L.readPixels(Z,ne,te,X,$.convert(Oe),$.convert(Fe),Ae))}finally{let ke=P!==null?be.get(P).__webglFramebuffer:null;fe.bindFramebuffer(L.FRAMEBUFFER,ke)}}},this.readRenderTargetPixelsAsync=async function(T,Z,ne,te,X,Ae,De,Me=0){if(!(T&&T.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ee=be.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&De!==void 0&&(Ee=Ee[De]),Ee)if(Z>=0&&Z<=T.width-te&&ne>=0&&ne<=T.height-X){fe.bindFramebuffer(L.FRAMEBUFFER,Ee);let ke=T.textures[Me],Oe=ke.format,Fe=ke.type;if(!pe.textureFormatReadable(Oe))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!pe.textureTypeReadable(Fe))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let $e=L.createBuffer();L.bindBuffer(L.PIXEL_PACK_BUFFER,$e),L.bufferData(L.PIXEL_PACK_BUFFER,Ae.byteLength,L.STREAM_READ),T.textures.length>1&&L.readBuffer(L.COLOR_ATTACHMENT0+Me),L.readPixels(Z,ne,te,X,$.convert(Oe),$.convert(Fe),0);let ut=P!==null?be.get(P).__webglFramebuffer:null;fe.bindFramebuffer(L.FRAMEBUFFER,ut);let gt=L.fenceSync(L.SYNC_GPU_COMMANDS_COMPLETE,0);return L.flush(),await Bh(L,gt,4),L.bindBuffer(L.PIXEL_PACK_BUFFER,$e),L.getBufferSubData(L.PIXEL_PACK_BUFFER,0,Ae),L.deleteBuffer($e),L.deleteSync(gt),Ae}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(T,Z=null,ne=0){let te=Math.pow(2,-ne),X=Math.floor(T.image.width*te),Ae=Math.floor(T.image.height*te),De=Z!==null?Z.x:0,Me=Z!==null?Z.y:0;we.setTexture2D(T,0),L.copyTexSubImage2D(L.TEXTURE_2D,ne,0,0,De,Me,X,Ae),fe.unbindTexture()};let Ot=L.createFramebuffer(),Vt=L.createFramebuffer();this.copyTextureToTexture=function(T,Z,ne=null,te=null,X=0,Ae=null){Ae===null&&(X!==0?(_s("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),Ae=X,X=0):Ae=0);let De,Me,Ee,ke,Oe,Fe,$e,ut,gt,dt=T.isCompressedTexture?T.mipmaps[Ae]:T.image;if(ne!==null)De=ne.max.x-ne.min.x,Me=ne.max.y-ne.min.y,Ee=ne.isBox3?ne.max.z-ne.min.z:1,ke=ne.min.x,Oe=ne.min.y,Fe=ne.isBox3?ne.min.z:0;else{let xn=Math.pow(2,-X);De=Math.floor(dt.width*xn),Me=Math.floor(dt.height*xn),T.isDataArrayTexture?Ee=dt.depth:T.isData3DTexture?Ee=Math.floor(dt.depth*xn):Ee=1,ke=0,Oe=0,Fe=0}te!==null?($e=te.x,ut=te.y,gt=te.z):($e=0,ut=0,gt=0);let ft=$.convert(Z.format),qe=$.convert(Z.type),wt;Z.isData3DTexture?(we.setTexture3D(Z,0),wt=L.TEXTURE_3D):Z.isDataArrayTexture||Z.isCompressedArrayTexture?(we.setTexture2DArray(Z,0),wt=L.TEXTURE_2D_ARRAY):(we.setTexture2D(Z,0),wt=L.TEXTURE_2D),L.pixelStorei(L.UNPACK_FLIP_Y_WEBGL,Z.flipY),L.pixelStorei(L.UNPACK_PREMULTIPLY_ALPHA_WEBGL,Z.premultiplyAlpha),L.pixelStorei(L.UNPACK_ALIGNMENT,Z.unpackAlignment);let lt=L.getParameter(L.UNPACK_ROW_LENGTH),on=L.getParameter(L.UNPACK_IMAGE_HEIGHT),ns=L.getParameter(L.UNPACK_SKIP_PIXELS),an=L.getParameter(L.UNPACK_SKIP_ROWS),zs=L.getParameter(L.UNPACK_SKIP_IMAGES);L.pixelStorei(L.UNPACK_ROW_LENGTH,dt.width),L.pixelStorei(L.UNPACK_IMAGE_HEIGHT,dt.height),L.pixelStorei(L.UNPACK_SKIP_PIXELS,ke),L.pixelStorei(L.UNPACK_SKIP_ROWS,Oe),L.pixelStorei(L.UNPACK_SKIP_IMAGES,Fe);let At=T.isDataArrayTexture||T.isData3DTexture,_n=Z.isDataArrayTexture||Z.isData3DTexture;if(T.isDepthTexture){let xn=be.get(T),Jt=be.get(Z),en=be.get(xn.__renderTarget),qa=be.get(Jt.__renderTarget);fe.bindFramebuffer(L.READ_FRAMEBUFFER,en.__webglFramebuffer),fe.bindFramebuffer(L.DRAW_FRAMEBUFFER,qa.__webglFramebuffer);for(let Li=0;Li<Ee;Li++)At&&(L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,be.get(T).__webglTexture,X,Fe+Li),L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,be.get(Z).__webglTexture,Ae,gt+Li)),L.blitFramebuffer(ke,Oe,De,Me,$e,ut,De,Me,L.DEPTH_BUFFER_BIT,L.NEAREST);fe.bindFramebuffer(L.READ_FRAMEBUFFER,null),fe.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else if(X!==0||T.isRenderTargetTexture||be.has(T)){let xn=be.get(T),Jt=be.get(Z);fe.bindFramebuffer(L.READ_FRAMEBUFFER,Ot),fe.bindFramebuffer(L.DRAW_FRAMEBUFFER,Vt);for(let en=0;en<Ee;en++)At?L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,xn.__webglTexture,X,Fe+en):L.framebufferTexture2D(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,xn.__webglTexture,X),_n?L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,Jt.__webglTexture,Ae,gt+en):L.framebufferTexture2D(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,Jt.__webglTexture,Ae),X!==0?L.blitFramebuffer(ke,Oe,De,Me,$e,ut,De,Me,L.COLOR_BUFFER_BIT,L.NEAREST):_n?L.copyTexSubImage3D(wt,Ae,$e,ut,gt+en,ke,Oe,De,Me):L.copyTexSubImage2D(wt,Ae,$e,ut,ke,Oe,De,Me);fe.bindFramebuffer(L.READ_FRAMEBUFFER,null),fe.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else _n?T.isDataTexture||T.isData3DTexture?L.texSubImage3D(wt,Ae,$e,ut,gt,De,Me,Ee,ft,qe,dt.data):Z.isCompressedArrayTexture?L.compressedTexSubImage3D(wt,Ae,$e,ut,gt,De,Me,Ee,ft,dt.data):L.texSubImage3D(wt,Ae,$e,ut,gt,De,Me,Ee,ft,qe,dt):T.isDataTexture?L.texSubImage2D(L.TEXTURE_2D,Ae,$e,ut,De,Me,ft,qe,dt.data):T.isCompressedTexture?L.compressedTexSubImage2D(L.TEXTURE_2D,Ae,$e,ut,dt.width,dt.height,ft,dt.data):L.texSubImage2D(L.TEXTURE_2D,Ae,$e,ut,De,Me,ft,qe,dt);L.pixelStorei(L.UNPACK_ROW_LENGTH,lt),L.pixelStorei(L.UNPACK_IMAGE_HEIGHT,on),L.pixelStorei(L.UNPACK_SKIP_PIXELS,ns),L.pixelStorei(L.UNPACK_SKIP_ROWS,an),L.pixelStorei(L.UNPACK_SKIP_IMAGES,zs),Ae===0&&Z.generateMipmaps&&L.generateMipmap(wt),fe.unbindTexture()},this.initRenderTarget=function(T){be.get(T).__webglFramebuffer===void 0&&we.setupRenderTarget(T)},this.initTexture=function(T){T.isCubeTexture?we.setTextureCube(T,0):T.isData3DTexture?we.setTexture3D(T,0):T.isDataArrayTexture||T.isCompressedArrayTexture?we.setTexture2DArray(T,0):we.setTexture2D(T,0),fe.unbindTexture()},this.resetState=function(){E=0,R=0,P=null,fe.reset(),F.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Pn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=ct._getDrawingBufferColorSpace(e),t.unpackColorSpace=ct._getUnpackColorSpace()}};var Lr=new k;function wn(i,e,t,n,s,r){let o=2*Math.PI*s/4,a=Math.max(r-2*s,0),l=Math.PI/4;Lr.copy(e),Lr[n]=0,Lr.normalize();let c=.5*o/(o+a),h=1-Lr.angleTo(i)/l;return Math.sign(Lr[t])===1?h*c:a/(o+a)+c+c*(1-h)}var Ki=class i extends Mn{constructor(e=1,t=1,n=1,s=2,r=.1){let o=s*2+1;if(r=Math.min(e/2,t/2,n/2,r),super(1,1,1,o,o,o),this.type="RoundedBoxGeometry",this.parameters={width:e,height:t,depth:n,segments:s,radius:r},o===1)return;let a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;let l=new k,c=new k,h=new k(e,t,n).divideScalar(2).subScalar(r),f=this.attributes.position.array,d=this.attributes.normal.array,p=this.attributes.uv.array,g=f.length/6,y=new k,m=.5/o;for(let u=0,M=0;u<f.length;u+=3,M+=2)switch(l.fromArray(f,u),c.copy(l),c.x-=Math.sign(c.x)*m,c.y-=Math.sign(c.y)*m,c.z-=Math.sign(c.z)*m,c.normalize(),f[u+0]=h.x*Math.sign(l.x)+c.x*r,f[u+1]=h.y*Math.sign(l.y)+c.y*r,f[u+2]=h.z*Math.sign(l.z)+c.z*r,d[u+0]=c.x,d[u+1]=c.y,d[u+2]=c.z,Math.floor(u/g)){case 0:y.set(1,0,0),p[M+0]=wn(y,c,"z","y",r,n),p[M+1]=1-wn(y,c,"y","z",r,t);break;case 1:y.set(-1,0,0),p[M+0]=1-wn(y,c,"z","y",r,n),p[M+1]=1-wn(y,c,"y","z",r,t);break;case 2:y.set(0,1,0),p[M+0]=1-wn(y,c,"x","z",r,e),p[M+1]=wn(y,c,"z","x",r,n);break;case 3:y.set(0,-1,0),p[M+0]=1-wn(y,c,"x","z",r,e),p[M+1]=1-wn(y,c,"z","x",r,n);break;case 4:y.set(0,0,1),p[M+0]=1-wn(y,c,"x","y",r,e),p[M+1]=1-wn(y,c,"y","x",r,t);break;case 5:y.set(0,0,-1),p[M+0]=wn(y,c,"x","y",r,e),p[M+1]=1-wn(y,c,"y","x",r,t);break}}static fromJSON(e){return new i(e.width,e.height,e.depth,e.segments,e.radius)}};var Lt=Math.PI,{sin:Xe,cos:It,abs:Ii,pow:bu}=Math,yu=16755142,Dg=16741538,Na=16770444,Ri=1060458,Mu=(i,e)=>Math.sign(i)*bu(Ii(i),e),bt=i=>Math.max(0,Math.min(i,1)),Dr=(i,e,t,n=t)=>Math.exp(-((i/t)**2+(e/n)**2)),Us=i=>(i=bt(i),i*i*(3-2*i));function Fa({actors:i,group:e,obj:t,shape:n,shadow:s,view:r,rot:o,box:a}){let l={};function c(q,ce,S=0,v=0,B=0){let Y=new rr;return Y.name=ce,Y.position.set(S,v,B),q.add(Y),l[ce]=Y,Y}let h=c(i,"root"),f=c(h,"body"),d=c(f,"hips"),p=.00206;d.scale.setScalar(p);let g=c(d,"head",0,684,0),y=e(g,0,-684,0),m=c(d,"grip",0,289,335),u=e(m),M=e(d),_=[],x=[],A=[],E=[],R=new k,P=0;function w(q,ce,S,v=.26,B=4){return t(q,n("courier"+P++,()=>ce),S,0,0,0,v,B)}function b(q,ce,S,v,B=.7,Y=()=>0,ee=.26,W=4){let oe=ce.map(()=>new k),se=ce.map(N=>new k(...N)),me=S.map(([N,H,re])=>{let $=se[H].clone().sub(se[N]).cross(se[re].clone().sub(se[N])).normalize();if($.lengthSq())for(let F of[N,H,re])oe[F].add($);return $});oe.forEach(N=>N.normalize());let D=new Map;S.forEach(([N,H,re,$],F)=>{if(!me[F].lengthSq())return;let O=$??v;D.has(O)||D.set(O,{pos:[],n:[],shade:[]});let{pos:C,n:K,shade:ie}=D.get(O);if((q===y||q===d)&&[N,H,re].some(_e=>se[_e].z>112)){let le=function(Q,Ce,Le,Ge){if(!Ge){for(let[ze,Je]of[Q,Ce,Le])C.push(ze.x,ze.y,ze.z),K.push(Je.x,Je.y,Je.z),ie.push(bt(Y(ze.x,ze.y,ze.z)));return}let Be=(ze,Je)=>[ze[0].clone().lerp(Je[0],.5),ze[1].clone().lerp(Je[1],.5)],Ye=Be(Q,Ce),et=Be(Ce,Le),Mt=Be(Le,Q);le(Q,Ye,Mt,Ge-1),le(Ce,et,Ye,Ge-1),le(Le,Mt,et,Ge-1),le(Ye,et,Mt,Ge-1)},_e=[N,H,re].map(Q=>[se[Q],oe[Q].clone().lerp(me[F],B).normalize()]);le(..._e,3);return}for(let _e of[N,H,re]){let le=oe[_e].clone().lerp(me[F],B).normalize();C.push(...ce[_e]),K.push(...le.toArray()),ie.push(bt(Y(...ce[_e])))}});for(let[N,{pos:H,n:re,shade:$}]of D){let F=new Pt;F.setAttribute("position",new st(H,3)),F.setAttribute("normal",new st(re,3)),F.ao=$,w(q,F,N,N===Ri?.95:ee,N===Ri?5:W)}}function I(q,ce,S,v,B,Y,ee,W){let oe=ce.flat(),se=[],me=ce[0].length;for(let D=0;D<ce.length-1;D++)for(let N=0;N<me;N++){let H=D*me+N,re=D*me+(N+1)%me,$=re+me,F=H+me,O=ee?.(N,D);(N+D)%2?se.push([H,re,$,O],[$,F,H,O]):se.push([H,re,F,O],[re,$,F,O])}b(q,oe,se,S,v,B,Y,W)}function U(q,ce,S,v=16,B=1,Y=.72,ee,W=.25){let oe=ce.map(([se,me,D,N=0,H=0,re=0])=>Array.from({length:v},($,F)=>{let O=(F+re)*2*Lt/v;return[N+me*Mu(Xe(O),B),se,H+D*Mu(It(O),B)]}));I(q,oe,S,Y,ee,W)}function z(q,ce,S,v,B,Y,ee,W,oe=12,se=8,me=.68,D,N=.22,H=4){let re=Array.from({length:se+1},($,F)=>{let O=Lt*(F/se-.5);return Array.from({length:oe},(C,K)=>{let ie=(K+F%2*.24)*2*Lt/oe;return[ce+B*It(O)*Xe(ie),S+Y*Xe(O),v+ee*It(O)*It(ie)]})});I(q,re,W,me,D,N,void 0,H)}function G(q,ce,S,v,B,Y,ee,W,oe,se){let me=new Gi(new Mi(ce.map(N=>new k(...N))),B,S,Y,!1),D=Array.from({length:B+1},(N,H)=>Array.from({length:Y},(re,$)=>{let F=(H*(Y+1)+$)*3;return Array.from(me.attributes.position.array.slice(F,F+3))}));I(q,D,v,ee,W,oe,void 0,se)}let j=s(h,.17,-.05,1.58,.72,.22,.002),V=s(h,0,0,1.01,.41,.36,.004);for(let q of[j,V])q.form.col=5457273;U(y,[[365,0,0],[382,174,166],[425,310,280,0,0,.13],[524,404,352,0,0,-.09],[644,432,377,0,0,.08],[756,407,361,0,0,-.12],[849,347,308,0,0,.16],[919,240,225],[960,126,119,0,0,-.16],[969,0,0]],yu,16,.94,.77,(q,ce,S)=>.68*bt((495-ce)/108)+bt(S/120)*(.31*Dr(Ii(q)-198,ce-664,99,98)+.09*Dr(Ii(q)-196,ce-655,117,122)+.18*Dr(q,ce-524,96,24))+.17*Dr(Ii(q)-166,ce-925,120,54),.37);for(let q of[-1,1]){let ce=c(g,q<0?"earL":"earR",q*175,211,0),S=e(ce,-q*175,-895,0);x.push(ce);let v=[],B=[-1,-.85,-.65,-.48,-.245,0,.245,.48,.65,.85,1];for(let W=0;W<11;W++){let se=function(me,D){let N=Ii(me),H=Math.max(0,1-(N/.46)**2),re=1-N**1.54,[$,F,O,C]=[[776,169,177,121],[936,172,166,130],[998+re*61,166,159,124],[1030+re*99,159,153,117],[1041+(N<.5?117+26*H:72*re),154,146,112],[1054+re*154,151,144,106],[1176+re*97,142,117,84],[1276+re*39,135,86,62],[1347+re*12,128,55,42],[1372,125,31,25],[1388,124,0,0]][W],K=[1,1,.92,.72,.405,1,1,1,1,1,1][W],ie=me*(N<.51?K:1);return[q*(F+O*ie),$,18+(D?-1:1)*C*bu(Math.max(0,1-ie*ie),.41)+(D?0:9*H*(W<5))]},oe=[];for(let me of B)oe.push(se(me,!1));for(let me of B.slice(1,-1).reverse())oe.push(se(me,!0));v.push(oe)}I(S,v,yu,.77,(W,oe,se)=>.35*bt((92-Ii(W))/90)*bt((1200-oe)/180)+.09*bt((960-oe)/60),.21,(W,oe)=>oe>=5?Dg:oe<4&&W>=3&&W<7?Na:16755400);let Y=e(y,q*193,674,339);Y.rotation.y=q*.305,A.push(Y);let ee=[];for(let W=0;W<=22;W++){let oe=Lt*(W/22-.5),se=(q<0?-.29:-.54)*It(oe),me=[];for(let D=0;D<32;D++){let N=D<7?-Lt/2+(se+Lt/2)*D/7:D<18?se+(Lt/2-se)*(D-7)/11:Lt/2+Lt*(D-18)/14;me.push([94*It(oe)*Xe(N),96*Xe(oe),54*It(oe)*It(N)])}ee.push(me)}I(Y,ee,Na,.035,(W,oe,se)=>.28*bt(1-se/28),.31,W=>W<7||W>24?Na:Ri)}let ue=e(y,0,535,352);G(ue,[[-83,18,-7],[-74,0,-4],[-52,-10,0],[-24,-8,3],[0,9,4],[24,-8,3],[52,-10,0],[74,0,-4],[83,18,-7]],13.4,Ri,32,10,.08,()=>0,.53,5);for(let q of[-1,1])z(ue,q*83,18,-7,13.5,13.5,13.5,Ri,12,9,.04,()=>0,.53,5);U(d,[[50,0,0],[63,117,101],[107,191,158],[188,230,190],[284,237,196],[359,213,169],[443,158,128],[464,0,0]],16751805,14,.94,.73,(q,ce,S)=>.7*bt((ce-237)/180)+.33*Dr(q,ce-259,193,116)*bt(S/80)+.16*bt((115-ce)/48));for(let q of[-1,1]){let ce=c(d,q<0?"footL":"footR",q*108,0,0);E.push(ce),U(ce,[[0,0,0,0,43],[6,47,89,0,62],[20,61,103,0,60],[43,67,109,0,56],[66,69,100,0,48],[88,70,85,0,20],[111,65,67,0,-1],[134,0,0]],16751037,12,.91,.69,(W,oe,se)=>bt(oe/117)*.65+.31*bt(1-oe/23)),s(h,q*108*p,.08,.239,.276,.69,.006).form.col=6698325;let S=c(d,q<0?"shoulderL":"shoulderR",175*q,333,38);_.push(S);let v=c(S,q<0?"pawL":"pawR",57*q,-157,30);U(S,[[-204,0,0,57*q,31],[-167,59,61,63*q,32],[-123,66,65,53*q,27],[-65,59,57,35*q,14],[-5,47,54,4*q,0],[26,0,0,0,-5]],16751552,11,.94,.71,(W,oe,se)=>.42*bt((oe+75)/93)),z(v,5*q,-15,7,60,56,61,16751552,11,7,.68);let B=e(M),Y=[[153,351,57,49],[186,309,118,74],[192,285,203,81],[167,272,285,74],[127,266,344,58],[99,268,368,38],[86,267,376,0]],ee=Y.map(([W,oe,se,me],D)=>{let[N,,H]=Y[Math.max(0,D-1)],[re,,$]=Y[Math.min(D+1,Y.length-1)],F=Math.atan2(re-N,$-H);return Array.from({length:10},(O,C)=>{let K=C*Lt/5;return[q*(W+me*It(K)*It(F)),oe+me*Xe(K),se-me*It(K)*Xe(F)]})});I(B,ee,16751037,.74,(W,oe,se)=>.38*bt((210-se)/130)+.06*bt((247-oe)/57))}let ve=16774388,de=16775927,ye=[[-141,-103,0],[141,-103,0],[141,103,0],[-141,103,0]],Ne=[...ye,...ye.map(([q,ce])=>[q,ce,-14])],Ve=[[0,1,2],[2,3,0],[6,5,4],[4,7,6]];for(let q=0;q<4;q++){let ce=(q+1)%4;Ve.push([ce,q,q+4],[ce,q+4,ce+4])}b(u,Ne,Ve,ve,1,(q,ce)=>.054+.09*bt(-ce/120),.12);for(let q=0;q<6;q++){let ce=82+q*2.35;b(u,[[-141,ce,1+q],[0,ce-114,1+q],[141,ce,1+q],[141,ce+3,1+q],[-141,ce+3,1+q]],[[0,1,2],[0,2,3],[0,3,4]],ve,1,()=>.078+q*.048,.05)}b(u,[[-141,103,10],[-140,94,10],[-4,-11,13],[4,-11,13],[140,94,10],[141,103,10],[0,102,11]],[[0,1,6],[1,2,6],[2,3,6],[3,4,6],[4,5,6]],de,1,()=>0,.29);let We=c(d,"tail",0,122,-139),ae=[[0,17,0,0,41,42],[120,-4,-81,6,49,52],[231,5,-106,-12,56,54],[333,39,-92,-30,56,57],[412,99,-56,-49,41,59],[460,191,-5,-60,22,62],[484,303,48,-65,9,65],[493,418,89,-66,5,68],[505,515,127,-70,19,72],[532,587,164,-74,45,87],[571,623,191,-62,76,108],[617,649,213,-44,105,126],[669,665,232,-22,113,134],[724,665,248,2,125,132],[770,650,260,24,121,117],[810,626,270,30,97,87],[841,607,276,24,62,54],[861,598,279,0,0,0]].map(([q,ce,S,v,B,Y])=>Array.from({length:12},(ee,W)=>{let oe=W*Lt/6;return[q+v*It(oe),ce+B*It(oe),S+Y*Xe(oe)]}));I(We,ae,16354229,.69,(q,ce)=>.38*bt((276-q)/160)+.08*bt((ce-460)/70)*bt((620-ce)/90),.26,ge);function ge(q,ce){return ce>=10?Na:16354229}let Se=c(m,"book");for(let q of[-1,1]){let ce=e(Se,q*71,0,0);if(ce.rotation.y=-q*.29,a(ce,0,0,0,145,183,28,16774631,7),a(ce,0,0,16,151,194,10,8485853,4),a(ce,0,0,22,125,165,3,12171007,4),q===1){a(ce,0,16,25,69,43,3,16775151);for(let S of[-1,1])a(ce,S*17,25,28,41,6,4,15169966).rotation.z=S*.55}}a(Se,0,0,3,19,193,39,6773416,7);let Ie=[[],[]];for(let q=0;q<2;q++)for(let ce of[-1,1]){let S=e(y,ce*193,670,357);S.rotation.y=ce*.38;let v=q?29:-14;G(S,[[-78,0,0],[-48,v*.74,8],[0,v,12],[48,v*.74,8],[78,0,0]],13,Ri,12,8,.1,()=>0,.4,5);for(let B of[-78,78])z(S,B,0,0,13,13,13,Ri,9,6,.2,()=>0,.4,5);Ie[q].push(S)}let Re=c(y,"jaw",0,524,364);z(Re,0,0,0,43,43,16,Ri,16,10,.15,()=>0,.36,5);let He=e(Re);z(He,0,-20,14,25,12,5,16744611,14,8,.21);let Qe=c(m,"cup"),L=[];U(Qe,[[-85,0,0],[-81,83,83],[-71,98,98],[61,124,113],[75,124,113],[75,111,99],[57,109,99],[57,0,0]],10018293,18,1,.35),z(Qe,0,62,0,109,4,98,11359035),G(Qe,[[102,42,0],[158,42,0],[167,-9,0],[103,-49,0]],14,7983086,12,8,.26,()=>0,.24,4);for(let q of[-1,1])z(Qe,15*q,0,113,13,35,6,16776410);for(let q=0;q<3;q++){let ce=e(Qe);z(ce,0,0,0,13,16,13,16774893,7,6),L.push(ce)}let xe=new Map([["letter",u],["book",Se],["cup",Qe]]),he=e(h);for(let q of[-1,1]){let ce=e(he);ce.rotation.z=q*Lt/4,z(ce,0,0,0,.052,.19,.043,16769134,8,8,.48,()=>0,.4,1)}z(he,0,0,0,.091,.091,.09,16776925,10,10,.5,()=>0,.6,1);let pe=Array.from({length:5},()=>{let q=e(he);return z(q,0,0,0,.025,.025,.025,16756022,7,7,.5,()=>0,.4,1),q}),fe=e(h);for(let q of[-1,1]){let ce=e(fe);ce.rotation.z=-q*.73,z(ce,q*.037,0,0,.083,.145,.066,16733845)}let Te=e(Se);a(Te,70,0,-17,139,177,4,16773055,1);function be(q,ce){if(xe.has(q))throw Error("Duplicate prop");m.add(ce),xe.set(q,ce)}function we(q,ce,S,v,B,Y,ee={}){let W=ee.ride,oe=v||W?{face:ee.face||"neutral",prop:ee.prop||"none",speed:0,stride:0,x:0,z:0,yaw:0,headTurn:0,read:0,focus:0,action:W?"ride":"pose",grip:ee.prop&&ee.prop!=="none"?1:0,release:0,offer:0}:ee.life,{nap:se=0,stretch:me=0,eager:D=0,play:N=0,swat:H=0,hop:re=0,rest:$=0,groom:F=0,sip:O=0,tea:C=0,friend:K=0,extra:ie=0,check:_e=0}=oe,le=oe.pet||0,Q=Xe(2.17*q+.21*Xe(q*.71)),Ce=Math.pow(Math.max(0,It(q*2.5+.47*Xe(q*2.2))),19),Le=F*(.56+.42*Xe(7.31*$)),Ge=se*(.72+.27*Xe($*1.72)),Be=re+.06*ie*(1+Xe(q*13)),Ye=N*(1-oe.focus);he.visible=Ye>.01,he.position.set(1.42*oe.track||0,1.06+.57*It($*2.34)+H*.44,1.07),he.scale.setScalar(.03+Ye*(.96+.16*Xe(q*9))),he.rotation.z=.36*Xe(q*3),pe.forEach((Me,Ee)=>{let ke=(Ee*.2+q*1.32)%1;Me.position.set(.31*Xe(7*Ee)*ke,-.42*ke,.31*It(7*Ee)*ke),Me.scale.setScalar(Xe(ke*Lt))}),fe.visible=!v&&Y<1.54&&Y>.01,fe.position.set(-.93+.13*Xe(Y*4),1.85+Y*.66+.15*le*Xe(4*q),.69),fe.scale.setScalar(Math.max(.001,Xe(Lt*bt(Y/1.54)))*(1+ie*.45)),L.forEach((Me,Ee)=>{let ke=(Ee/3+q*.71)%1;Me.position.set(53*Xe(Ee*4+ke*1.4),84+ke*143,84+ke*31),Me.scale.setScalar(.01+Xe(ke*Lt))}),Te.rotation.y=-Lt*Us(($-2.23)/.91),Te.visible=oe.read>.5&&$>2.23&&$<3.14;let{action:et,read:Mt,offer:ze,release:Je,speed:rt,stride:pt,headTurn:je}=oe,mt=Xe(Lt*bt(Y/1.18))**2,St=Xe(Lt*bt(Y/.54)),at=v?q*.8:q*1.8,Qt=Xe(at*1.53),Ut=v?.3:1,gn=le||Y<1.1?"happy":oe.face,Xt=gn==="curious",Rt=gn==="sleepy",Ot=gn==="talk",Vt=gn==="surprise",T=gn==="happy",ne=!(v&&ee.fixed)&&(v?Ii(Xe((q+1.3)*.933))<.067:oe.blink),te=T||Rt||ne,X=Xe(pt)*rt*(1-oe.focus);h.position.set(oe.x,0,oe.z),h.rotation.y=oe.yaw,f.position.set(.041*X+.034*D*Xe($*7),.14*St+.045*Ii(X)+Be,0),d.scale.y=p*(1+(v?0:.008*Q)+.072*me-.055*se-.06*re),d.position.y=-.025*se,f.rotation.z=-.049*X;for(let Me=0;Me<2;Me++){let Ee=2*Me-1;E[Me].position.z=W?142:X*Ee*97+se*108,E[Me].position.y=W?43:se*24+(1-oe.focus)*rt*Math.max(0,Ee*It(pt))*78,E[Me].rotation.x=W?-.62:.31*Ee*X-se*.59,_[Me].scale.y=1+.34*me+.22*H,_[Me].position.z=38+74*me+55*H,_[Me].rotation.x=W?-1.44:.54*Ee*X+.07*Xe(at+Me)-.13-1.13*me-.89*H-.75*_e*(.75+.25*Xe($*9+Me*Lt))-(Me?1.51*F:0)-.45*se,_[Me].rotation.z=Ee*(.05+.046*Xe(at+Me)+1.05*me+.42*D+(Me?1.03*H+1.17*K+.62*F+.66*Le+1.75*mt+.65*Number(Ot):.25*mt)),A[Me].visible=!te,A[Me].scale.set(Vt?1.04:1,Vt?1.14:Xt&&Me===0?.9:1,1),Ie[0][Me].visible=te&&!T,Ie[1][Me].visible=T,x[Me].rotation.z=Ee*(.03*Xe(at*1.13+Me)*Ut+.12*mt-.06*Number(Vt)+.12*Number(Rt)+.21*Ce*(Me?.4:1)+.13*se+.15*me+.16*le-.086*H)}g.position.y=684+5*Qt*Ut-46*Ge+15*me+3*Q*Ut,g.rotation.set((v?0:W?-.12:-.303)+Ut*.029*Xe(at)+.19*Mt-.2*(oe.stars||0)+.26*Ge-.19*me-.092*O-.17*Ye*It($*2.34)+.18*Ye+.12*Le+.047*K*Xe($*9)+.1*Number(Rt)+.031*Number(Ot)*Xe(7*at)-.1*mt,je+Ut*(.11-.08*se)*Xe(at*.71)+.065*Mt*Xe(at*1.75)+.18*F,Ut*.042*Xe(at*.9)+.17*mt+.15*Number(Xt)-.105*Number(Rt)-.19*Ge-.1*H-.14*Le+.19*le*Xe(4*q)),We.visible=!W,We.rotation.x=Ut*(.117-.085*se)*Xe(at*1.3-.4)-.092*X+.16*se,We.rotation.z=Ut*.047*Xe(at)+.16*mt+.086*X-.31*se+.08*me+.14*D*Xe($*6.3)+.14*H,We.rotation.y=.13*Ut*Xe(at*.72)+.14*Ce+.19*Ye*Xe($*4)-.32*se,ue.visible=!Vt&&me<.65,ue.scale.set(T?1.1:1,Ot?.79:1,1),Re.visible=Vt||Ot||me>.65,Re.position.y=Vt||me>.65?534:504,Re.scale.set(Vt?.77:1,Vt?.94:me>.65?me:.37+.33*(1+Xe(q*16+Xe(q*5))),1),He.visible=Ot;let Ae=oe.grip>.12&&!W;for(let Me of _)Me.visible=!Ae;M.visible=Ae,m.visible=Ae;for(let[Me,Ee]of xe)Ee.visible=Me===oe.prop;let De=4*Qt*Ut+22*mt+28*ze+22*Mt+96*O;if(M.position.y=De,m.position.set(0,289+De+Je*112+156*Xe(Je*Lt),335+Je*176+20*Mt+103*O),m.rotation.x=-.24*Xe(Je*Lt)-.17*Mt-.29*O,m.scale.setScalar(Math.max(.001,oe.grip*(1-.48*Je)*(1-Us((Je-.88)/.12)))),V.scale.x=1.02-St*.26-re*.6+.13*se,h.children.forEach(Me=>{Me.form?.mode===3&&(Me.visible=!W)}),oe.peek!=null){let Me=oe.peek,Ee=Us((Me-.12)/1.12)*(1-Us((Me-3.01)/1.14)),ke=ft=>Math.exp(-Math.pow((Me-ft)/.108,2)),Oe=ke(1.72)+ke(2.2),Fe=4.1,$e=-.82,ut=Fe*It(.441)-$e*Xe(.441);if(h.position.lerp(new k(-ut*Xe(S),$e*It(.441)+Fe*Xe(.441)-1.45,ut*It(S)),Ee),h.rotation.y+=Math.atan2(Xe(-S-h.rotation.y),It(-S-h.rotation.y))*Ee,h.scale.setScalar(1+Ee*1.16),f.rotation.x=-.25*Ee,f.position.y+=Ee*(.04*Oe-.24+.028*Xe(5*Me)),g.rotation.y*=1-Ee,g.rotation.z+=Ee*(.1+.065*Xe(4*Me)),g.rotation.x+=.09*Ee,V.visible=Ee<.06,Ee>.28){M.visible=m.visible=!1;for(let ft of _)ft.visible=!0}let gt=_[1],dt=Us((Me-.88)/.54)*(1-Us((Me-2.42)/.52));gt.rotation.x+=(-2.52+.92*Oe-gt.rotation.x)*dt,gt.rotation.z+=(.88+.12*Oe-gt.rotation.z)*dt,gt.position.z+=dt*(30+25*Oe),gt.scale.y+=.28*dt+.16*Oe}else h.scale.setScalar(1),f.rotation.x=0;return oe}return{scene:h,unit:p,tick:we,joints:l,attach:be,anchor(q){return R.set(0,312,0).applyMatrix4(g.matrixWorld).applyMatrix4(r),{front:o.elements[2]*h.position.x+o.elements[10]*h.position.z>.22,x:.5+R.x/q,y:.5-R.y/q*852/736,r:1.03/q,h:1.31/q}}}}var Su="postchi:experiment:h03:fixture-owner:room-1:v1",An=[[1.55,4.58,"左奥"],[1.55,7.61,"左手前"],[5.97,1.54,"奥の壁"],[4.56,10.5,"手前"]],Ug=[[.78,1.55,1.21,2.91,"アルバム"],[3.04,.89,2.85,1.4,"通信デスク"],[1.35,10.54,2.55,2.55,"思い出の展示枠"],[11.25,11.25,1.12,1.12,"ポスト"],[9.5,.33,4.1,.66,"ドア"]],Qi=[["Lounge Chair","ラウンジチェア","RM-01","B0",2.3,2.04],["Table Lamp","きのこランプ","RM-02","B1",1.54,1.54],["Round Table","丸テーブル","RM-03","B2",2.36,2.36],["Potted Plant","観葉植物","RM-04","B3",1.76,1.76],["Stripe Wall","ストライプの壁","WL-01","C4"],["Soda Tile","ソーダタイル","FL-01","C5"],["Petal Wall","花びらの壁","WL-00","wall"],["Pink Tile","ピンクタイル","FL-00","floor"],["Reading Sofa","読書ソファ","HOME-01","sofa",2.86,1.48],["Lavender Palm","星空ヤシ","HOME-02","palm",2.76,2.76]],Hn=i=>i<4||i===8||i===9,Ur=i=>Hn(i)?"家具":i%2?"床":"壁",Nr=i=>i%2?"floor":"wall",Oa=()=>({v:1,owner:"fixture-owner",revision:0,owned:[0,1,3,6,7,8,9],placements:[{id:8,turn:1},{id:9,turn:1},null,null],wall:6,floor:7}),Fr=i=>JSON.parse(JSON.stringify(i)),si=(i,e)=>i.placements.findIndex(t=>t?.id===e),es=(i,e)=>Hn(e)?si(i,e)>=0:i[Nr(e)]===e,Ns=(i,e)=>Number.isInteger(i)&&i>=0&&i<=e;function Ng(i,e,t){let[n,s]=An[e],r=Qi[i][4],o=Qi[i][5],a=t*Math.PI/2,l=[Math.round(Math.sin(a))||0,Math.round(Math.cos(a))||0];return{x:n,z:s,width:t%2?o:r,depth:t%2?r:o,front:l,approach:[n+l[0]*(o/2+1.39),s+l[1]*(o/2+1.39)]}}function Fg({x:i,z:e,width:t,depth:n},s=[]){if(i<t/2||e<n/2||i+t/2>12||e+n/2>12)return"壁の外には置けません";for(let[r,o,a,l,c]of[...Ug,...s])if(Math.abs(i-r)<(t+a)/2&&Math.abs(e-o)<(n+l)/2)return c+"に重なります";return i+t/2>7.45?"入口とポストを結ぶ通路です":Math.hypot(Math.max(0,Math.abs(i-6.25)-t/2),Math.max(0,Math.abs(e-6.4)-n/2))<2.53?"中央は交流と方向転換のために空けます":""}function Or(i,e=!1){if(!i||i.v!==1||i.owner!=="fixture-owner"||!Number.isSafeInteger(i.revision)||i.revision<0||!Array.isArray(i.placements)||i.placements.length!==4||!Array.isArray(i.owned)||!i.owned.every(s=>Ns(s,9))||new Set(i.owned).size!==i.owned.length||![0,1,3,6,7,8,9].every(s=>i.owned.includes(s))||![4,6].includes(i.wall)||![5,7].includes(i.floor))return"保存データの形式が違います";let t=new Set,n=[];for(let[s,r]of i.placements.entries()){if(r===null)continue;if(!r||!Ns(r.id,9)||!Hn(r.id)||!Ns(r.turn,3)||t.has(r.id))return"配置を確認してください";let o=Ng(r.id,s,r.turn),a=Fg(o,n);if(a)return a;t.add(r.id),n.push([o.x,o.z,o.width,o.depth,Qi[r.id][1]])}return e||[...t,i.wall,i.floor].every(s=>i.owned.includes(s))?"":"未所持の品は仮購入の確認が必要です"}function Fs(i,e,t,n){if(!Ns(e,9))throw Error("固定品は変更できません");let s=Fr(i);if(!Hn(e))s[Nr(e)]=e;else{if(t!==-1&&!Ns(t,3))throw Error("候補外には置けません");let o=si(s,e);o>=0&&(s.placements[o]=null),t!==-1&&(s.placements[t]={id:e,turn:n??(o<0?[1,1,0,0][t]:i.placements[o].turn)})}let r=Or(s,!0);if(r)throw Error(r);return s}function _l(i){let e=i.getItem(Su);if(e===null)return Oa();let t=JSON.parse(e);if(Or(t))throw Error("保存データを読み込めません");return t}function wu(i,e,t,n,s=null){if(e!==!0)throw Error("閲覧専用です");if(JSON.stringify(_l(i))!==JSON.stringify(t))throw Error("別の画面で更新されました。再読み込みしてください");let r=Fr(n);if(JSON.stringify(t.owned)!==JSON.stringify(r.owned))throw Error("持ち物を確認してください");if(s!==null){if(!Ns(s,7)||r.owned.includes(s)||!es(r,s))throw Error("試し置きした品だけ仮購入できます");r.owned.push(s)}r.revision=t.revision+1;let o=Or(r);if(o)throw Error(o);return i.setItem(Su,JSON.stringify(r)),r}var Ba=[[8.57,9.12,.55],[4.51,7.56,1.07],[9.59,4.88,.53],[5.96,4.68,.79]];var Tn=Math.PI,Gt=16775920,Pi=12682561;function rn(i,e=0,t=0,n=0){let s=new Wt;return i.add(s),s.position.set(e,t,n),s.form={},s}function Gn(i,e,t,n=0,s=0,r=0,o=.25){let a=new Mr({color:t,roughness:Math.max(.24,.84-o*.52),metalness:t===Pi?.33:0});if(e.ao){let c=[];for(let h of e.ao){let f=1-.65*h;c.push(f,f,f)}e.setAttribute("color",new st(c,3)),a.vertexColors=!0}let l=new jt(e,a);return i.add(l),l.position.set(n,s,r),l.castShadow=l.receiveShadow=!0,l.form={},l}function ht(i,e,t,n,s,r,o,a,l=.05){return Gn(i,l?new Ki(s,r,o,2,Math.min(s/2,r/2,o/2,l)):new Mn(s,r,o),a,e,t,n)}function Br(i,e,t,n,s,r,o,a){let l=Gn(i,new Si(1,28,18),a,e,t,n);return l.scale.set(s,r,o),l}function Ct(i,e,t,n,s,r,o,a=s){return Gn(i,new vi(s,a,r,40),o,e,t,n)}var zr;function Os(i,e,t,n,s,r=.012,o=.27){if(!zr){let l=document.createElement("canvas");l.width=l.height=96;let c=l.getContext("2d"),h=c.createRadialGradient(48,48,1,48,48,48);h.addColorStop(0,"#331540"),h.addColorStop(.55,"#33154099"),h.addColorStop(1,"#33154000"),c.fillStyle=h,c.fillRect(0,0,96,96),zr=new or(l)}let a=new jt(new ei(n,s),new Vi({map:zr,transparent:!0,opacity:o,depthWrite:!1}));return i.add(a),a.position.set(e,r,t),a.rotation.x=-Tn/2,a}function za(i){let e=new Wt;if(i===0){for(let s of[-1,1])for(let r of[-1,1])Ct(e,.74*s,.27,.57*r,.115,.54,9917234,.085).rotation.z=.1*s,Os(e,.77*s,.57*r,.48,.4);ht(e,0,.54,0,2.14,.28,1.58,14129235,.11),Os(e,.11,.065,1.39,.93,1.102,.36);let t=15689050;ht(e,0,1.34,-.586,2.23,1.7,.56,t,.26).rotation.x=-.11;for(let s of[-1,1])ht(e,.892*s,.975,0,.446,.88,1.68,t,.215);ht(e,0,.852,.215,1.47,.49,1.35,16742505,.228),ht(e,.14,1.534,.032,.95,.94,.417,16773330,.19).rotation.set(-.32,.04,-.14)}else if(i===1)Ct(e,0,.06,0,.55,.12,Pi),Ct(e,0,.161,0,.357,.146,Gt),Ct(e,0,.88,0,.067,1.35,Pi),Br(e,0,1.57,0,.748,.58,.748,16757285),Ct(e,0,1.46,0,.759,.22,16757285),Ct(e,0,1.346,0,.7,.024,16769694),Ct(e,0,2.16,0,.08,.045,Pi),Ct(e,.51,1.12,0,.012,.54,Pi),Br(e,.51,.86,0,.052,.069,.052,Pi);else if(i===2){Ct(e,0,.99,0,1.158,.146,14988405);for(let t=0;t<3;t++){let n=rn(e);n.rotation.y=t*Tn*2/3+.32,Ct(n,0,.46,.741,.087,.966,9983540).rotation.x=-.26,Os(n,0,.85,.34,.36)}ht(e,-.25,1.108,0,.806,.092,.56,2712192,.015).rotation.y=.2,ht(e,-.2,1.203,0,.73,.097,.52,Gt,.015).rotation.y=-.12,Ct(e,.49,1.24,.065,.18,.35,Gt),Ct(e,.49,1.417,.065,.135,.008,6897955),Gn(e,new yr(.106,.029,10,28),Gt,.676,1.25,.065)}else{Ct(e,0,.32,0,.421,.64,Gt,.34),Ct(e,0,.648,0,.354,.02,8078130);for(let t=0;t<7;t++){let n=rn(e);n.rotation.y=t*2.4;let s=1.34+.3*Math.sin(t+1);Ct(n,0,(s+.61)/2,.21,.022,s-.47,5274962).rotation.x=.46,Br(n,0,s,.41,.218,.438,.084,t%2?2132578:9619831).rotation.x=.86}}return Os(e,0,0,i===0||i===2?3:1.8,2.12),e}function xl(){let i=new Wt,e=[],t=[];ht(i,6,-.33,6,12.15,.57,12.15,13077694,.16),ht(i,6,-.167,6,12.19,.162,12.19,16773114,.075);let n=new Ki(.993,.12,.993,1,.014);for(let u=0;u<12;u++)for(let M=0;M<12;M++){let _=Gn(i,n,16777215,u+.5,-.055,M+.5);_.castShadow=!1,t.push([_,(u+M)%2])}let s=rn(i);for(let u=0;u<2;u++){let M=rn(i,0,0,u?12:0);M.rotation.y=u?Tn/2:0,e.push(ht(M,6,2.73,0,12.18,5.51,.275,16764383,.139)),ht(M,6,.23,.162,12,.175,.145,Gt),ht(M,6,5.477,0,12.12,.125,.3,13932479);let _=rn(s,0,0,u?12:0);_.rotation.y=M.rotation.y;for(let x=.33;x<12;x+=.635)ht(_,x,2.84,.146,.319,5.08,.012,9820623,0)}function r(u,M,_){let x=new bi;x.moveTo(-M,0),x.lineTo(-M,2.86),x.absarc(0,2.86,M,Tn,0,!0),x.lineTo(M,0);let A=Gn(i,new xr(x,{depth:.05,bevelThickness:.025,bevelSize:.022,bevelSegments:3}),_,9.5,.04,u);A.castShadow=!1}r(.16,2.22,Gt),r(.26,2.1,7365534),r(.365,2.04,9743091),Br(i,7.99,1.65,.56,.17,.17,.17,16760144),ht(i,9.5,.075,.41,4.26,.15,.71,Gt);function o(u,M,_,x,A,E,R,P=.03){let w=ht(u,(M+x)/2,(_+A)/2,E,Math.hypot(M-x,_-A)+P,P*2,P*2,R,P);w.rotation.z=Math.atan2(A-_,x-M)}for(let u of[-1,1])o(i,9.5,3.19,9.5+u*.407,2.8,.507,Gt,.052),o(i,9.5+u*.318,2.865,9.5+u*.318,2.46,.507,Gt,.044);o(i,9.18,2.46,9.82,2.46,.507,Gt,.046);let a=rn(i,11.25,0,11.25);a.rotation.y=.69,Ct(a,0,.096,0,.452,.19,16738200),Ct(a,0,.61,0,.112,1.1,14435960),ht(a,0,1.322,0,1.063,.911,.729,15942522,.165),ht(a,0,1.348,.37,.652,.4,.03,Gt,.015);for(let u of[-1,1])o(a,0,1.31,.31*u,1.52,.39,14435960);Os(i,11.25,11.25,1.45,1.2);let l=rn(i,.8,0,1.55);l.rotation.y=Tn/2,ht(l,0,.818,0,2.33,1.59,.93,12351890);for(let u=0;u<3;u++)if(ht(l,0,.085+u*.8,.03,2.38,.108,1.02,Gt),u<2)for(let M=0;M<9;M++){let _=.44+.174*Math.abs(Math.sin(M+u));ht(l,-.975+M*.244,.144+u*.8+_/2,.41,.223,_,.261,[12166890,15758999,3783089,16755546][M%4],.022),ht(l,-.975+M*.244,.292+u*.8,.55,.14,.035,.02,Gt,.009)}for(let u of[4.6,7.5]){let M=rn(i,.186,3.96,u);M.rotation.y=Tn/2,ht(M,0,0,0,2.25,1.77,.178,Gt),ht(M,0,0,.1,1.976,1.51,.078,9358063),Ct(M,.52,.349,.162,.226,.04,16766033).rotation.x=Tn/2;for(let _ of[-1,1])Br(M,.38*_,-.41,.16,.59,.31,.033,_===1?3714733:4295362)}let c=rn(i,3.04,0,.8);for(let u of[-1,1])for(let M of[-.48,.48])ht(c,u,.575,M,.16,1.15,.16,13464983);ht(c,0,1.18,0,2.43,.186,1.31,16751299),ht(c,.1,1.912,-.175,1.43,1.27,.81,16774654,.15),ht(c,.1,1.967,.23,1.16,.894,.102,6115978),ht(c,.1,1.97,.292,.993,.74,.028,9470423),ht(c,.1,1.326,.416,1.24,.11,.325,Gt);let h=new bi;for(let u=0;u<10;u++){let M=u%2?.116:.25;h[u?"lineTo":"moveTo"](M*Math.sin(u*Tn/5),M*Math.cos(u*Tn/5))}Gn(c,new vr(h),16770920,.1,1.98,.32).material.side=bn;let f=rn(i,1.36,0,10.54);Ct(f,0,.105,0,1.096,.21,16767636),Ct(f,0,.22,0,.971,.046,Gt);let d=Gn(f,new yi(.944,1.45,4),16747829,0,.964,0);d.rotation.y=Tn/4,Gn(f,new yi(.452,.749,4),12009293,0,.608,.493).rotation.y=Tn/4,Ct(f,0,1.801,0,.029,.56,Pi),ht(f,.239,1.962,0,.44,.25,.046,15482986);let p=rn(i,6.25,0,6.5);p.rotation.y=.72,p.scale.setScalar(1/.75);let g=Fa({actors:p,group:rn,obj:Gn,shape:(u,M)=>M(),box:ht,shadow:u=>rn(u),view:new xt,rot:new xt});g.tick(.68,!1,0,!0,0,3,{prop:"none"}),g.joints.head.rotation.x-=.16,Os(i,6.25,6.5,3.2,2.06);let y=[0,1,2,3].map(za);i.add(...y);function m(u,M=An){e.forEach((_,x)=>_.material.color.set(u.wall===4?16775135:x?16763871:13220333)),s.visible=u.wall===4;for(let[_,x]of t)_.material.color.set((u.floor===5?[9755099,13891820]:[16754892,16765152])[x]);y.forEach(_=>_.visible=!1),u.placements.forEach((_,x)=>{if(!_)return;let A=y[_.id];A.visible=!0,A.position.set(M[x][0],0,M[x][1]),A.rotation.y=_.turn*Tn/2})}return{stage:i,apply:m,actor:p}}function Au(){let i=new sr;i.add(new wr(16775679,16773106,2.08));let e=new ws(16773599,1.89);e.position.set(6,13,10),i.add(e);let t=new ws(14939903,.56);return t.position.set(-4,6,2),i.add(t),i}function Tu(){let i=new Da({alpha:!0,antialias:!0,preserveDrawingBuffer:!0}),e=i.domElement;e.className="render",e.setAttribute("aria-hidden","true");let t,n,s,r,o,a,l=-1,c="";function h(m,u){let M=Math.ceil(m.clientWidth*u),_=Math.ceil(m.clientHeight*u);return(e.width!==M||e.height!==_)&&i.setSize(M,_,!1),m.append(e),M/_}function f(m,u){if(!t){t=xl(),a=Au(),a.add(t.stage);let A=a.children[1];A.target.position.set(6,0,6),a.add(A.target),A.position.set(11,18,16),A.castShadow=!0,Object.assign(A.shadow.camera,{left:-10,right:10,bottom:-10,top:10,near:1,far:40}),A.shadow.camera.updateProjectionMatrix(),A.shadow.mapSize.set(1024,1024),A.shadow.normalBias=.026,A.shadow.bias=-4e-4}let M=JSON.stringify([u.wall,u.floor,u.placements,m.clientWidth,m.clientHeight,devicePixelRatio]);if(M===c)return m.append(e),d;t.apply(u);let _=h(m,Math.min(3,Math.max(2,devicePixelRatio))),x=8.92/_;return o=new Ti(-8.92,8.92,x,-x,.15,90),o.position.set(22,18.85,24),o.lookAt(6,1.86,6),i.shadowMap.enabled=!0,i.shadowMap.type=Bo,i.render(a,o),c=M,d}function d(m,u,M){let _=new k(m,u,M).project(o);return[50+50*_.x,50-50*_.y]}function p(m,u){if(c="",n||(n=Au(),s=rn(n),Ct(s,0,-.072,0,1.64,.144,15778434),Ct(s,0,-.042,0,1.663,.05,Pi),ht(s,0,-.047,1.661,.14,.039,.014,Gt,.005)),l!==u){r&&(s.remove(r),y(r)),l=u,r=za(u),s.add(r);let _=0,x=0;r.updateMatrixWorld(!0),r.traverse(A=>{if(!A.isMesh||A.material.transparent)return;let E=A.geometry.attributes.position;for(let R=0;R<E.count;R++){let P=new k().fromBufferAttribute(E,R).applyMatrix4(A.matrixWorld);_=Math.max(_,Math.hypot(P.x,P.z)),x=Math.max(x,P.y)}}),r.scale.setScalar(Math.min(1.49/_,2.74/x))}let M=h(m,2.5);o=new Ti(-1.84,1.84,1.84/M,-1.84/M,.1,50),o.position.set(0,2.45,12),o.lookAt(0,1.66,0),i.shadowMap.enabled=!1}function g(m){s.rotation.y=m,i.render(n,o)}function y(m){m?.traverse(u=>{u.isMesh&&(u.geometry.dispose(),u.material.dispose())})}return{drawRoom:f,setup:p,frame:g,canvas:e,stats:()=>({calls:i.info.render.calls,...i.info.memory}),dispose(){y(n),y(a),zr?.dispose(),zr=null,i.dispose(),e.remove()}}}var Wn=i=>(i-6)*.75,Og=[[1.46,4.22],[1.46,7.12],[5.86,1.43],[4.56,10.54]];function Eu(i,e,t){let n=[];i.traverseVisible(s=>{if(delete s.form,!s.isMesh)return;if(s.material.transparent){n.push(s);return}let r=s.geometry,o=r.type==="ExtrudeGeometry"?r.uuid:r.type+JSON.stringify(r.parameters);s.form={...e("H02"+o,()=>r),col:s.material.color.getHex(),mode:0,gloss:.21}});for(let s of n){let{width:r,height:o}=s.geometry.parameters;t(s.parent,s.position.x,s.position.z,r/2,o/2,.42,s.position.y)}return i}function Bg({decor:i,left:e,right:t,lowLeft:n,lowRight:s,tile:r,jewels:o,couch:a,desk:l,shelf:c,post:h,flag:f,basket:d,globe:p,lamp:g,plant:y,arch:m,obj:u,group:M,box:_,cyl:x,ball:A,shadow:E,tube:R,shape:P}){e.position.x=n.position.x=t.position.z=s.position.z=-4.37,o.forEach(de=>{de.position.x*=1.5,de.position.z*=1.5}),r.children.at(-1).scale.set(1.5,1,1.5);let w=e.children[0],b=t.children[0];w.scale.set(1.57,1.24,1),w.position.x=.4,b.position.x=-1.48,b.scale.set(1.402,1.26,1),i.children.splice(i.children.indexOf(r),1),i.children.unshift(r);for(let de of e.children.slice(1,3))de.position.x=-3.76,de.scale.x=1.23;for(let de of t.children.slice(1,5))de.position.x<0?de.visible=!1:(de.position.x=4.23,de.scale.x=.35);c.position.set(-Wn(1.55),.02,.45),l.position.set(Wn(3.04),0,.54),d.position.set(-3.88,2.12,-3.78),p.position.set(1.81,0,.91),g.position.set(-3.46,2.18,-1.81);let I=Wn(11.25)-2.44;h.position.x+=I,h.position.z+=I,f.position.x+=I,f.position.z+=I;let U=M(t,Wn(9.5),0,.075);m(U,0,2.85,1.68,.97,15258111);let z=U.children[0];z.children.slice(4,-1).forEach(de=>de.visible=!1),z.children[1].form.col=11307738,z.children.at(-1).form.col=16772850,_(U,0,.045,.07,3.065,.09,.49,16772853,.035),A(U,-1,.94,.21,.125,.125,.12,16766589,.72),R(U,[[-.3,1.56,.175],[0,1.83,.175],[.3,1.56,.175]],.044,16774881),_(U,0,1.45,.17,.44,.32,.08,16774881,.035);let G=M(e);for(let de of[1.13,.08]){let ye=M(e,de,3.15,.18);_(ye,0,0,0,.98,.81,.072,16775397,.03),_(ye,0,0,.04,.82,.65,.026,de>.5?10332664:16752573),A(ye,-.13,.058,.062,.14,.14,.022,16771472),_(ye,.105,-.19,.066,.36,.19,.032,16770541).rotation.z=.52}for(let de=-8;de<=8;de++){let ye=.38*de,Ne=2.76+1.3*Math.sqrt(1-ye*ye/13);_(G,ye+.4,Ne/2,.027,.139,Ne,.03,11525334)}let j=M(i,Wn(1.35),0,Wn(10.54));E(j,0,0,.95,.83),x(j,0,.085,0,.81,.17,16763375),x(j,0,.19,0,.744,.06,16774364);let V=M(j,0,.58,0);V.rotation.y=.48;let ue=P("tent",()=>new yi(1,1,4));for(let[de,ye,Ne,Ve]of[[.69,0,0,16755296],[.35,-.184,.311,12277351]]){let We=u(V,ue,Ve,0,ye,Ne);We.rotation.y=Math.PI/4,We.scale.set(de,de*1.1,de)}x(V,0,.54,0,.021,.55,10510995),_(V,.16,.72,0,.32,.193,.046,16211604);let J=new Map([[8,a],[9,y]]);a.scale.set(.78,1,.78),i.add(a,y);let ve=(de,ye)=>de.traverse(Ne=>{let Ve=Ne.form;if(!Ve)return;let We=Ve.original??=Ve.col;Ve.base=ye[We]??We});return({layout:de})=>{J.forEach(ye=>ye.visible=!1),de.placements.forEach((ye,Ne)=>{if(!ye)return;if(!J.has(ye.id)){let We=Eu(za(ye.id),P,E);We.scale.setScalar(.75),i.add(We),J.set(ye.id,We)}let Ve=J.get(ye.id);Ve.visible=!0,Ve.position.set(Wn(An[Ne][0]),0,Wn(An[Ne][1])),Ve.rotation.y=ye.turn*Math.PI/2}),G.visible=de.wall===4,ve(w,G.visible?{16767981:16775135,14385595:8633018,15434689:9821395}:{}),ve(r,de.floor===5?{16750278:9755099,16756441:13891820,16351941:8174030}:{})}}function Cu(i){let{variant:e,decor:t,actors:n,flag:s,lamp:r,jewels:o,cat:a,pets:l,shape:c,shadow:h}=i,f=()=>{};if(e===2&&(f=Bg(i)),e===1){let{stage:g,apply:y,actor:m}=xl();y({wall:6,floor:7,placements:[{id:0,turn:1},null,{id:1,turn:0},null]},Og),m.visible=!1,g.position.set(-4.5,0,-4.5),g.scale.setScalar(.75),t.clear().add(Eu(g,c,h)),s.visible=!1,o.forEach(u=>u.visible=!1)}let d=[];function p({groupShot:g}){e===1&&(r.visible=!1),l.slice(1).forEach(y=>y.root.visible=!1);for(let y=0;y<3;y++){if(!g){d[y]&&(d[y].visible=!1);continue}if(!d[y]){let x=a.scene.clone(!0),A=[];a.scene.traverse(R=>A.push(R));let E=0;x.traverse(R=>{let P=A[E++];if(!P.form)return;let{col:w}=P.form,b=[16755142,16751805,16755400,16751037,16751552,16354229].includes(w);R.form={...P.form,col:b?[9886975,16766089,12693482][y]:w===16741538?[5736671,16028762,9138393][y]:w}}),n.add(x),d.push(x)}let[m,u,M]=Ba[y+1],_=d[y];_.visible=!0,_.position.set(Wn(m),0,Wn(u)),_.rotation.y=M}}return{apply:f,pose:p}}function Ru({shape:i,obj:e,group:t,box:n,ball:s,tube:r,shadow:o,cyl:a}){let l=new Wt,c=t(l),h=[],f=[],d=2304326,p=4084096,g=13490937,y=15068671,m=16776442,u=t(c,-.22,.951,.39);u.name="seat.driver",u.rotation.y=-.96,u.scale.setScalar(.62);function M(_,x,A){let E=i(_,()=>{let R=[],P=[];x.forEach(([I,U,z,G,j],V)=>{for(let ue=0;ue<48;ue++){let J=Math.PI*2*ue/48,ve=V*48+ue,de=V*48+(ue+1)%48,ye=Ne=>Math.sign(Ne)*Math.pow(Math.abs(Ne),j);R.push(I+z*ye(Math.cos(J)),U,G*ye(Math.sin(J))),V&&P.push(ve-48,ve,de,de,de-48,ve-48)}});let b=new Pt;return b.setAttribute("position",new st(R,3)),b.setIndex(P),b.computeVertexNormals(),b});e(c,E,A,0,0,0,.59)}o(l,0,0,3.55,1.71,.52),n(c,0,.345,0,4.92,.21,1.97,d,.1),M("sedan",[[0,.28,2.38,1,.47],[0,.42,2.58,1.04,.47],[0,.7,2.61,1.09,.5],[.005,.85,2.57,1.085,.55],[.064,.975,2.38,1.06,.58],[.18,1.06,1.93,1.01,.61],[.24,1.09,1.72,.92,.55],[.24,1.09,.01,.01,1]],y),M("windows",[[.26,1.068,1.72,.97,.55],[.31,1.17,1.48,.93,.55],[.36,1.22,1.35,.88,.5],[.36,1.22,.001,.001,1]],d),n(c,.96,1.24,0,.72,.56,1.58,p,.17),n(c,-1.15,1.24,0,.26,.27,1.49,p,.106);for(let _ of[-1,1]){r(c,[[-1.52,1.06,.78*_],[-1.14,1.46,.73*_],[-1.02,1.6,.72*_]],.043,d),r(c,[[.76,1.52,.72*_],[1.22,1.38,.76*_],[1.82,1.07,.78*_]],.047,d),r(c,[[-1.04,1.09,_*.89],[.02,1.09,_*.96],[1.27,1.1,_*.88]],.028,p),s(c,-1,1.13,_*1.05,.17,.077,.133,y);for(let x of[.12,1.15])n(c,x,.89,(x>1?1.026:1.081)*_,.24,.036,.034,p,.016);for(let x of[-1.62,1.61]){o(l,x,_,.63,.34,.68);let A=t(c,x,.486,_*1.02);h.push(A);let E=(R,P,w,b)=>{a(A,0,0,_*w,R,P,b).rotation.x=Math.PI/2};E(.482,.338,0,1382705),E(.372,.348,0,g),E(.332,.35,0,d);for(let R=0;R<10;R++){let P=t(A,0,0,_*.181);P.rotation.z=R*Math.PI/5,n(P,.177,0,0,.32,.074,.019,g).rotation.z=.22*_}E(.113,.39,0,p),E(.065,.4,0,m)}r(c,[[-2.56,.74,.4*_],[-2.47,.79,.69*_],[-2.21,.856,.9*_]],.081,d),r(c,[[-2.601,.781,.41*_],[-2.5,.837,.71*_],[-2.19,.917,.91*_]],.046,m),r(c,[[2.58,.77,.31*_],[2.48,.79,.69*_],[2.25,.84,.89*_]],.07,16075378)}r(c,[[-2.52,.45,-.67],[-2.607,.41,0],[-2.52,.45,.67]],.058,d),r(c,[[-1.02,1.6,-.72],[-1.17,1.61,0],[-1.02,1.6,.72]],.034,p),r(c,Array.from({length:17},(_,x)=>[-.766+.07*Math.cos(x*Math.PI/8),1.42+.19*Math.cos(x*Math.PI/8),.485+.207*Math.sin(x*Math.PI/8)]),.04,d);for(let _ of[-1,1])for(let x=0;x<4;x++)f.push(n(l,0,.014,_*1.63,.81,.018,.078,12172530,.009));return{seat:u,world:l,update(_){c.position.y=.016*Math.sin(_*8),c.rotation.z=.006*Math.sin(_*5);for(let x of h)x.rotation.z=6*_;f.forEach((x,A)=>{x.position.x=(A*1.72+_*2.89)%6.88-3.44,x.scale.x=Math.max(.001,Math.min(1,(3.43-Math.abs(x.position.x))*2.3))})}}}var{abs:by,sin:ri,cos:Nu,atan2:yl,PI:Bs}=Math,Ml=i=>Math.max(0,Math.min(1,i)),ts=i=>(i=Ml(i),i*i*(3-2*i)),ka=(i,e,t)=>i+yl(ri(e-i),Nu(e-i))*t;var Fu=864e5,Iu=["morning","noon","dusk","night","late"],zg=[7,13,17,21,1],kg=i=>i<5||i>=23?"late":i<10?"morning":i<16?"noon":i<19?"dusk":"night";function Vg(i){if(!Number.isFinite(i))return NaN;let e=Math.floor(i/1e4),t=Math.floor(i/100)%100,n=i%100,s=Date.UTC(e,t-1,n),r=new Date(s);return r.getUTCMonth()===t-1&&r.getUTCDate()===n?s/Fu:NaN}function Ou(i,e=[],t="auto",n=null){let s=new Date(i+324e5),r=Math.floor(s.getTime()/Fu),o=P=>Vg(P.due),a=e.find(P=>!P.type&&P.joined&&o(P)>=r),l=t==="plan"&&a,c=l?o(a):r,h=l?9:Iu.includes(t)?zg[Iu.indexOf(t)]:s.getUTCHours(),f=kg(h),p=t==="auto"&&n?.joined===!0&&n?.confirmed===!0&&Number.isFinite(n.start)&&Number.isFinite(n.end)&&n.end>n.start?(n.start-i)/6e4:1/0,g=e.find(P=>P.type===2&&o(P)>=c&&o(P)<=c+1),y=a?o(a)-c:1/0,m=e.find(P=>P.type===1&&P.active&&(o(P)>=c||!Number.isFinite(o(P)))),u=p>0&&p<=90,M=u?"soon":y===0?"today":g?"task":y===1?"tomorrow":y<=6?"later":m?"interest":"quiet",_=M==="task"?g:M==="interest"?m:M==="soon"||M==="quiet"?null:a,x=_?.place&&_.name.includes(_.place)?_.place:_?.name,A=x&&Array.from(x).length<=15?x:M==="task"?"タスク":M==="interest"?"あのイベント":"家族の予定",E=!!_?.pending,R={soon:"もうすぐ出発の時間にゃ！",today:E?"今日の"+A+"、どうなったかにゃ？":"今日は"+A+"にゃ！",tomorrow:E?"明日の"+A+"、決まるかにゃ？":"明日は"+A+"にゃ！",task:g?.pending?"仮の期限、確認するにゃ":(g&&o(g)===c?"今日":"明日")+"が期限のタスクがあるにゃ",later:A+"、楽しみにゃん",interest:A+"、気になるにゃ"}[M];return{phase:f,kind:M,pending:E,message:R,canSample:!!a,preview:t,days:y,near:u,key:[f,M,E,A,c,t].join("/")}}var Va=[.92,1.27],Pu=[.31,-1.04],Hg=[1.64,1.78],Lu=[-.31,.76],Gg=[-.28,-1.33],Ha=[.22,1.91],bl=[1.44,.47],Sl=[.34,.28],Du={hello:[Va,2,1,null],stretch:[Va,3.6,.7,null],snooze:[Lu,10,12,null],read:[Lu,5.4,3,.86],tea:[Ha,4.6,1.7,null],stars:[Gg,3.4,2,2.68],receive:[Pu,2.35,.4,2.75],deliver:[Hg,2.44,.35,.78],check:[Pu,3,1,2.75],chat:[Ha,3.3,.8,null],play:[Sl,4.2,1,null],groom:[bl,3.4,1,.37],friend:[Ha,2.35,1,-1.32],listen:[bl,2,1.2,.38],eager:[Va,3.4,.5,null],wander:[Sl,1.5,1.8,null]},Wg={morning:{stretch:6,tea:6,play:3,groom:4,friend:2,read:1,stars:2},noon:{play:7,friend:5,tea:2,read:4,groom:3,wander:4,listen:2},dusk:{tea:5,stars:6,read:4,friend:3,play:3,groom:2},night:{read:7,stars:7,tea:4,groom:3,snooze:2,listen:1},late:{snooze:14,stretch:1,groom:3,stars:2,read:1}},Uu={morning:"stretch",noon:"play",dusk:"tea",night:"read",late:"snooze"},vl={hello:["おかえりにゃ！","待ってたにゃん"],stretch:["ふわぁ…おはようにゃ","ん〜っ、のびのびにゃ"],snooze:["すぅ…","むにゃ、むにゃ…"],read:["もうひとページだけにゃ","ここまで読んだにゃ"],stars:["あの星、見えるかにゃ？","きらきらしてるにゃ…"],tea:["ふうふう…","ひとやすみするにゃ"],play:["あっ、ひかってるにゃ！","つかまえたにゃ！"],groom:["おてて、きれいにするにゃ"],friend:["ねえねえ、ちょっといいかにゃ？"],listen:["ん？　何か聞こえたにゃ"],wander:["こっちも見てくるにゃ"],receive:["お手紙、運ぶにゃ！"],deliver:["ポストに入ったにゃ！"],check:["お返事、来てるかにゃ？"],chat:["今日は何しようかにゃ？"],eager:["そわそわするにゃ…"]};function Bu(i=Math.random){let e,t=[],n=[],s,r,o=-99,a=-99,l=-99,c=0,h=0,f=-100,d=0,p=null,g=0,y=!1,m=E=>E[Math.floor(i()*E.length)];function u(E,R){if(t.length)return t.shift();let{phase:P,kind:w}=E,b=w==="today"||w==="soon",I=b?19:w==="tomorrow"||w==="task"?32:55;if(w!=="quiet"&&(P!=="late"||E.near)&&R-o>I)return o=R,b?(t.push(E.pending?"check":"chat"),"eager"):w==="task"||w==="tomorrow"?(t.push("deliver","chat"),"receive"):"chat";let U={...Wg[P]};P!=="late"&&R-a>38&&(U.receive=R-a>72?17:6),E.pending&&P!=="late"&&(U.check=3),!b&&P!=="late"&&(U.hello=2),b&&P!=="late"&&(U.eager=5);let z=Object.entries(U).filter(([V])=>!n.slice(-2).includes(V)),G=i()*z.reduce((V,[,ue])=>V+ue,0),j=z.find(([,V])=>(G-=V)<=0)?.[0]||"wander";return j==="receive"&&t.push("deliver"),j}function M(E,R,P,w=!1){let[b,I,U,z]=Du[E];E==="wander"&&(b=m([Sl,Va,bl,Ha]));let G=w?b:e.to,j=b[0]-G[0],V=b[1]-G[1],ue=Math.hypot(j,V),J=(P.phase==="late"?.67:P.near||P.kind==="today"?1.52:1.1)*(.89+.22*i()),ve=ue>.04?.36+ue/J:0,de=I+i()*U,ye=R+ve,Ne=m(vl[E]);["eager","chat","check"].includes(E)&&P.message&&(Ne=P.message),E==="stretch"&&P.phase!=="morning"&&(Ne=vl.stretch[1]),E==="receive"&&(a=R),(E==="eager"||E==="chat")&&(o=R),E==="deliver"&&(l=ye+1.38),E==="hello"&&(Ne=y?"おかえりにゃ！":m(["ここにいるにゃん","こっち見てにゃ！"]),y=!1),E==="check"&&P.pending&&(Ne="お返事、来てるかにゃ？"),E==="chat"&&P.kind==="today"&&!P.pending&&(Ne="そろそろ準備するにゃ！");let Ve=w?z:e.yaw;e={id:++g,name:E,from:G,to:b,yaw:z,fromYaw:Ve,heading:yl(j,V),d:ue,walk:ve,wait:de,start:R,arrive:ye,end:ye+de,pace:J,say:Ne,vocal:w||!n.length||["chat","eager","deliver","friend","check"].includes(E)||i()<.44,sign:i()<.5?-1:1},n=[...n.slice(-3),E]}function _(E,R,P,w,b,I){let U=I.key!==s;if(!e||U){let H=!e||I.preview!==e.preview;if(t=[],p=null,o=-99,H){l=a=-99,n=[];let re=I.kind==="soon"||I.kind==="today"&&I.preview==="auto"&&I.phase!=="late"||I.preview==="plan",$=re?"eager":Uu[I.phase];re&&(o=E,t.push(I.pending?"check":"chat")),M($,E,I,!0)}else e.name==="receive"&&t.push("deliver"),I.phase!=="late"&&I.kind!=="quiet"&&r===I.phase&&e.name!=="receive"&&e.name!=="deliver"&&(I.kind==="soon"||I.kind==="today"?t.push("eager"):t.push("check")),e.name!=="deliver"&&e.name!=="receive"&&(E<e.arrive?e.wait=.7:e.wait=Math.min(e.wait,E-e.arrive+.7),e.end=e.arrive+e.wait,e.vocal=!1),r!==I.phase&&!I.near&&t.push(Uu[I.phase]);r=I.phase,s=I.key}if(E>=e.end){let H;e.name==="receive"?(H="deliver",t[0]===H&&t.shift()):p?(H=p,p=null,t=[],H==="receive"&&t.push("deliver")):H=u(I,E),M(H,E,I)}e.preview=I.preview;let z=e,G=E-z.arrive,j=E-z.start,V=G<0,ue=z.walk?Ml(j/z.walk):1,J=ue<.15?ue*ue/.255:ue>.85?1-(1-ue)**2/.255:(ue-.075)/.85,ve=Math.min(1,ue/.15,(1-ue)/.15),de=z.from[0]+(z.to[0]-z.from[0])*J,ye=z.from[1]+(z.to[1]-z.from[1])*J,Ne=-P-.12,Ve=z.fromYaw??Ne,We=z.yaw??Ne,Ze=z.walk?ka(z.heading,We,ts((G+.24)/.63)):We,ae=ka(Ve,Ze,ts(j/.48)),ge=(1-ts((w-1.45)/.63))*ts(w/.23),Se=(H,re)=>ts((G-H)/re),Ie=Se(.06,.49)*(1-Se(z.wait-.6,.6)),Re=V?"walk":z.name,He=H=>Re===H?Ie:0,Qe=H=>Re===H?Se(.22,.42)*(1-Se(z.wait-.64,.45)):0,L="neutral",xe=z.name==="deliver"?"letter":"none",he=+(xe==="letter"),pe=0,fe=0,Te=Qe("read"),be=Qe("tea"),we=He("snooze")*(1-ge),q=He("eager"),ce=He("stretch")*Math.sin(Bs*Ml((G-.22)/(z.wait-.46))),S=be*(Se(1.14,.82)-Se(2.7,.6));Re==="receive"?(xe="letter",he=Se(.57,.57),pe=ri(Bs*Se(.22,1.04)),L=G<.88?"surprise":"happy"):Re==="deliver"?(pe=Se(.15,.55)-Se(1.22,.48),fe=Se(.68,.68),he=1-Se(1.32,.4),L=G<1.3?"neutral":"happy"):Te||be?(xe=Te?"book":"cup",he=Te||be,L=Te?G>3.5&&["night","late"].includes(I.phase)?"sleepy":"curious":S>.65?"happy":"neutral"):Re==="snooze"||Re==="stretch"?L=Re==="stretch"&&G>2?"happy":"sleepy":["play","stars","listen","check","groom"].includes(Re)?L=Re==="play"&&G>2.9?"happy":"curious":Re==="eager"&&(L=G<.66?"surprise":"happy"),Re==="snooze"&&w>=1.35&&w<2.1&&(L="neutral"),w<1.35?L=d>1&&w<.35?"surprise":"happy":b&&!V&&["hello","chat","friend","listen"].includes(Re)&&(L="talk"),Re==="deliver"||Re==="receive"||(ae=ka(ae,Ne,ge));let B=H=>Math.max(-.94,Math.min(.94,yl(ri(H-ae),Nu(H-ae)))),Y=V?B(z.heading)*(1-ts(j/.45))+B(We)*ts((G+.48)/.48):0;c||(c=R+1.5+i()*2),R>=c&&(h=R+.09+.07*i(),c=R+(i()<.15?.29:1.95+i()*3.3));let ee=He("play"),W=ee*ri(Bs*Se(2.24,.75)),oe=ri(G*2.15)*.62,se=ka(Y+.24*He("listen")*z.sign+ee*oe+.18*Te*ri(G*2.76)+.34*q*ri(5*G),B(Ne),ge),me=ri(Bs*Se(1,.51))*.21*q+.37*W+q*ri(Bs*Se(1.87,.47))*.25,D=Re==="deliver"?1.35:Re==="play"&&z.say===vl.play[1]?2.87:.18,N=z.vocal&&G>=D&&G<D+(Re==="snooze"?2.45:3.45)?z.say:"";return{id:z.id,x:de,z:ye,yaw:ae,action:Re,face:L,prop:xe,grip:he,offer:pe,release:fe,read:Te,speed:ve,headTurn:se,nap:we,stretch:ce,tea:be,sip:S,play:ee,swat:W,hop:me,eager:q,rest:G,track:oe,stars:He("stars"),groom:He("groom"),friend:He("friend"),check:He("check"),blink:R<h,extra:d>1?ge:0,say:N,postTime:E-l,phase:I.phase,stride:J*Math.ceil(z.d/.39)*Bs,focus:ge}}function x(E,R){return d=E-f<3?d+1:1,f=E,d>=3?"ふふっ、くすぐったいにゃ！":d===2?"もっとなでてほしいにゃん":e?.name==="snooze"?"んにゅ…？　おはようにゃ":R.message||m(["呼んだかにゃ？","こっちにいるにゃ！","なでてくれたにゃん"])}function A(E,R){!Du[E]||!e||E==="receive"&&(e.name==="receive"||e.name==="deliver")||(p=E,["deliver","receive"].includes(e.name)||(e.end=Math.min(e.end,Math.max(e.arrive+.76,R+.76)),e.wait=e.end-e.arrive))}return{sample:_,touch:x,visit:A,returning(E){y=!0,A("hello",E)}}}var Kt=Math.PI,nt=Math.sin,En=Math.cos,wl=Math.abs,pn=16775675,Ga=16772538;var Al=2105425,zu={morning:["#7b9fef","#a8dcff","#ffdcdb","#ffe69e",1,.985,.94],noon:["#4f59dd","#7da6ff","#aeceff","#ffbdf6",1,1,1],dusk:["#5146b4","#ef84ac","#ffc88d","#ff9a92",1,.86,.82],night:["#171a68","#4c48c1","#704bd4","#eea2f7",.78,.79,.99],late:["#101447","#272e8a","#4a4eac","#9064de",.56,.61,.89]};function Xg(i,e){let t=zu[e],n=document.createElement("canvas");n.width=n.height=512;let s=n.getContext("2d"),r=s.createLinearGradient(80,0,400,512);t.slice(0,4).forEach((h,f)=>r.addColorStop(f/3,h)),s.fillStyle=r,s.fillRect(0,0,512,512);let o=8578,a=()=>(o=Math.imul(1664525,o)+1013904223>>>0)/4294967296;function l(h,f,d,p){let g=s.createRadialGradient(h,f,0,h,f,d);g.addColorStop(0,p),g.addColorStop(1,"transparent"),s.fillStyle=g,s.fillRect(h-d,f-d,2*d,2*d)}s.globalCompositeOperation="lighter";for(let h=0;h<(e==="late"?90:e==="night"?165:63);h++){let f=a()*512;l(f,396-.51*f+100*(a()+a()-1),a()*73+12,"#fa62bc20")}for(let h=0;h<560;h++){let f=512*a(),d=512*a(),p=a()*1.6;s.fillStyle="rgba(232,247,255,"+(.32+a()*.68)+")",s.beginPath(),s.arc(f,d,p,0,Kt*2),s.fill(),h%29===0&&(l(f,d,17,"#e5a2ffad"),s.fillRect(f-6,d-1,12,2),s.fillRect(f-1,d-8,2,16))}s.globalCompositeOperation="source-over",s.translate(...{morning:[312,201],noon:[271,141],dusk:[284,227],night:[289,173],late:[224,155]}[e]),s.rotate(-.38);let c=s.createLinearGradient(0,-48,0,46);c.addColorStop(0,"#fff7dc"),c.addColorStop(.55,"#ffb4e3"),c.addColorStop(1,"#9870ed"),l(0,0,96,"#ffbfed99"),s.fillStyle=c,s.beginPath(),s.arc(0,0,44,0,2*Kt),s.fill(),s.strokeStyle="#ffefc7",s.lineWidth=5,s.beginPath(),s.ellipse(0,0,79,16,0,-1,Kt+1),s.stroke(),new Uint8Array(i.memory.buffer,i.stars(),512*512*4).set(s.getImageData(0,0,512,512).data)}async function ku(i,e,t){let{instance:n}=await(t.ready??=WebAssembly.instantiate(El)),s=n.exports,r=s.memory.buffer,o=new Float32Array(r,s.matrix(),25),a=new Ke,l=new xt,c,h="",f=Bu(),d=0,p=0,g=new Float32Array(r,s.contact(),24e4),y=new Map,m=new Float32Array(r,s.geometry(),24e4*6),u=new Uint32Array(r,s.tris(),6e5);function M(D,N){if(y.has(D))return y.get(D);let H=N(),re=H.attributes.position,$=H.attributes.normal,F={v:d,n:re.count,t:p,count:H.index?.count||re.count};if(d+F.n>24e4||p+F.count>6e5)throw Error("Room geometry capacity exceeded");for(let O=0;O<re.count;O++,d++)m.set(re.array.subarray(O*3,O*3+3),d*6),m.set($.array.subarray(O*3,O*3+3),d*6+3),H.ao&&(g[d]=H.ao[O]);if(H.index)u.set(H.index.array,p);else for(let O=0;O<F.count;O++)u[p+O]=O;return p+=F.count,y.set(D,F),F}function _(D,N=0,H=0,re=0){let $=new Wt;return D.add($),$.position.set(N,H,re),$}function x(D,N,H,re,$,F,O=.16,C=0){let K=new Bt;return D.add(K),K.position.set(re,$,F),K.form={...N,col:H,gloss:O,mode:C},K}function A(D,N,H,re,$,F,O,C,K=0,ie=.24){let _e=K?M([$,F,O,K].join(","),()=>new Ki($,F,O,1,K)):M("box",()=>new Mn),le=x(D,_e,C,N,H,re,ie);return K||le.scale.set($,F,O),le}function E(D,N,H,re,$,F,O,C,K=.22){let ie=x(D,M("egg",()=>new Si(1,20,14)),C,N,H,re,K);return ie.scale.set($,F,O),ie}function R(D,N,H,re,$=.25){let F=M(JSON.stringify(N)+"r"+H,()=>new Gi(new Mi(N.map(O=>new k(...O))),Math.max(8,N.length*2),H,7,!1));return x(D,F,re,0,0,0,$)}function P(D,N,H,re,$,F,O,C=$){let K=x(D,M("c"+C/$,()=>new vi(1,C/$,1,24)),O,N,H,re);return K.scale.set($,F,$),K}let w=(D,N,H)=>{let re=Math.min(1,Math.max(0,(D-N)/(H-N)));return re*re*(3-2*re)},b=(D,N,H,re,$)=>w(D,N,H)-w(D,re,$),I=(D,N,H)=>D+Math.atan2(nt(N-D),En(N-D))*H,U=(D,N,H,re,$,F=.4,O=.018)=>{let C=x(D,M("shadow",()=>new ei(2,2).rotateX(-Kt/2)),10037113,N,O,H,F,3);return C.scale.set(re,1,$),C},z=new Wt,G=new Wt,j=_(z,-2.87,0,0),V=_(z,0,0,-2.87),ue=_(z,-2.87,0,0),J=_(z,0,0,-2.87);ue.rotation.y=Kt/2,j.rotation.y=Kt/2;let ve=_(z),de=e===2?12:8,ye=(de-8)*.375;A(ve,0,-.16,0,6.07+2*ye,.3,6.07+2*ye,16351941,.075,.8);for(let D=0;D<de;D++)for(let N=0;N<de;N++)A(ve,(D-(de-1)/2)*.75,-.036,(N-(de-1)/2)*.75,.748,.073,.748,(D+N)%2?16750278:16756441,.022,.36);for(let D of[-1,1]){for(let N of[-.258,-.042])A(ve,0,N,(3.028+ye)*D,5.97+2*ye,.019,.014,16771326),A(ve,(3.028+ye)*D,N,0,.014,.019,5.97+2*ye,16771326);for(let N=1;N<de;N++)A(ve,(N-de/2)*.75,-.15,(3.032+ye)*D,.012,.22,.012,16767487),A(ve,(3.032+ye)*D,-.15,(N-de/2)*.75,.012,.22,.012,16767487)}function Ne(D,N,H,re,$,F){let O=_(D,N,H,re);A(O,0,0,0,$,$,$,F,.04,.77);for(let C of[-1,1])for(let K of[-1,1])A(O,0,C*$/2,K*$/2,$,.018,.018,16772863),A(O,C*$/2,0,K*$/2,.018,$,.018,16772863),A(O,C*$/2,K*$/2,0,.018,.018,$,16772863);return O}let Ve=[[-2.3,1.91,.57],[2.18,-2.22,.62],[1.99,1.75,.51],[-1.12,2.44,.32],[-1.95,-1.85,.49],[2.44,.21,.34]].map(([D,N,H],re)=>Ne(G,D,-.75,N,H,re%2?15112935:11841532));A(ve,0,-.42,0,4.12,.42,4.12,12355042,.09,.8);function We(D,N,H,re,$,F,O=!1){let C=_(D,N,0,0),K=Array.from({length:33},(Q,Ce)=>[H*.5*En(Ce*Kt/32),re+$*nt(Ce*Kt/32),0]),ie=M("arch"+H,()=>{let Q=new Pt,Ce=[],Le=[];for(let Ge=0;Ge<K.length;Ge++){let[Be,Ye]=K[Ge];if(Ce.push(Be/H,-.5,0,Be/H,Ye/(re+$)-.5,0),Ge){let et=2*Ge;Le.push(et-2,et-1,et,et,et-1,et+1)}}return Q.setIndex(Le),Q.setAttribute("position",new st(Ce,3)),Q.computeVertexNormals(),Q});x(C,ie,F,0,(re+$)/2,0,.08,O?2:1).scale.set(H,re+$,1);let le=[[H/2,.01,0],[H/2,re*.88,0],...K,[-H/2,re*.88,0],[-H/2,.01,0]];if(R(C,le,.105,O?9864174:15434689,.68),R(C,le,.043,O?15782655:16766185,.55).position.z=.088,R(C,le,.023,pn,.15).position.z=.124,!O){for(let Q of[-1,0,1]){let Ce=re+$*Math.sqrt(1-Q*Q*.31);A(C,Q*H*.277,Ce/2,.03,.061,Ce,.075,14385595,.016),A(C,Q*H*.277,Ce/2,.075,.022,Ce,.015,16774907)}A(C,0,re*.94,.05,H,.062,.075,14189765,.012),A(C,0,re*.94,.09,H,.02,.02,pn)}A(C,0,.12,.1,H+.14,.19,.25,16754644,.038)}We(j,.36,4.63,2.31,1.09,16767981),We(V,.12,3.65,2.05,1.47,5652906,!0);for(let[D,N,H]of[[j,-2.39,1],[V,2.48,.95],[V,-2.44,.84]])A(D,N,.49,0,H,.97,.11,16760031,.035,.59),A(D,N,.97,0,H,.055,.15,16772351,.018,.75);let Ze=_(j,1.19,.02,.37);A(Ze,0,1.01,0,2.09,2,.51,13588376,.05);for(let D of[1.37,2.03,.71])A(Ze,0,D,.02,2.18,.072,.62,16755924,.022);for(let D=0;D<11;D++)for(let N of[0,1]){let H=.35+.19*wl(nt(D*4+N));A(Ze,-.89+D*.174,.75+N*.66+H*.5,.29,.146,H,.22,[14385339,16225731,11113179,16761565,16764060][(D+N*3)%5],.013),A(Ze,-.89+D*.174,.84+N*.66,.405,.116,.025,.016,16772341)}let ae=_(ue,.58,0,1.09);U(ae,0,0,1.75,.91,.55),A(ae,0,.43,-.51,2.63,.94,.37,16082590,.16),A(ae,0,.29,0,2.64,.36,1.04,15160727,.13);for(let D of[-1,1]){A(ae,D*.525,.86,-.4,1.05,.79,.33,16746676,.15).rotation.x=-.13,A(ae,D*.52,.53,.05,1.03,.25,.92,16751300,.11),A(ae,D*1.2,.57,0,.35,.73,1.14,16744624,.11);for(let N of[-1,1])P(ae,D*1.03,.095,N*.37,.071,.19,13587357)}A(ae,.68,.88,-.09,.57,.52,.24,Ga,.116).rotation.z=.25;let ge=_(j,-1.76,0,.49);U(ge,0,0,.64,.57),P(ge,0,.35,0,.36,.66,12100078,.26),P(ge,0,.65,0,.38,.074,16569850),P(ge,0,.69,0,.31,.024,7627949);for(let D=0;D<9;D++)P(ge,0,.76+D*.17,0,.09,.17,D%2?7625640:8877254,.128);for(let D=0;D<12;D++){let N=_(ge,0,2.12,0);N.rotation.y=D*2.4;let H=[],re=[];for(let $=0;$<=9;$++){let F=$/9,O=.158*nt(F*Kt)**.74,C=.62*nt(2.9*F)+F*(D%2?.47:-.28),K=F*(D%2?.66:1.02);if(H.push(K,C,-O,K,C+.55*O,0,K,C,O),$)for(let ie=0;ie<2;ie++){let _e=$*3+ie;re.push(_e-3,_e-2,_e,_e,_e-2,_e+1)}}x(N,M("leaf"+D%2,()=>{let $=new Pt;return $.setAttribute("position",new st(H,3)),$.setIndex(re),$.computeVertexNormals(),$}),[11573990,9476325,9073100][D%3],0,0,0,.47)}let Se=_(J,.74,0,.68);U(Se,0,0,1.43,.68,.42);for(let D of[-.86,.86])for(let N of[-.31,.31])A(Se,D,.47,N,.11,.93,.11,14844866,.03);A(Se,0,.96,0,2.13,.15,1.04,16755418,.065);let Ie=_(Se,.23,1.08,-.12);Ie.rotation.y=-.22,A(Ie,0,.02,0,.64,.14,.52,14128601,.05),A(Ie,0,.54,0,1.08,.93,.65,16767983,.12,.6),A(Ie,0,.56,.33,.91,.72,.07,6769042,.034),A(Ie,0,.56,.37,.8,.6,.04,5723834,.02),A(Ie,0,.56,.396,.4,.26,.014,16770796);for(let D of[-1,1])A(Ie,D*.094,.626,.408,.235,.026,.018,16739751).rotation.z=D*.58;A(Se,.2,1.073,.34,.94,.081,.3,pn,.03);for(let D=0;D<9;D++)for(let N=0;N<3;N++)A(Se,-.183+D*.095,1.12,.248+N*.091,.08,.024,.071,16230870);A(Se,0,.65,-.35,1.82,.44,.1,15699649,.046);for(let D of[-1,1])A(Se,D*.44,.68,-.417,.83,.31,.06,16758486,.025),E(Se,D*.44,.68,-.459,.059,.059,.039,Ga,.74);for(let D=-2;D<=2;D++)A(Ie,D*.096,.6,-.329,.036,.28,.02,11306680,.009);let Re=_(z,-2.39,.01,-2.33);U(Re,0,0,.75,.74);for(let D=0;D<3;D++){let N=_(Re,0,D*.129+.076,0);N.rotation.y=.17*D,A(N,0,0,0,.67,.113,.74,[11766998,16745388,8360427][D],.023),A(N,-.02,0,0,.66,.066,.746,pn)}let He=_(z,2.44,.016,2.44);He.rotation.y=-2.36,U(He,0,0,.52,.43),P(He,0,.048,0,.22,.09,15492522),P(He,0,.275,0,.056,.48,12160987),A(He,0,.66,0,.58,.43,.39,16736671,.12,.48);for(let D of[-1,1]){A(He,0,.66,D*.196,.306,.193,.021,pn,.01);for(let N of[-1,1])A(He,N*.077,.705,D*.21,.189,.02,.014,16738721).rotation.z=N*.54}A(He,0,.892,0,.415,.018,.07,8597870,.009);let Qe=_(G,2.661,.673,2.254);Qe.rotation.y=-2.36;let L=_(Qe);P(L,0,.227,0,.022,.45,9981842),A(L,.099,.422,0,.24,.152,.025,16736409,.012),E(L,0,0,0,.065,.065,.06,Ga);let xe=Array.from({length:9},(D,N)=>{let H=_(G);for(let re=0;re<2;re++)E(H,0,0,0,.027,.117,.026,N%3?16774845:pn).rotation.z=re*Kt/2;return H}),he=_(j,1.72,0,.88);P(he,0,2.8,0,.022,1.02,11299753),P(he,0,2.45,0,.11,.12,16755320);let pe=_(G,-1.99,2.18,-1.72);E(pe,0,0,0,.31,.31,.31,16773046,.57).form.mode=1;let fe=_(G,.97,2.4,-2.13);A(fe,0,0,0,.46,.29,.04,16774652,.018);for(let D of[-1,1])A(fe,D*.11,.06,.027,.26,.03,.02,16206492).rotation.z=D*.59;let Te=Array.from({length:3},()=>{let D=_(G);for(let N of[-1,1])A(D,0,.092*N,0,.18,.044,.045,16773286,.018);return A(D,0,0,0,.25,.044,.045,16773286,.018).rotation.z=.84,D});function be(D,N,H,re,$,F){let O=_(G,N,0,H);O.scale.setScalar(re);let C=U(O,0,0,1.28,.91,.52,.035);U(O,0,0,.64,.41,.56,.042);let K=_(O),ie=_(K,0,1.23,.02),_e=[],le=[],Q=[],Ce=[],Le=D===1,Ge=D===2,Be=D===3;E(ie,0,0,0,.79,.6,.572,$,.26);let Ye=_(K,0,.39,-.19);Be?(E(Ye,.63,.19,0,.27,.56,.26,$).rotation.z=-.79,E(Ye,.94,.51,0,.213,.267,.204,pn).rotation.z=-.79):E(Ye,.04,.1,-.26,.245,.245,.245,pn),E(K,0,.49,0,.43,.49,.35,$),E(K,0,.48,.21,.308,.34,.18,pn);let et=_(ie,0,-.178,.552);E(ie,0,-.141,.507,Be?.31:.237,.178,.092,pn),E(et,0,.102,.048,.068,.043,.031,Al),et.position.z+=.052,R(et,[[-.14,.034,0],[-.109,-.003,0],[-.05,-.006,0],[0,.032,0],[.049,-.006,0],[.107,-.004,0],[.14,.034,0]],.024,Al,.04);let Mt=E(et,0,-.008,-.01,.075,.068,.022,11609952,.02);for(let je of[-1,1]){let mt=_(ie,(Ge?.561:Le?.304:.37)*je,.345,0);if(Ce.push(mt),Ge)E(mt,0,.065,0,.263,.251,.168,$),E(mt,0,.074,.083,.174,.157,.104,F);else if(Le)E(mt,0,.414,0,.215,.592,.153,$),E(mt,0,.448,.07,.127,.438,.104,F);else{let Qt=M("pointed",()=>{let Xt=new Si(1,16,14),Rt=Xt.attributes.position;for(let Ot=0;Ot<Rt.count;Ot++){let Vt=1-.51*Rt.getY(Ot);Rt.setX(Ot,Rt.getX(Ot)*Vt),Rt.setZ(Ot,Rt.getZ(Ot)*Vt)}return Xt.computeVertexNormals(),Xt});x(mt,Qt,$,0,.229,0,.16).scale.set(.274,Be?.462:.602,.219),x(mt,Qt,F,0,.208,.12,.1).scale.set(.163,Be?.316:.39,.125)}let St=_(ie,.298*je,.044,.51);St.rotation.y=je*.282,Q.push(St),E(St,0,0,.036,.086,.126,.064,Al,.13),E(St,-.032,.053,.095,.024,.026,.014,pn,.03).form.mode=1,E(ie,.48*je,-.115,.443,.104,.056,.027,16753583,.06).rotation.y=je*.57,_e.push(E(O,.235*je,.106,.093,.175,.114,.206,$));let at=_(K,je*.34,.59,.175);le.push(at),E(at,0,-.101,.085,.124,.188,.153,$).rotation.x=-.28,Be&&E(at,0,-.19,.141,.111,.099,.125,pn)}if(Le){for(let je of[-1,1])E(ie,.407+je*.106,.499,.211,.134,.105,.061,6414299).rotation.z=je*.43;E(ie,.407,.499,.277,.075,.072,.046,Ga)}Ge&&(P(K,0,.698,0,.433,.146,8940772),A(K,.176,.553,.358,.14,.32,.068,12032255,.026).rotation.z=.36);let ze=new k,Je=Ge?Array.from({length:3},(je,mt)=>{let St=_(G);return E(St,0,0,0,.079,.079,.075,12312575,.74),E(St,-.029,.042,.053,.019,.019,.019,pn),St}):[],rt=-1,pt=0;return{root:O,point:ze,tick(je,mt,St){let at=je*(1.95+D*.21)+D*1.7,Qt=nt(je*.94+D*2.11),Ut=nt(at*1.24),gn=Math.max(0,En(at*.91))**8*(mt?.135:.057);pt+=(Number(mt)-pt)*(1-Math.exp(-8*Math.max(0,Math.min(.25,je-rt)))),rt=je;let Xt=je%42,Rt=Ge?b(Xt,6,7.8,17,19)*(1-pt):0,Ot=Be?b(Xt,3,5,14,16):0,Vt=Be?b(Xt,5,5.6,13.4,14):0,T=Le?b(Xt,22,24,31,33):0,Z=Le?b(Xt,2,4.5,10.5,13)+b(Xt,25,27,30,32):0,ne=Le?nt(Kt*Z):Be?nt(Kt*Ot):0,te=ne*Math.abs(nt(7*je))*(Le?.31:.12),X=Ge?ae.scale.y*.65:0;O.position.set(N+.048*Qt+(Le?.38*Z:Be?-.64*Ot:0),X,H+.042*En(je*1.05+D*2.11)-(Le?.52*Z:Be?.39*Ot:0));let Ae=-St+.47*nt(St+.69813)*(1-pt)+nt(at*.65)*.17+(Le?.29:Be?-.21:0),De=Be?b(Xt,2.3,3.3,13.9,14.9):0,Me=Be?De:Le?T:.64*Rt;O.rotation.y=I(Ae,Be?3.4:Le?2.86:1.1,Me*(1-pt));let Ee=Rt*.18;K.position.y=.02+.025*Ut+gn+te-Ee,ie.rotation.x=-.365+.054*nt(at*1.38)+.062*pt*nt(at*3)+Rt*.53+.18*Vt-.32*T,ie.rotation.y=.13*En(at*.96)+nt(je*2.2)*.13*Vt,ie.rotation.z=.065*Ut+.29*Rt;let ke=wl(nt(je*.864+D*1.472+.51));for(let Oe=0;Oe<2;Oe++){let Fe=Oe*2-1;Q[Oe].scale.y=Math.max(.069,Math.min(1,ke*13+.055)*(1-Rt)),Ce[Oe].rotation.z=Fe*(Le?-.21:Be?-.31:-.082)+.075*nt(at*1.72+Fe)+Fe*(te*.87+Rt*.12),le[Oe].rotation.z=Fe*(.25+.16*Ut+pt*(1+.65*nt(3*at))+te),le[Oe].rotation.x=-Vt*(1.89+.48*nt(je*10+Oe*Kt)),le[Oe].position.y=.59+.51*Vt,_e[Oe].position.y=.112+gn+te+.05*Math.max(0,Fe*nt(at*1.78))+.09*ne*Math.max(0,Fe*nt(je*9)),_e[Oe].position.z=.093+Ee+.144*ne*Fe*En(je*9)}for(let Oe=0;Oe<Je.length;Oe++){let Fe=Je[Oe],$e=(je*.57+Oe/3)%1;Fe.visible=Rt>.05&&O.visible,Fe.position.copy(O.position),Fe.position.y+=1.19+.81*$e,Fe.position.x+=.44+.14*nt(4*$e),Fe.position.z+=.39,Fe.scale.setScalar((.58+$e)*Rt*nt(Kt*$e))}Ye.rotation.z=.19*Ut,Ye.rotation.y=.35*nt(at*.98),Mt.scale.y=.006+pt*(.042+.032*nt(je*18)),C.scale.x=1.02-gn-te*.64},anchor(){return ze.set(0,.62,0).applyMatrix4(ie.matrixWorld).applyMatrix4(we),{front:q.elements[2]*O.position.x+q.elements[10]*O.position.z>.35,x:.5+ze.x/ee,y:.5-ze.y/ee*852/736,r:re/ee,h:re*(Le?1.33:1.08)/ee}}}}let we=new xt,q=new xt,ce=i.getContext("2d",{alpha:!1}),S=Fa({actors:G,group:_,obj:x,shape:M,shadow:U,view:we,rot:q,box:A}),v,B=[S,be(1,-1.34,2.25,.743,16774117,16754877),be(2,-1.54,-.21,.785,7459327,12363004),be(3,2.13,-.94,.81,16751173,16769968)],Y=Cu({variant:e,decor:z,actors:G,cat:S,pets:B,left:j,right:V,lowLeft:ue,lowRight:J,tile:ve,jewels:Ve,couch:ae,desk:Se,shelf:Ze,post:He,flag:Qe,basket:Re,globe:he,lamp:pe,plant:ge,arch:We,obj:x,group:_,box:A,cyl:P,ball:E,shadow:U,tube:R,shape:M}),ee=9.25,W="",oe,se=[];function me(D){D.updateMatrixWorld(!0),D.traverseVisible(N=>{if(!N.form)return;let{v:H,n:re,t:$,count:F,col:O,gloss:C,mode:K}=N.form;l.multiplyMatrices(we,N.matrixWorld),o.set(l.elements),o.set(a.getNormalMatrix(l).elements,16),s.object(H,re,$,F,O,C,K)})}return(D,N,H,re,$=!1,F=99,O={})=>{let C=N-.69813,K=.441,ie=Math.max(1,Math.min(1160,Math.round(re))),_e=Math.round(ie*736/852);if((i.width!==ie||!oe)&&(i.width=ie,i.height=_e,oe=new ImageData(new Uint8ClampedArray(r,s.image(),ie*_e*4),ie,_e)),O.ride)return v??=Ru({shape:M,obj:x,group:_,box:A,ball:E,tube:R,shadow:U,cyl:P}),S.scene.parent!==v.seat&&v.seat.add(S.scene),ee=7.35,we.makeRotationX(.245).multiply(q.makeRotationY(N+.55)),we.elements[13]=-1.31,s.begin(ie,_e,ee,0),W="",S.tick(D,!1,0,!0,N,F,{...O,prop:"none"}),v.update(D),me(v.world),ce.putImageData(oe,0,0),[];S.scene.parent!==G&&G.add(S.scene);let le=O.visitor||0;if(S.scene.visible=!le,B.slice(1).forEach((ze,Je)=>{ze.root.visible=!le||le===Je+1}),$)return ee=1830*S.unit,we.makeRotationX(.126).multiply(q.makeRotationY(N-.204)),we.elements[13]=-690*S.unit,we.elements[12]=-185*En(N-.204)*S.unit,s.begin(ie,_e,ee,0),W="",S.tick(D,!1,0,!0,N,F,O),me(S.scene),ce.putImageData(oe,0,0),[];ee=O.span,Y.apply(O),we.makeRotationX(K).multiply(q.makeRotationY(C)),we.elements[13]=-.89,j.visible=nt(C)<-.06,V.visible=En(C)>.06,Ie.visible=En(C)>-.16,ae.scale.y=.72+.28*Math.min(1,Math.max(0,1-nt(C)*2));let Q=O.life||f.sample(O.roomClock??D,D,C,F,H===0,Ou(Date.now())),Ce=Q.phase,Le=O.finish,Ge=Ce+"/"+ee+"/"+JSON.stringify(O.layout);if(Ge!==h){O.createInteriors&&!c&&(c=O.createInteriors({tile:ve,left:j,right:V,shelf:Ze,couch:ae,desk:Se,plant:ge,group:_,ball:E,tube:R,box:A})),c?.(Le),h=Ge,Xg(s,Ce);let[,,,,ze,Je,rt]=zu[Ce],pt=(je,mt)=>{if(!je.form||je.form.mode===2||je.form.mode===3)return;let St=je.form,at=St.base??=St.col,Qt=Ut=>1-mt*(1-Ut);St.col=Math.round((at>>16)*Qt(ze))*65536+Math.round((at>>8&255)*Qt(Je))*256+Math.round((at&255)*Qt(rt))};z.traverse(je=>pt(je,1));for(let je of B.slice(1))je.root.traverse(mt=>pt(mt,.56))}let Be=ie+"/"+N+"/"+Ge;s.begin(ie,_e,ee,Be===W?1:0),Be!==W&&(me(z),s.save(),W=Be);for(let ze=0;ze<Ve.length;ze++)Ve[ze].position.y=-.765+.106*nt(D*1.36+ze);let Ye=Q.postTime,et=Ce==="night"||Ce==="late";pe.scale.setScalar((et?1.11:1)+.037*nt(D*2.8)),pe.visible=j.visible;let Mt=Q.action==="receive"||Q.action==="check";fe.visible=Ie.visible&&Mt,fe.position.y=2.39+.08*nt(D*6.2),fe.scale.setScalar(.75+.19*nt(D*5));for(let[ze,Je]of Te.entries()){if(Je.visible=!le&&Q.nap>.15,!Je.visible)continue;let rt=(ze/3+D*.49)%1;Je.position.set(Q.x+.89*En(C)+.14*nt(rt*5),1.48+1.31*rt,Q.z+.86*nt(C)),Je.scale.setScalar(Math.sin(Math.PI*rt)*Q.nap*(.68+rt*.52)),Je.rotation.y=-C,Je.rotation.z=.23*nt(rt*5)}L.rotation.z=-1.54*(1-b(Ye,0,.54,17.6,18.2));for(let ze=0;ze<xe.length;ze++){let Je=ze*2.4,rt=Math.min(1,Math.max(0,(Ye-ze*.045)/1.32)),pt=xe[ze];pt.visible=rt>0&&rt<1,pt.position.set(2.44+.68*nt(Je)*rt,.82+1.34*rt-rt*rt*.45,2.44+.68*En(Je)*rt),pt.rotation.y=-C,pt.rotation.z=Je+rt,pt.scale.setScalar(nt(Kt*rt)**.78)}if(B.forEach((ze,Je)=>ze.tick(D,H===Je,C,!1,N,F,{...O,life:Q})),!le&&Q.friend>.05){let ze=B[1].root;ze.rotation.y=I(ze.rotation.y,1.48,Q.friend),ze.position.y+=Q.friend*.18*wl(nt(D*4))}if(le){let ze=B[le].root;ze.position.set(.65+.1*nt(D),0,.95+.1*En(D)),ze.rotation.y=-C+.18*nt(D*1.4)}if(Y.pose(O),me(G),ce.putImageData(oe,0,0),se=B.map(ze=>ze.anchor(ee)),Q.measure){let ze=0;for(let Je=0;Je<10;Je++)for(let rt=0;rt<10;rt++){let pt=4*(Math.floor(_e*(.18+.07*Je))*ie+Math.floor(ie*(.18+.07*rt)));ze+=oe.data[pt]*.21+oe.data[pt+1]*.72+oe.data[pt+2]*.07}se.light=ze/25500}if(Q.peek!=null){let ze=S.joints.pawR.getWorldPosition(new k).applyMatrix4(we);se.contact={x:.5+ze.x/ee,y:.5-ze.y/ee*852/736}}se.targets=[];for(let[ze,Je,rt,pt,je]of[["receive",2.44,.68,2.44,!0],["check",.97,1.66,-2.05,Ie.visible],["stars",.14,2.59,-2.87,V.visible],["read",-1.77,.62,-.58,!0]]){if(!je)continue;let mt=new k(Je,rt,pt).applyMatrix4(we);se.targets.push({name:ze,x:.5+mt.x/ee,y:.5-mt.y/ee*852/736})}return se}}var Vu=`:host{display:block;max-width:480px;margin:auto;container-type:inline-size;background:#f4f5f8;color:#203650;font:14px/1.5 var(--seed,sans-serif);--up:-3px -4px 8px #fff,3px 4px 7px #2a41502a,1px 2px 2px #5e6f851f,inset 1px 1px 1px #fff;--silver:linear-gradient(150deg,#fff,#edf0f5);--blue:#126993;--sub:#56677c;--gap:clamp(12px,4cqw,18px)}
*{box-sizing:border-box}main{height:100%;overflow-y:auto;overflow-x:hidden;-webkit-overflow-scrolling:touch;overscroll-behavior:contain;scrollbar-width:none;padding:env(safe-area-inset-top) 0 max(12px,env(safe-area-inset-bottom));background:radial-gradient(ellipse at 26% 20%,#fafbfc,#f0f1f4 86%);font-size:clamp(12px,3.56cqw,15px)}
button{display:inline-flex;align-items:center;justify-content:center;gap:.45em;border:0;color:inherit;font:inherit;font-weight:700;background:transparent;padding:0;min-height:44px;cursor:pointer;touch-action:manipulation;-webkit-tap-highlight-color:transparent;transition:transform .16s,box-shadow .15s}
button:disabled{opacity:.46;cursor:default}button:focus-visible{outline:3px solid #1578b5;outline-offset:2px}
button:active:enabled{transform:translateY(1.6px) scale(.983);box-shadow:inset 1px 2px 5px #16334940,inset -1px -1px 1px #fff}
svg{width:1.28em;height:1.28em;fill:none;stroke:currentColor;stroke-linecap:round;stroke-linejoin:round;stroke-width:1.7;flex:none}
header{height:clamp(64px,18.96cqw,80px);padding:0 5cqw;display:grid;grid-template-columns:1fr auto 1fr;align-items:center}
header>:last-child{justify-self:end}header>:first-child{justify-self:start}.logo{display:block;width:20cqw}
h1,h2,p{margin:0;text-align:center}h1{font-size:1.31em;letter-spacing:.055em}h2{display:flex;align-items:center;justify-content:center;gap:.44em;font-size:1.26em;letter-spacing:.036em}
.cap,.key,.plate,.tray,.linebtn{box-shadow:var(--up);background:var(--silver);border:1px solid #ffffffbb}
.cap{width:44px;height:44px;border-radius:50%;font-size:15px}.text{min-width:44px;color:var(--blue)}
.key{min-width:0;flex:1;min-height:49px;border-radius:34px;color:var(--blue);font-size:1.05em}
.primary,.switch .active,.pin.selected,.spots .selected{color:white;border:1px solid #3598c5;background:linear-gradient(#56add5 0,#1283b6 17%,#076995 68%,#168cbe 93%,#7abdda);box-shadow:inset 0 2px 2px #ffffffcf,inset 0 -2px 3px #a2dcee8a,1px 3px 5px #07547e55,-1px -2px 4px white;text-shadow:0 1px 2px #174a7494}
.key.sel{box-shadow:inset 1px 2px 6px #15597752;background:#e2f4fc;border-color:#70b7d7}
.switch{display:flex;background:linear-gradient(#d7dce3,#f9fafc);box-shadow:inset 2px 2px 5px #41557145,0 1px 1px #fff;border-radius:34px;padding:3px}
.switch button{flex:1;border-radius:30px;color:#53667b;min-height:42px;font-size:.97em;white-space:nowrap;gap:1.1cqw}
.switch .active{color:white}.switch svg{width:1.26em}.storetop{padding:0 5cqw}.types,.wallet,.state,.linebtn,.actions,.spots,.little{display:flex;align-items:center}
.types button{flex:1;color:var(--sub);position:relative}.types .here{color:#206650}.here:before{content:"";width:6px;height:6px;border-radius:50%;background:#347765}
.types button+button:after{content:"";width:1px;height:13px;background:#cad1dc;position:absolute;left:0}
.wallet{padding:0 1.55cqw 2.4cqw;gap:1.5cqw;font-size:.93em;color:var(--sub)}.wallet svg{color:var(--blue)}.wallet b{margin-left:auto;color:#2e4360;font-size:1.43em;letter-spacing:.025em}
.grid{padding:0 2.05cqw;display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:3.34cqw 2.56cqw}
.plate{flex-direction:column;display:flex;gap:0;padding:1.82cqw 1.7cqw .1cqw;border-radius:5.3cqw;background:linear-gradient(130deg,#fafafa,#eff1f5);width:100%;min-width:0;text-align:left}
.package{width:100%;overflow:hidden;border-radius:2.32cqw;background:white;box-shadow:1px 2px 2px #18334c50,2px 4px 8px #142d4730;font-size:3.205cqw;color:#253752;font-weight:400}
.window{position:relative;aspect-ratio:168/219;overflow:hidden}.window .logo,.window .number{position:absolute;z-index:1;top:7.2%;left:6.5%;width:41%}
.window .number{left:auto;right:6%;width:auto;font-weight:700;font-size:.8em;color:#465b72;top:5.6%}.number b{margin-left:.35em;font-size:1.78em;line-height:1.3}
.product{display:block;width:100%;position:absolute;inset:0}.window:after{content:"";position:absolute;bottom:0;width:100%;height:1.32%;background:linear-gradient(to right,#d4a16c 75%,#337465 75%)}
.print{position:relative;aspect-ratio:168/58;padding:5.7% 7% 0;background:linear-gradient(120deg,#fff,#f5f6fa);letter-spacing:.035em}
.print div{display:flex;align-items:center;justify-content:space-between;font-size:.8em;color:#52647b;letter-spacing:.087em;margin-top:1%}
.print i{width:18%;height:1em;background:repeating-linear-gradient(90deg,#435574 0 1px,transparent 1px 2px,#435574 2px 2.55px,transparent 2.55px 4px)}
.state{font-weight:400;gap:1cqw;width:100%;height:9.35cqw;font-size:3.08cqw;color:#53607b;padding:0 1.2cqw}
.state b{font-size:1.13em;margin-left:auto;color:#233754}.state svg{color:#db5b90}.state svg:last-child{width:.96em}
.material{position:absolute;inset:0;background:linear-gradient(#ebf7f8 18%,#b8d9de 19%,#e1f4f2 94%,#81adba);border:.41em ridge #c8e3e8;border-radius:10px}
.material:after{content:"";position:absolute;left:18%;width:62%;height:55%;bottom:9%;background:linear-gradient(90deg,#ffccde 50%,#c6bceb 50%);box-shadow:1px 2px 4px #2934644d,-6px -4px 0 #ecefff;border-radius:4px}
.floor:after{background:repeating-conic-gradient(#ffabc8 0 25%,#ffdce6 0 50%) 0/50% 50%;aspect-ratio:1;height:auto}
.actions{gap:2.9cqw;margin:3cqw 0 0}.line{color:var(--sub);font-size:.93em;line-height:1.65;margin:2.5cqw 0}.fine{font-size:.83em;letter-spacing:.075em;margin-top:5cqw}
.little{justify-content:center;color:var(--sub);margin-top:3cqw}.little button{font-weight:400}.tray{padding:4.65cqw 4cqw;margin:1cqw 3.5cqw 0;border-radius:6cqw}
footer{padding:0 5cqw;display:flex;justify-content:center}.stage{position:relative;margin:1.5cqw auto 1.3cqw;width:100%;aspect-ratio:1.135;isolation:isolate}
.render{display:block;width:100%;height:100%}.pin{position:absolute;translate:-50% -50%;min-height:0;width:31px;height:31px;border-radius:100%;background:#fffffff2;color:#116e91;box-shadow:0 2px 6px #46306768;border:1.6px solid #3c9ab6;z-index:3}
.pin:before{content:"";position:absolute;inset:-6px;border-radius:50%}.pin.fixed{width:23px;height:23px;border:1px solid #fff9;color:white;background:#384469d9;font-size:10px;z-index:1}
.spots{justify-content:space-between;gap:1.5cqw}.spots button{flex:1;border-radius:13px;font-size:.91em;min-height:44px;box-shadow:var(--up);background:var(--silver)}
.spots button.selected{background:linear-gradient(#46a6ce,#066e9c);color:white}
.list,.choices{display:grid;gap:2.1cqw}.list{grid-template-columns:1fr 1fr}
.linebtn{gap:1.2cqw;padding:0 2.5cqw;border-radius:14px;justify-content:flex-start;min-height:49px;font-size:.92em}
.list .linebtn{display:grid;grid-template-columns:auto 1fr auto;grid-template-rows:1fr 1fr;row-gap:0;padding:1.7cqw}
.list .linebtn b{grid-row:1/3;color:#277597;align-self:center;width:1.6em}.linebtn small{margin-left:auto;color:var(--sub);font-size:.921em;font-weight:400}
.list .linebtn small{grid-column:2;margin:auto}.list .linebtn svg{grid-column:3;grid-row:1/3}
.linebtn svg{color:#d95890;width:1.06em}.feedback{min-height:1.65em;color:#435c79;font-size:.88em}
.focus{width:min(68cqw,300px);margin:1cqw auto 4.5cqw}.focus .plate{padding:2.65cqw 2.3cqw}.focus .package{font-size:min(4.56cqw,20px)}
.turntable{position:absolute;left:6.9%;right:6.9%;top:24.7%;height:73.9%;border-radius:50% 50% 0 0/46% 46% 0 0;overflow:hidden}
.atlas{background-size:1600% 1200%;background-repeat:no-repeat}
.motion,[data-page=detail]>.actions{margin:3.25cqw 7cqw}
[data-page=detail]>.line,[data-page=store]>.line{padding:0 4cqw}
@media(max-height:700px){.focus{width:54cqw}.focus .package{font-size:3.55cqw}.tray{padding-block:3cqw}.actions{margin-top:2cqw}.line{margin-block:1.6cqw}}
@media(prefers-reduced-motion:reduce){button{transition:none}}

.return{display:inline-flex;align-items:center;gap:2px;min-width:64px;min-height:44px;text-decoration:none;color:var(--blue);font-weight:700;touch-action:manipulation}
.return:focus-visible{outline:2px solid var(--blue);outline-offset:1px}
button,.return{-webkit-user-select:none;user-select:none;-webkit-touch-callout:none}
button{appearance:none;-webkit-appearance:none}
.pin:before{inset:-8px}.pin.fixed:before{inset:-11px}.switch button{min-height:44px}
@supports (padding-left:env(safe-area-inset-left)){
 main{padding-left:env(safe-area-inset-left);padding-right:env(safe-area-inset-right)}
}

.stage{aspect-ratio:852/736;background:white;box-shadow:0 -3cqw 3cqw -2cqw white,0 3cqw 3cqw -2cqw white}
.stage canvas{display:block;width:100%;height:100%}
.compare{margin:1.6cqw 4cqw 3cqw;text-align:center}
.compare .key{font-size:.96em;padding:0;flex:1;min-height:44px}
.compare .actions{margin:2cqw 0}
.compare .line{margin:1.6cqw 0}
.compare h2{font-size:1.05em}
`;var Yg={back:"M15 4 7 12l8 8",next:"M9 5l7 7-7 7",close:"M5 5l14 14M5 19 19 5",bag:"M4 8h16l1 13H3ZM8 9V6a4 4 0 0 1 8 0v3",home:"M2 11 12 2l10 9M5 9v12h14V9M10 21v-7h4v7",sofa:"M5 11V6q0-3 3-3h8q3 0 3 3v5M2 17v-6a2 2 0 0 1 4 0v3h12v-3a2 2 0 0 1 4 0v6q0 2-2 2H4q-2 0-2-2M5 19v2M19 19v2",wall:"M4 2h16v20H4ZM8 3v18m4 0V3m4 0v18",floor:"M1 12 12 3l11 9-11 9ZM6 8l11 9M7 17 18 8",undo:"M9 5 3 10l6 5M4 10h11a6 6 0 0 1 0 12h-2",turn:"M20 8a9 9 0 1 0 1 7M20 2v7h-7",box:"M2 7l10-5 10 5v11l-10 5-10-5ZM2 7l10 5 10-5M12 12v11M7 4.5l10 5",lock:"M5 10h14v11H5ZM8 10V7a4 4 0 0 1 8 0v3M12 14v3",check:"M3 12l6 6L21 5",wallet:"M21 9H6c-4 0-4-6 0-6h12v6M3 6v12q0 3 3 3h15V9M21 13h-5v4h5",device:"M12 2c-8 0-13 20 0 20S20 2 12 2ZM9 9h6v6H9ZM11 18h2",charm:"M4 3h7v7H4Zm8 9 5-5 5 5-5 6-5-6ZM9 11l4 4M6 3V1",eye:"M1 12Q12 -3 23 12Q12 27 1 12ZM16 12a4 4 0 1 0-8 0 4 4 0 1 0 8 0",plus:"M12 5v14M5 12h14",edit:"M4 16 17 3l4 4L8 20l-5 1ZM14 6l4 4"},Dt=i=>'<svg aria-hidden="true" viewBox="0 0 24 24"><path d="'+Yg[i]+'"/></svg>',vt=(i,e,t="",n="")=>'<button type="button" data-cmd="'+i+'" class="'+t+'" '+n+">"+e+"</button>",mn=(i,e,t)=>vt(i,Dt(e),"cap",'aria-label="'+t+'"'),Ft=(i,e="")=>'<p class="line '+e+'">'+i+"</p>",Wa=(i,e,t="tab")=>'<nav class="switch">'+i.map((n,s)=>vt(t+s,n,s===e?"active":"",'aria-pressed="'+(e===s)+'"')).join("")+"</nav>",oi=(...i)=>'<div class="actions">'+i.join("")+"</div>",Hu=(i,e)=>'style="left:'+i+"%;top:"+e+'%"',ai=i=>Qi[i][1],Xa=["家具","壁","床","所持中"],Gu=["sofa","wall","floor","box"];function Zg(i,{role:e="visitor",entry:t="home",onClose:n,onSection:s,assetBase:r="assets/",fixture:o=null,images:a=null,returnToLetters:l=!1}={}){let c=i.shadowRoot||i.attachShadow({mode:"open"});c.innerHTML="<style>"+Vu+"</style><main></main>";let h=c.querySelector("main"),f=F=>c.querySelector(F),d=F=>a?.[F]??r+F,p=e==="owner",g=matchMedia("(prefers-reduced-motion: reduce)"),y={},m=2,u=!1,M=!1,_=0,x,A,E=-1,R=Oa(),P=!1,w,b=!1,I=0,U=0,z=-1,G=0,j=!p,V=p&&t==="store"?"store":"home",ue="store",J,ve=[],de="",ye=0,Ne=0,Ve=()=>{},We,Ze=Oa();Ze.placements=[null,{id:0,turn:1},{id:3,turn:0},null],Ze.wall=4,Ze.owned.push(4);let ae=o&&!p&&!Or(o)?Fr(o):Ze;if(p)try{R=_l(localStorage)}catch{P=!0}let ge=()=>p&&!j&&!P,Se=()=>'<img alt="Postchi" class="logo" src="'+d("postchi-c.png")+'">';function Ie(F,O="",C=""){return"<header>"+(O||Se())+"<h1>"+F+"</h1>"+(C||"<span></span>")+"</header>"}function Re(F,O=!1){let[C,,K,ie]=Qi[F],_e=O?"arch":ie;return'<div class="package"><div class="window">'+(F<6?'<img class="product" alt="" src="'+d(_e+".png")+'">':'<div class="material '+ie+'"></div>')+(O?'<div class="turntable"></div>':"")+Se()+'<div class="number">No. <b>0'+(F+1)+'</b></div></div><div class="print"><strong>'+C+"</strong><div>"+K+"<i></i></div></div></div>"}function He(F){let O=es(R,F)?"使用中":R.owned.includes(F)?"所持中":"未所持";return vt("item"+F,Re(F)+'<div class="state">'+Dt(Gu[Xa.indexOf(Ur(F))])+"<span>"+O+"</span><b>"+(O==="未所持"?"— pt":"")+"</b>"+Dt("next")+"</div>","plate",'aria-label="'+ai(F)+" "+O+'"')}function Qe(){let F=Qi.slice(0,8).map((O,C)=>C).filter(O=>I===3?R.owned.includes(O):Ur(O)===Xa[I]);return Ie("ストア","",mn("home","close","自室へ戻る"))+'<div class="storetop">'+Wa([Dt("device")+"端末",Dt("charm")+"アクセサリー",Dt("sofa")+"ルーム"],2,"section")+'<nav class="types">'+Xa.map((O,C)=>vt("tab"+C,O,I===C?"here":"",'aria-pressed="'+(I===C)+'"')).join("")+'</nav><div class="wallet">'+Dt("wallet")+'所持ポイント（試作）<b>1,200 pt</b></div></div><section class="grid">'+F.map(He).join("")+"</section>"+Ft("価格未定 · 仮購入でポイントは変わりません。")+"<footer>"+vt("home",Dt("home")+"自室へ戻る","key")+"</footer>"}function L(){let F=U<4&&G>0&&!g.matches;return Ie("商品の詳細",mn("store","back","ストアへ戻る"),mn("home","home","自室へ"))+'<div class="focus"><div class="plate">'+Re(U,F)+"</div></div><h2>"+ai(U)+"</h2>"+Ft((R.owned.includes(U)?es(R,U)?"使用中":"所持中":"未所持　／　価格未定")+"　·　"+Ur(U))+(U>=4?Ft("自室の"+Ur(U)+"全体で色と柄を確認できます。"):g.matches?Ft("動きを減らす設定のため、静止画で表示しています。"):'<div class="motion">'+Wa(U===0?["静止画","連番","3D回転"]:["静止画","3D回転"],U===0?G:G?1:0,"spin")+"</div>"+Ft(G===0?"箱の中で、家具を一周させてみよう。":G===1?"事前に描いた192コマを再生中":"選んだ模型だけを3Dで回転中"))+oi(vt("trial",Dt("sofa")+(es(R,U)?"自室で見る":"自室で試す"),"key primary"))+Ft("残高は変わりません。保存先はこの端末のみ。")}function xe(){let F=l?'<a class="return" href="/letters/" aria-label="本体に戻る">'+Dt("back")+"本体へ</a>":"";return j?Ie("友だちの部屋",F,p?mn("mine","home","自室に戻る"):n?mn("leave","close","閉じる"):""):Ie("自分の部屋",F||(n?mn("leave","close","閉じる"):""),mn("visit","eye","友だちの部屋を見る"))}function he(){return'<div class="stage" aria-label="部屋のプレビュー"></div>'}function pe(){return j?"":'<div class="compare">'+Wa(["現行 8×8","H02 12×12","星の部屋"],m,"room")+"</div>"}function fe(){return j?"":'<div class="compare"><h2>'+(m===0?"現行の部屋を同じポーズで比較":m===1?"H02の家具と内装を現行の光で比較":"12×12　·　星の部屋")+"</h2>"+oi(vt("cast",M&&m!==0?"1体に戻す":"4体で見る","key",m===0?"disabled":""),vt("time",u?"夜にする":"昼にする","key"),vt("scale",_?"全景に戻す":m===0?"12×12の倍率":"現行の倍率","key "+(_?"sel":"")))+Ft(_?(_===9.25?"現行 8×8":"星の部屋")+"に全室の縮尺を合わせています":"各部屋の全景を表示中　·　俯角 25.27°")+"</div>"}function Te(){return xe()+pe()+he()+fe()+'<div class="tray">'+(j?"<h2>"+Dt("lock")+"閲覧のみ</h2>"+Ft("友だちの家具や内装は変更できません。")+(p?oi(vt("mine","自室へ戻る","key")):""):P?Ft("保存データを読み込めません。上書きを防ぐため閲覧専用です。"):"<h2>ネビュラの部屋</h2>"+Ft(de||"模様替えは「星の部屋」に反映されます。")+oi(vt("store",Dt("bag")+"ストア","key"),vt("edit",Dt("edit")+"模様替え","key primary"))+'<div class="little">'+vt("visit",Dt("eye")+"友だちの部屋へ")+"</div>")+"</div>"+Ft("ROOM 03　·　比較試作　／　端末内のみ","fine")}function be(){return Ie("模様替え",mn("home","back","自室へ戻る"),mn("store","bag","ストア"))+he()+'<div class="tray">'+Wa(Xa.slice(0,3).map((F,O)=>Dt(Gu[O])+F),I,"editTab")+(I===0?Ft("部屋の番号を選んで、置くものを決めます。")+'<div class="list">'+An.map(([,,F],O)=>vt("slot"+O,"<b>"+(O+1)+"</b>"+F+"<small>"+(R.placements[O]?ai(R.placements[O].id):"空き")+"</small>"+Dt("next"),"linebtn")).join("")+"</div>":we([I===1?4:5,I===1?6:7]))+"</div>"}function we(F){return'<div class="choices">'+F.map(O=>vt("pick"+O,"<b>"+ai(O)+"</b><small>"+(es(R,O)?"使用中":R.owned.includes(O)?"所持中":"試し置き")+"</small>"+Dt("next"),"linebtn")).join("")+"</div>"}function q(){let F=R.placements[z];return Ie("置く家具を選ぶ",mn("edit","back","場所を選び直す"),mn("store","bag","ストア"))+he()+'<div class="tray"><h2>'+(z+1)+"　"+An[z][2]+"</h2>"+Ft(F?"今は"+ai(F.id)+"を使用中。置き換えると持ち物に戻ります。":"所持品も、まだ持っていない家具も試せます。")+we([0,1,2,3,8,9].sort((O,C)=>(C===F?.id)-(O===F?.id)))+"</div>"}function ce(F,O=-1){U=F,ve=[],de="";let C=si(R,F),K=O>=0?O:C>=0?C:Math.max(0,R.placements.indexOf(null));J=Fs(R,F,K),JSON.stringify(J)!==JSON.stringify(R)&&ve.push(Fr(R)),V="trial"}function S(F){JSON.stringify(J)!==JSON.stringify(F)&&(ve.push(J),J=F)}function v(){let F=si(J,U),O=R.owned.includes(U),C=JSON.stringify(J)!==JSON.stringify(R),K=R.placements.find(_e=>_e&&si(J,_e.id)<0),ie=K?ai(K.id)+"は持ち物に戻ります。":Hn(U)?F<0?"番号を選ぶと、もう一度置けます。":"番号を選んで移動。鍵の場所には置けません。":"部屋全体で柄を確認できます。";return Ie("試し置き",vt("cancel","取消","text"),vt("undo",Dt("undo")+"戻す","text",ve.length?"":"disabled"))+he()+'<div class="tray"><h2>'+ai(U)+"</h2>"+Ft((O?"所持中":"未所持")+(Hn(U)&&F>=0?"　／　"+An[F][2]+"　·　"+J.placements[F].turn*90+"°":""))+(Hn(U)?'<nav class="spots">'+An.map((_e,le)=>vt("move"+le,le+1+" "+_e[2],F===le?"selected":"")).join("")+"</nav>"+oi(vt("rotate",Dt("turn")+"90° 回転","key",F<0?"disabled":""),vt("remove",Dt("box")+"持ち物へ","key",!O||F<0?"disabled":"")):oi(...[U%2?5:4,U%2?7:6].map(_e=>vt("material"+_e,ai(_e),"key "+(J[Nr(U)]===_e?"sel":"")))))+Ft(de||ie,"feedback")+oi(vt("save",O?"保存する":"仮購入の確認へ","key primary",C&&es(J,U)||C&&O?"":"disabled"))+"</div>"}function B(){return Ie("仮購入の確認",mn("resume","back","試し置きへ戻る"))+he()+'<div class="tray"><h2>'+ai(U)+"</h2>"+Ft("未所持　／　価格未定")+Ft("仮の持ち物に追加し、この配置を保存します。<br>課金もポイントの増減もありません。")+oi(vt("resume","戻る","key"),vt("buy","仮購入して保存","key primary"))+"</div>"}function Y(F){try{R=wu(localStorage,ge(),R,J,F?U:null)}catch(O){de=O.message?.includes("別の画面")?O.message:"保存できませんでした。下書きを保持しています。",V="trial";return}V="home",I=0,de=(F?"仮購入して":"")+"この端末に保存しました。",ve=[],J=null}function ee(F){let O=Number(F.slice(-1)),C=F.replace(/\d$/,"");if(de="",C==="leave"){n?.();return}if(C==="mine"&&p){j=!1,V="home",me();return}if(C==="visit"&&p){j=!0,V="home",me();return}if(ge()){switch(V==="store"&&(ye=h.scrollTop),C){case"room":m=O;break;case"cast":M=!M;break;case"time":u=!u;break;case"scale":_=_?0:m===0?13.875:9.25;break;case"home":V="home",I=0;break;case"store":m=2,V!=="detail"&&(ye=0,I=0),V="store";break;case"tab":I=O,ye=0;break;case"section":if(O!==2){if(s){s(["device","accessories"][O]);return}V="outside",U=O}break;case"item":U=O,G=O<4&&!g.matches?2:0,V="detail";break;case"spin":G=U===0?O:O*2;break;case"edit":m=2,I=0,V="edit";break;case"editTab":I=O;break;case"slot":z=O,V="choose";break;case"pick":ue=V,ce(O,I===0?z:-1);break;case"trial":ue="detail",ce(U);break;case"cancel":J=null,ve=[],V=ue;break;case"undo":ve.length&&(J=ve.pop(),Hn(U)||(U=J[Nr(U)]));break;case"move":S(Fs(R,U,O,J.placements[si(J,U)]?.turn));break;case"rotate":{let K=si(J,U);K>=0&&S(Fs(J,U,K,(J.placements[K].turn+1)%4));break}case"remove":R.owned.includes(U)&&S(Fs(R,U,-1));break;case"material":U=O,S(Fs(J,O));break;case"protect":de=["ドアからポストまでの通路は空けておきます。","ポストは固定です。","思い出の展示枠は確保されています。","アルバムと通信デスクは固定です。","中央は会話と方向転換のために空けます。"][O];break;case"resume":V="trial";break;case"save":if(V!=="trial")return;R.owned.includes(U)?Y(!1):V="confirm";break;case"buy":V==="confirm"&&Y(!0);break;default:return}me()}}async function W(){let F=f(".stage"),O=j?ae:V==="trial"||V==="confirm"?J:R,C=V==="home"&&!j?m:2;C!==E&&(E=C,x=document.createElement("canvas"),A=ku(x,C,y));let K=await A;if(b||!F.isConnected||!h.contains(F))return;let ie=V==="home"&&!j&&_||(C===0?9.25:13.875),_e=M&&V==="home"&&!j&&C!==0,[le,Q,Ce]=_e?Ba[0]:[6.25,6.4,.69813],Le={phase:u?"noon":"night",face:"neutral",prop:"none",action:"pose",speed:0,stride:0,x:(le-6)*.75,z:(Q-6)*.75,yaw:Ce,headTurn:0,focus:0,read:0,grip:0,release:0,offer:0,postTime:50};K(.68,0,-1,Math.round(F.clientWidth*Math.min(devicePixelRatio||1,2)),!1,99,{life:Le,span:ie,groupShot:_e,layout:O}),x.setAttribute("aria-label",["現行 8×8","H02 12×12","星の部屋 12×12"][C]+(_e?"・4体":"・1体")),x.dataset.span=ie,x.dataset.room=C,x.dataset.cast=_e?4:1,F.append(x);let Ge=(Be,Ye,et)=>{let Mt=(Be-6)*.75,ze=(et-6)*.75,Je=Math.cos(.69813),rt=Math.sin(.69813);return[50+100*(Mt*Je-ze*rt)/ie,50-100*(Ye*.75*Math.cos(.441)-(Mt*rt+ze*Je)*Math.sin(.441)-.89)/ie*852/736]};if(V==="trial"&&Hn(U)||V==="choose"||V==="edit"&&I===0){let Be=V==="trial"?si(J,U):V==="choose"?z:-1;for(let[Ye,[et,Mt,ze]]of An.entries()){let Je=Ge(et,.33,Mt);F.insertAdjacentHTML("beforeend",vt((V==="trial"?"move":"slot")+Ye,Ye+1,"pin "+(Be===Ye?"selected":""),Hu(...Je)+' aria-label="候補 '+ze+'"'))}V==="trial"&&[[9.45,2.33,.52],[11.25,1.2,11.25],[1.35,1.1,10.54],[2.9,1.65,.8],[6.25,.1,8.1]].forEach((Ye,et)=>{F.insertAdjacentHTML("beforeend",vt("protect"+et,Dt("lock"),"pin fixed",Hu(...Ge(...Ye))+' aria-label="'+["入口の保護","ポストの保護","記念品の保護","アルバムと通信デスクの保護","中央の保護"][et]+'"'))})}}function oe(){let F=f(".turntable");if(!F)return;let O=0,C=!1,K=0,ie=0,_e=!1,le=0,Q=0,Ce=G===1;Ce?(F.classList.add("atlas"),F.style.backgroundImage='url("'+d("chair.webp")+'")'):(w??=Tu(),w.setup(F,U),w.frame(-.25));function Le(Ye){if(!C)return;let et=Ce?1e3/12:1e3/24;if(!ie||Ye>=Q-1){if(Q=!ie||Ye-Q>et?Ye+et:Q+et,ie&&(K=(K+Math.min(190,Ye-ie)/16e3)%1),ie=Ye,Ce){let Mt=Math.floor(K*192);F.style.backgroundPosition=Mt%16*100/15+"% "+Math.floor(Mt/16)*100/11+"%"}else w.frame(K*2*Math.PI-.25);F.dataset.frames=++le}O=requestAnimationFrame(Le)}function Ge(){let Ye=_e&&!document.hidden&&!g.matches&&F.isConnected;Ye!==C&&(C=Ye,cancelAnimationFrame(O),ie=0,C&&(O=requestAnimationFrame(Le)))}let Be=new IntersectionObserver(Ye=>{_e=Ye[0].isIntersecting,Ge()});Be.observe(F),document.addEventListener("visibilitychange",Ge),Ve=()=>{C=!1,cancelAnimationFrame(O),Be.disconnect(),document.removeEventListener("visibilitychange",Ge)}}let se={home:Te,store:Qe,edit:be,detail:L,trial:v,choose:q,confirm:B,outside:()=>Ie("ストア",mn("store","back","ストアへ戻る"))+'<div class="tray"><h2>'+["端末","アクセサリー"][U]+"</h2>"+Ft("この試作ではルーム売り場を体験できます。")+oi(vt("store","ルームへ","key primary"))+"</div>"};function me(){let F=V===h.dataset.page?h.scrollTop:0;Ve(),Ve=()=>{},h.dataset.page=V,h.innerHTML=se[V](),h.scrollTop=V==="store"?ye:F;try{f(".stage")&&W().catch(O=>{console.error(O);let C=f(".stage");C&&(C.innerHTML=Ft("部屋を表示できません。ページを読み直してください。"))}),f(".turntable")&&oe()}catch(O){console.error(O),f(".stage")?f(".stage").innerHTML=Ft("3Dを表示できません。WebGL 2を確認してください。"):G&&(G=0,me())}}function D(F){let O=F.target.closest("button[data-cmd]");O&&!O.disabled&&ee(O.dataset.cmd)}function N(){clearTimeout(We),We=setTimeout(()=>{!b&&(f(".stage")||f(".turntable"))&&me()},110)}function H(){g.matches&&(G=0,me())}let re=i.clientWidth,$=new ResizeObserver(()=>{i.clientWidth!==re&&(re=i.clientWidth,N())});return $.observe(i),h.addEventListener("click",D),g.addEventListener("change",H),me(),{stats:()=>w?.stats()||null,destroy(){b=!0,clearTimeout(We),$.disconnect(),Ve(),w?.dispose(),g.removeEventListener("change",H),h.removeEventListener("click",D),c.replaceChildren()}}}return Ju(Jg);})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2025 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
const q=new URLSearchParams(location.search);const app=HRoom.mountRoom(document.getElementById("room"),{returnToLetters:true,assetBase:"/letters/room-study/assets/",role:q.has("visit")?"visitor":"owner",entry:q.has("store")?"store":"home"});window.addEventListener("pagehide",e=>{if(!e.persisted)app.destroy()},{once:true});