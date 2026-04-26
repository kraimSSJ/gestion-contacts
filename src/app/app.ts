// app.component.ts
import { Component, OnInit } from '@angular/core';
import { FormulaireContactComponent } from './formulaire-contact/formulaire-contact';
import { ListeContactsComponent } from './liste-contacts/liste-contacts';
import { Contact } from './contact.interface';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [FormulaireContactComponent, ListeContactsComponent],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class AppComponent implements OnInit {
  mesContacts: Contact[] = [];

  // constructor : injection uniquement (vide ici)
  constructor() {}

  // ngOnInit : initialisation des données
  ngOnInit(): void {
    // Pré-remplir avec 2 contacts démo
    this.mesContacts = [
      { nom: 'Ali Benali', email: 'ali@example.com', telephone: '0600000001' },
      { nom: 'Sara Alami', email: 'sara@example.com', telephone: '0600000002' },
    ];
    console.log(
      'AppComponent initialisé avec',
      this.mesContacts.length,
      'contacts'
    );
  }

  // Exercice 5C — Statistiques (getters)
  get nombreContacts(): number {
    return this.mesContacts.length;
  }

  get messageStatut(): string {
    if (this.mesContacts.length === 0) return 'Carnet vide';
    if (this.mesContacts.length === 1) return '1 contact';
    return `${this.mesContacts.length} contacts`;
  }

  // Exercice 3 — Ajouter un contact reçu depuis FormulaireContact
  ajouterContact(contact: Contact): void {
    // Nouvelle référence pour déclencher ngOnChanges dans l'enfant
    this.mesContacts = [...this.mesContacts, contact];
    console.log('Contact ajouté :', contact);
  }

  // Exercice 5A — Supprimer un contact par index
  supprimerContact(index: number): void {
    this.mesContacts = this.mesContacts.filter((_, i) => i !== index);
    console.log(`Contact ${index} supprimé. Reste : ${this.mesContacts.length}`);
  }
}
