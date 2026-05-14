import { Evt } from "./Evt";

export interface member {
  id: string;
  name: string;
  type: string;
  cin: string;
  createDate: string;
  tab_Events:Evt[]
}