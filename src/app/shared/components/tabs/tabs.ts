import { Component, input, model } from '@angular/core';

export interface TabItem {
  id: string;
  label: string;
}

@Component({
  selector: 'app-tabs',
  templateUrl: './tabs.html',
  styleUrl: './tabs.scss',
  host: {
    role: 'tablist',
  },
})
export class Tabs {
  readonly tabs = input<TabItem[]>([]);
  readonly active = model<string>('');

  protected select(tab: TabItem) {
    this.active.set(tab.id);
  }
}
