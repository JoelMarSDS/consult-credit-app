import { Component, Input, OnInit, OnChanges, SimpleChanges } from '@angular/core';

import { MatTableDataSource, MatTableModule } from '@angular/material/table';
import { MatCardModule } from '@angular/material/card';
import { CommonModule } from '@angular/common';
import { PeriodicElement } from '../../service/data.service';

@Component({
  selector: 'app-tabledata',
  standalone: true,
  imports: [
    CommonModule,
    MatTableModule,
    MatCardModule
  ],
  templateUrl: './tabledata.component.html',
  styleUrl: './tabledata.component.css'
})
export class TabledataComponent implements OnInit, OnChanges {

  displayedColumns: string[] = [
    'position',
    'creditNumber',
    'nfseNumber',
    'incorporationDate',
    'issqnValue',
    'creditType',
    'simpleNational',
    'rate',
    'invoicedValue',
    'deductionValue',
    'calculationBase'
  ];

  dataSource = new MatTableDataSource<PeriodicElement>([]);

  @Input() data: PeriodicElement[] = [];

  ngOnInit(): void {
  }

  ngOnChanges(changes: SimpleChanges): void {
    if (changes['data'] && changes['data'].currentValue) {
      this.dataSource.data = changes['data'].currentValue;
    } else {
      this.dataSource = new MatTableDataSource<PeriodicElement>([]);
    }
  }
}