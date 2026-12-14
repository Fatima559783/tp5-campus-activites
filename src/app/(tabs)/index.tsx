  import { View, Text, Pressable, StyleSheet } from 'react-native';
import { Link } from 'expo-router';
import { activites, placesRestantes } from '../../data/activites';

export default function Accueil() {
  const total = activites.length;
  const completes = activites.filter((a) => placesRestantes(a) === 0).length;
  const places = activites.reduce((s, a) => s + placesRestantes(a), 0);

  return (
    <View style={styles.page}>
      <Text style={styles.titre}>CampusActivités</Text>
      <Text style={styles.texte}>{total} activités — {places} places</Text>
      <Text style={styles.texte}>{completes} activité complète</Text>

      <Link href="/liste" asChild>
        <Pressable style={styles.bouton}>
          <Text style={styles.boutonTexte}>Toutes les activités</Text>
        </Pressable>
      </Link>
      <Link href={{pathname: '/liste',params:{
        Categorie:'atelier',disponibles: '1'}}} asChild>
        <Pressable style={styles.bouton}>
          <Text style={styles.boutonTexte}>Ateliers disponibles</Text>
        </Pressable>
      </Link>
    </View>
  );
}
const styles = StyleSheet.create({
  page: { flex: 1, padding: 24, justifyContent: 'center', gap: 15 },
  titre: { fontSize: 24, fontWeight: 'bold', color: '#00235C' },
  texte: { fontSize: 16, color: '#4C5360' },
  bouton: { backgroundColor: '#003796', padding: 14, borderRadius: 10 },
  boutonTexte: { color: '#fff', textAlign: 'center', fontWeight: 'bold' },
});