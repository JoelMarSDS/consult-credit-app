import { Component, EventEmitter, Output } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { CommonModule } from '@angular/common';

export interface SearchElement {
  searchTerm: string;
  typeSearch: number;
}

@Component({
  selector: 'app-search',
  standalone: true,
  imports: [
    FormsModule,
    MatInputModule,
    MatIconModule,
    MatButtonModule,
    MatCardModule,
    MatFormFieldModule,
    MatSelectModule,
    CommonModule
  ],
  templateUrl: './search.component.html',
  styleUrl: './search.component.css'
})
export class SearchComponent {
  typeSearch: number = 0;
  searchTerm: string = '';

  options = [
    { label: 'Número do Crédito', typeSearch: 0 },
    { label: 'Número do NFSe', typeSearch: 1 }
  ];

  @Output() search: EventEmitter<SearchElement> = new EventEmitter<SearchElement>();

  onSearch(): void {
    this.search.emit({ searchTerm: this.searchTerm, typeSearch: this.typeSearch });
  }
}