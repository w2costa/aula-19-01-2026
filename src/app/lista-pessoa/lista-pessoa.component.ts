import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-lista-pessoa',
  standalone: false,
  templateUrl: './lista-pessoa.component.html',
  styleUrl: './lista-pessoa.component.css',
})
export class ListaPessoaComponent implements OnInit {
  pessoas: string[] = [];

  constructor() { }
  
  ngOnInit() {
  }
  
  listar() {
  }

}
