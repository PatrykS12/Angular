import { Injectable } from '@angular/core';

export interface Person {
  firstName?: string;
  familyName?: string;
  age?: number;
  address: {
    city?: string;
    street?: string;
    postCode?: string;
  };
}

@Injectable({
  providedIn: 'root'
})
export class PersonService {
  private storageKey = 'persons_data';

  constructor() { }

  getPeople(): Person[] {
    const data = localStorage.getItem(this.storageKey);
    return data ? JSON.parse(data) : [];
  }

  getPerson(index: number): Person | undefined {
    const people = this.getPeople();
    return people[index];
  }

  addPerson(person: Person): void {
    const people = this.getPeople();
    people.push(person);
    this.saveToStorage(people);
  }

  deletePerson(index: number): void {
    const people = this.getPeople();
    if (index > -1 && index < people.length) {
      people.splice(index, 1); 
      this.saveToStorage(people);
    }
  }


  private saveToStorage(people: Person[]): void {
    localStorage.setItem(this.storageKey, JSON.stringify(people));
  }
}