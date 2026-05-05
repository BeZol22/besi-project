import { Component, input, output } from '@angular/core';
import { Button } from '../../../../shared/components/button/button';
import { Icon } from '../../../../shared/components/icon/icon';

@Component({
  selector: 'app-result-empty',
  imports: [Button, Icon],
  templateUrl: './result-empty.html',
  styleUrl: './result-empty.scss',
})
export class ResultEmpty {
  readonly hasFilters = input<boolean>(false);
  readonly clear = output<void>();
}
