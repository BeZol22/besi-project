import { Injectable, computed, signal } from '@angular/core';
import { TEACHERS } from '../mock/teachers.mock';
import { EffectiveTier, Teacher } from '../models/teacher';

const LAUNCH_LIMIT = 100;

@Injectable({ providedIn: 'root' })
export class PlatformStateService {
  readonly teacherCount = signal(TEACHERS.length);
  readonly launchLimit = LAUNCH_LIMIT;

  readonly isLaunchPhase = computed(() => this.teacherCount() < LAUNCH_LIMIT);
  readonly remainingSlots = computed(() =>
    Math.max(0, LAUNCH_LIMIT - this.teacherCount()),
  );

  effectiveTier(teacher: Teacher): EffectiveTier {
    if (this.isLaunchPhase()) return 'premium';
    return teacher.subscriptionActive ? 'premium' : 'free';
  }
}
