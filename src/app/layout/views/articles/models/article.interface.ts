import { Base } from '../../../../shared/services/base/base.interface';

export interface ArticleModel extends Base {
  groupID?: number;
  groupTitle?: string;
  brief: string;
  isRTL: boolean;
  metaDescription: string;
  browserTitle: string;
  studyTime: string;
  secondTitle: string;
  colorCode: string;
  publishDate: string;
  cardImagePath: string;
}
