 export type Activite = {
  id: string;
  titre: string;
  categorie: string;
  capacite: number;
  inscrits: number;
  lieu: string;
  description: string;
};

export const activites: Activite[] = [
  { id: 'a1', titre: 'Atelier Expo', categorie: 'atelier', capacite: 12, inscrits: 9, lieu: 'Salle 1', description: 'Créer une application avec Expo.' },
  { id: 'a2', titre: 'Initiation Git', categorie: 'atelier', capacite: 18, inscrits: 18, lieu: 'Salle 2', description: 'Apprendre les bases de Git.' },
  { id: 'a3', titre: 'Conférence IA', categorie: 'conference', capacite: 60, inscrits: 45, lieu: 'Amphi A', description: 'L\'intelligence artificielle aujourd\'hui.' },
  { id: 'a4', titre: 'Visite laboratoire', categorie: 'visite', capacite: 15, inscrits: 12, lieu: 'Labo 3', description: 'Découvrir les laboratoires.' },
  { id: 'a5', titre: 'UX mobile', categorie: 'atelier', capacite: 20, inscrits: 11, lieu: 'Salle 4', description: 'Design d\'expérience utilisateur.' },
  { id: 'a6', titre: 'Forum stages', categorie: 'forum', capacite: 80, inscrits: 70, lieu: 'Hall', description: 'Rencontrer des entreprises.' },
];

export function placesRestantes(activite: Activite): number {
  return activite.capacite - activite.inscrits;
}