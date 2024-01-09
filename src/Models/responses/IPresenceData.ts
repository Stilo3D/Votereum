import { IPresentEnvoysListData } from './IPresentEnvoysListData';

export interface IPresenceData {
    envoys: IPresentEnvoysListData[];
    numberOfPresent: number;
    isQuorum: boolean;
}
