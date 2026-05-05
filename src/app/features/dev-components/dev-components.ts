import { Component, inject, signal } from '@angular/core';
import { Meta } from '@angular/platform-browser';
import { Avatar } from '../../shared/components/avatar/avatar';
import { Badge } from '../../shared/components/badge/badge';
import { Button } from '../../shared/components/button/button';
import { Card } from '../../shared/components/card/card';
import { Checkbox } from '../../shared/components/checkbox/checkbox';
import { Icon } from '../../shared/components/icon/icon';
import { ICONS } from '../../shared/components/icon/icon-registry';
import { Modal } from '../../shared/components/modal/modal';
import { Pagination } from '../../shared/components/pagination/pagination';
import { RadioGroup } from '../../shared/components/radio-group/radio-group';
import { RangeSlider } from '../../shared/components/range-slider/range-slider';
import { Select } from '../../shared/components/select/select';
import { Skeleton } from '../../shared/components/skeleton/skeleton';
import { Tabs } from '../../shared/components/tabs/tabs';
import { Tag } from '../../shared/components/tag/tag';
import { Textarea } from '../../shared/components/textarea/textarea';
import { TextInput } from '../../shared/components/text-input/text-input';
import { ToastService } from '../../shared/services/toast.service';

@Component({
  selector: 'app-dev-components',
  imports: [
    Avatar,
    Badge,
    Button,
    Card,
    Checkbox,
    Icon,
    Modal,
    Pagination,
    RadioGroup,
    RangeSlider,
    Select,
    Skeleton,
    Tabs,
    Tag,
    Textarea,
    TextInput,
  ],
  templateUrl: './dev-components.html',
  styleUrl: './dev-components.scss',
})
export class DevComponents {
  private readonly meta = inject(Meta);
  private readonly toast = inject(ToastService);

  protected readonly iconNames = Object.keys(ICONS).sort();

  protected readonly textValue = signal('');
  protected readonly textareaValue = signal('');
  protected readonly check1 = signal(true);
  protected readonly check2 = signal(false);
  protected readonly radioValue = signal('matek');
  protected readonly selectValue = signal('');
  protected readonly priceValue = signal(5000);
  protected readonly currentPage = signal(3);
  protected readonly activeTab = signal('all');
  protected readonly modalOpen = signal(false);
  protected readonly tagFilters = signal(['Matematika', 'Budapest', 'Online']);

  protected readonly subjectOptions = [
    { value: 'matek', label: 'Matematika' },
    { value: 'angol', label: 'Angol' },
    { value: 'nemet', label: 'Német' },
    { value: 'fizika', label: 'Fizika' },
    { value: 'kemia', label: 'Kémia' },
    { value: 'tortenelem', label: 'Történelem' },
  ];

  protected readonly levelOptions = [
    { value: 'matek', label: 'Általános iskola' },
    { value: 'angol', label: 'Középiskola' },
    { value: 'nemet', label: 'Egyetem' },
    { value: 'erettsegi', label: 'Érettségi' },
  ];

  protected readonly tabs = [
    { id: 'all', label: 'Mind' },
    { id: 'online', label: 'Online' },
    { id: 'budapest', label: 'Budapest' },
    { id: 'archive', label: 'Archív' },
  ];

  constructor() {
    this.meta.addTag({ name: 'robots', content: 'noindex, nofollow' });
  }

  protected showToast(variant: 'success' | 'error' | 'warning' | 'info') {
    const messages = {
      success: 'Sikeresen elmentve.',
      error: 'Valami hiba történt. Próbáld újra.',
      warning: 'Kapcsolati adatok megosztása nem megengedett.',
      info: 'Új üzeneted érkezett.',
    };
    this.toast.show(messages[variant], variant);
  }

  protected removeTag(idx: number) {
    this.tagFilters.update((arr) => arr.filter((_, i) => i !== idx));
  }
}
