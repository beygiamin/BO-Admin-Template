import { Base } from '../services/base/base.interface';
import { Tag } from './tag.interface';

export interface File extends Base {
  rowID: number;
  tableType: number;
  tableTypeTitle: string;
  filePath: string;
  fileExists: boolean;
  stationID: number;
  linkTags: Tag[];
}
