import { IconName } from '../../shared/components/icon/icon-registry';

export interface Category {
  id: string;
  name: string;
  slug: string;
  icon: IconName;
}
