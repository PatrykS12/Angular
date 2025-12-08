import { Component, OnInit } from '@angular/core';
import { Person, PersonService } from '../../services/person';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-list',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './list.html',
  styleUrl: './list.css'
})
export class List implements OnInit {
  people: Person[] = [];

  constructor(private personService: PersonService) {}

  ngOnInit(): void {
    this.loadData();
  }

  loadData(): void {
    this.people = this.personService.getPeople();
  }

  delete(index: number): void {
    if(confirm('Czy na pewno chcesz usunąć ten wpis?')) {
      this.personService.deletePerson(index);
      this.loadData();
    }
  }
}