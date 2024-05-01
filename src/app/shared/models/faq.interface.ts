import { Base } from '../services/base/base.interface';

export interface FAQ extends Base {
  question: string;
  answer: string;
}
