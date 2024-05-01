import { FAQ } from '../../../../shared/models/faq.interface';
import { File } from '../../../../shared/models/file.interface';
import { Tag } from '../../../../shared/models/tag.interface';
import { ArticleModel } from './article.interface';

export interface ArticleDetail extends ArticleModel {
  files: File[];
  linkTags: Tag[];
  sharpLinkTags: Tag[];
  faqs: FAQ[];
}
