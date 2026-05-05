import { Component, inject } from '@angular/core';
import { Meta, Title } from '@angular/platform-browser';
import { RouterLink } from '@angular/router';
import { Icon } from '../../../shared/components/icon/icon';
import { IconName } from '../../../shared/components/icon/icon-registry';

@Component({
  selector: 'app-how-it-works',
  imports: [Icon, RouterLink],
  templateUrl: './how-it-works.html',
  styleUrl: './how-it-works.scss',
})
export class HowItWorks {
  protected readonly stepsForStudents: {
    icon: IconName;
    title: string;
    desc: string;
  }[] = [
    {
      icon: 'search',
      title: 'Keress és szűrj',
      desc: 'Tantárgy, helyszín, óradíj, online vagy személyes — bármi alapján szűrhetsz.',
    },
    {
      icon: 'mail',
      title: 'Írj a tanárnak',
      desc: 'Egyezzetek meg időpontban, óradíjban, a Besin keresztül.',
    },
    {
      icon: 'check-circle',
      title: 'Tanulj',
      desc: 'A tanár valószínűleg saját módszerrel jön — kérdezz nyugodtan róla az első órán.',
    },
  ];

  protected readonly stepsForTeachers: {
    icon: IconName;
    title: string;
    desc: string;
  }[] = [
    {
      icon: 'edit',
      title: 'Készítsd el a profilodat',
      desc: '5 lépésben: alapadatok, tantárgyak, helyszín, óradíj, bemutatkozás.',
    },
    {
      icon: 'message',
      title: 'Várd a megkereséseket',
      desc: 'A diákok az oldalon belül írhatnak neked — minden üzenet a Besi szűrőjén megy át.',
    },
    {
      icon: 'star',
      title: 'Tartsd az óráidat',
      desc: 'Az időpontot és a feltételeket te állítod — a Besi csak közvetít.',
    },
  ];

  constructor() {
    inject(Title).setTitle('Hogyan működik? — Besi');
    inject(Meta).updateTag({
      name: 'description',
      content:
        'Megmutatjuk, hogyan találsz tanárt vagy tanítványt a Besin — diákoknak és tanároknak.',
    });
  }
}
