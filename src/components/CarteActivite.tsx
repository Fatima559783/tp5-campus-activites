import { Link } from 'expo-router';
import { Pressable, Text, StyleSheet } from 'react-native';
import type { Activite } from '../data/activites';
import { placesRestantes } from '../data/activites';

type Props = { activite: Activite };

export function CarteActivite({ activite }: Props) {
  const restantes = placesRestantes(activite);
  return (
    <Link href={`/activities/${activite.id}`} asChild>
      <Pressable style={styles.carte}>
        <Text style={styles.titre}>{activite.titre}</Text>
        <Text style={styles.categorie}>{activite.categorie}</Text>
        <Text style={restantes > 0 ? styles.dispo : styles.complet}>
          {restantes > 0 ? `${restantes} places libres` : 'Complet'}
        </Text>
      </Pressable>
    </Link>
  );
}

const styles = StyleSheet.create({
  carte: {
    backgroundColor: '#F2F7FD',
    padding: 16,
    marginBottom: 12,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#BED1EB',
  },
  titre: { fontSize: 18, fontWeight: 'bold', color: '#00235C' },
  categorie: { fontSize: 14, color: '#003796', marginTop: 4 },
  dispo: { fontSize: 14, color: '#2E7D32', marginTop: 6, fontWeight: 'bold' },
  complet: { fontSize: 14, color: '#C62828', marginTop: 6, fontWeight: 'bold' },
});