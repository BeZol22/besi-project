import { Component, computed, inject, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Teacher } from '../../../../core/models/teacher';
import { MockApiService } from '../../../../core/services/mock-api.service';
import { PlatformStateService } from '../../../../core/services/platform-state.service';
import { Avatar } from '../../../../shared/components/avatar/avatar';
import { Badge } from '../../../../shared/components/badge/badge';
import { Icon } from '../../../../shared/components/icon/icon';
import { Tag } from '../../../../shared/components/tag/tag';

@Component({
  selector: 'app-teacher-card',
  imports: [RouterLink, Avatar, Badge, Icon, Tag],
  templateUrl: './teacher-card.html',
  styleUrl: './teacher-card.scss',
})
export class TeacherCard {
  private readonly api = inject(MockApiService);
  private readonly platformState = inject(PlatformStateService);

  readonly teacher = input.required<Teacher>();

  protected readonly fullName = computed(
    () => `${this.teacher().lastName} ${this.teacher().firstName}`,
  );

  protected readonly subjectNames = computed(() =>
    this.teacher().subjects.map(
      (s) =>
        this.api.subjects.find((x) => x.id === s.subjectId)?.name ?? s.subjectId,
    ),
  );

  protected readonly mainCity = computed(() => {
    const t = this.teacher();
    const cityId = t.cities[0];
    if (!cityId) return t.online ? 'Online' : '';
    return this.api.cities.find((c) => c.id === cityId)?.name ?? '';
  });

  protected readonly priceRange = computed(() => {
    const t = this.teacher();
    const min = t.hourlyRateMin.toLocaleString('hu-HU');
    const max = t.hourlyRateMax.toLocaleString('hu-HU');
    return `${min} – ${max} Ft / óra`;
  });

  protected readonly tier = computed(() =>
    this.platformState.effectiveTier(this.teacher()),
  );

  protected readonly responseTime = computed(() => {
    const h = this.teacher().responseTimeHours;
    if (h <= 1) return '1 órán belül válaszol';
    if (h < 24) return `${h} órán belül válaszol`;
    return `${Math.round(h / 24)} napon belül válaszol`;
  });
}
