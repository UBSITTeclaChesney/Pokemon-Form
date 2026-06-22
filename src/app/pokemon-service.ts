import { HttpClient } from '@angular/common/http';
import { Injectable, inject, signal } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class PokemonService {
  private http = inject(HttpClient);
  private apiUrl = 'http://localhost:3000/api/pokemon';

  //State management for the data with signals
  pokemonList = signal<any[]>([]);

  //This is used to get data to the database
  fetchPokemon() {
    this.http.get<any[]>(this.apiUrl).subscribe(data => this.pokemonList.set(data));
  }

  //This is used to send data to the database
  savePokemon(data: any){
    return this.http.post(this.apiUrl, data);
  }
}
