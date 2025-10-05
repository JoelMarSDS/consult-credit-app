import { Injectable } from '@angular/core';
import { HttpClient, HttpErrorResponse } from '@angular/common/http';
import { Observable, of, throwError } from 'rxjs';
import { catchError, delay, map } from 'rxjs/operators';
import { SearchElement } from '../component/search/search.component';
import { environment } from '../../environments/environments';

export interface ApiResponseElement {
  numeroCredito: string;
  numeroNfse: string;
  dataConstituicao: string;
  valorIssqn: number;
  tipoCredito: string;
  simplesNacional: boolean;
  aliquota: number;
  valorFaturado: number;
  valorDeducao: number;
  baseCalculo: number;
}

export interface PeriodicElement {
  position: number;
  creditNumber: string;
  nfseNumber: string;
  incorporationDate: string;
  issqnValue: number;
  creditType: string;
  simpleNational: boolean;
  rate: number;
  invoicedValue: number;
  deductionValue: number;
  calculationBase: number;
}

@Injectable({
  providedIn: 'root'
})
export class DataService {

  private apiUrl = environment.apiUrl;

  constructor(private http: HttpClient) { }

  searchElements(searchData: SearchElement): Observable<PeriodicElement[]> {
    console.log(`Simulando busca na API por: "${searchData.searchTerm}" (Tipo: ${searchData.typeSearch})`);

    if (searchData.searchTerm === '') {
      return of([]).pipe(delay(500));
    }

    var endPoint = '';

    switch (searchData.typeSearch) {
      case 0:
        endPoint = "/creditos/credito/" + searchData.searchTerm;
        break
      case 1:
        endPoint = "/creditos/" + searchData.searchTerm;
        break
      default:
        console.warn('Tipo de busca inválido:', searchData.typeSearch);
        return of([] as PeriodicElement[]);
    }
    return this.http.get<ApiResponseElement[] | ApiResponseElement>(this.apiUrl + endPoint).pipe(
      delay(500),
      catchError((error: HttpErrorResponse) => {

        if (error.status === 404) {
          console.error('Erro 404: Recurso não encontrado.', error.url);
          window.alert(`❌ Erro 404: Nenhum crédito encontrado para o termo: "${searchData.searchTerm}". Por favor, verifique o número e tente novamente.`);
          return of([] as ApiResponseElement[]);

        } else if (error.error instanceof ErrorEvent) {
          console.error('Ocorreu um erro:', error.error.message);
        } else {
          console.error(
            `Backend retornou o código ${error.status}, ` +
            `corpo era: ${JSON.stringify(error.error)}`);
        }
        return throwError(() => {
          window.alert(`🚨 Erro ${error.status}: Falha ao buscar dados. Ocorreu um erro inesperado no servidor.`);
          new Error('Ocorreu um erro ao buscar os dados; tente novamente mais tarde.')
        });
      }),
      map(elements => {
        let normalizedArray: ApiResponseElement[] = [];

        if (Array.isArray(elements)) {
          normalizedArray = elements;
        } else if (elements) {
          normalizedArray = [elements];
        }

        const mappedData: PeriodicElement[] = normalizedArray.map((item, index) => {
          return {
            creditNumber: item.numeroCredito,
            nfseNumber: item.numeroNfse,
            incorporationDate: item.dataConstituicao,
            issqnValue: item.valorIssqn,
            creditType: item.tipoCredito,
            simpleNational: item.simplesNacional,
            rate: item.aliquota,
            invoicedValue: item.valorFaturado,
            deductionValue: item.valorDeducao,
            calculationBase: item.baseCalculo,
            position: index + 1
          };
        });

        console.log('Resposta da API (objeto único):', elements);
        return mappedData;
      })
    );
  }
}
