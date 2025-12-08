import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { Person, PersonService } from '../../services/person';


@Component({
  selector: 'app-add-person',
  imports: [FormsModule],
  templateUrl: './add-person.html',
  styleUrl: './add-person.css',
})
export class AddPerson {
  person: Person = {
    address: {}
}

constructor(private personService: PersonService, private router: Router) {}

  save(): void {
    this.personService.addPerson(this.person);
    alert('Osoba dodana pomyślnie!');
    this.router.navigate(['/']);
  }
}