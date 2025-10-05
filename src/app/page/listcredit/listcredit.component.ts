import { Component, OnInit } from '@angular/core';
import { SearchComponent, SearchElement } from '../../component/search/search.component';
import { TabledataComponent } from '../../component/tabledata/tabledata.component';
import { DataService, PeriodicElement } from '../../service/data.service';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'list-credit',
  standalone: true,
  imports: [
    CommonModule,
    SearchComponent,
    TabledataComponent
  ],
  templateUrl: './listcredit.component.html',
  styleUrl: './listcredit.component.css'
})
export class ListCreditComponent implements OnInit {
  tableData: PeriodicElement[] = [];

  constructor(private dataService: DataService) { }

  ngOnInit(): void {
  }

  onSearchExecuted(searchData: SearchElement): void {
    this.loadData(searchData);
  }

  loadData(searchData: SearchElement): void {
    this.dataService.searchElements(searchData).subscribe({
      next: (data) => {
        this.tableData = data;
        console.log('Dados recebidos da API (simulada) em ListcreditComponent:', data);
      },
      error: (err) => {
        console.error('Erro ao buscar dados da API (simulada) em ListcreditComponent:', err);
      }
    });
  }
}