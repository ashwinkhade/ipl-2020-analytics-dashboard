import Papa from 'papaparse';
import type {Ball,Match} from './types';
export async function loadCsv<T>(path:string):Promise<T[]> { const res=await fetch(path); if(!res.ok)throw Error(`Could not load ${path} (${res.status})`); const csv=await res.text(); return (Papa.parse<T>(csv,{header:true,skipEmptyLines:true,dynamicTyping:false}).data||[]).filter((x:any)=>Object.values(x).some(v=>v!==''&&v!==null)); }
export const loadSeason=async()=>Promise.all([loadCsv<Match>('/data/matches.csv'),loadCsv<Ball>('/data/deliveries.csv')]);
