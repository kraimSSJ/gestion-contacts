// formulaire-contact.component.ts
import { Component, Output, EventEmitter } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { Contact } from '../contact.interface';

@Component({
  selector: 'app-formulaire-contact',
  standalone: true,
  imports: [FormsModule, CommonModule],
  templateUrl: './formulaire-contact.html',
  styleUrl: './formulaire-contact.css',
})
export class FormulaireContactComponent {
  // Propriétés two-way binding
  nom: string = '';
  email: string = '';
  telephone: string = '';

  // Exercice 2A — Interpolation
  prenom: string = 'Ahmed';
  note: number = 17;
  notes: number[] = [14, 16, 18, 12, 17];
  dateAujourdhui: string = new Date().toLocaleDateString('fr-FR');

  // Exercice 2B — Property Binding
  imageUrl: string = 'https://picsum.photos/200/100';
  boutonActif: boolean = false;
  tailleTexte: number = 18;
  classeCSS: string = 'alerte-info';

  // Exercice 2C — Event Binding
  compteur: number = 0;
  couleurBouton: string = 'gris';
  texteInput: string = '';

  // Exercice 3 — Output
  @Output() contactSauvegarde = new EventEmitter<Contact>();

  // Méthodes Event Binding
  incrementer(): void {
    this.compteur++;
  }

  decrementer(): void {
    if (this.compteur > 0) this.compteur--;
  }

  reinitialiser(): void {
    this.compteur = 0;
  }

  changerCouleur(c: string): void {
    this.couleurBouton = c;
  }

  onFrappe(event: Event): void {
    const input = event.target as HTMLInputElement;
    this.texteInput = input.value;
  }

  // Méthode Sauvegarde
  sauvegarder(): void {
    if (this.nom.trim() && this.email.trim()) {
      this.contactSauvegarde.emit({
        nom: this.nom,
        email: this.email,
        telephone: this.telephone,
      });
      this.nom = this.email = this.telephone = '';
    } else {
      alert("Veuillez remplir le nom et l'email.");
    }
  }
}
