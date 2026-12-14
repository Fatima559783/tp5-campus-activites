import { View, Text, FlatList, StyleSheet } from 'react-native';
import { useLocalSearchParams } from 'expo-router';
import { activites, placesRestantes } from '../../data/activites';
import { CarteActivite } from '../../components/CarteActivite';

export default function ListeActivites() {
  const { categorie, disponibles } = useLocalSearchParams<{ 
    categorie?: string; disponibles?: string }>();

  let liste = [...activites];
  if (categorie) liste = liste.filter((a) => a.categorie === categorie);
  if (disponibles === '1') liste = liste.filter((a) => placesRestantes(a) > 0);

  return (
    <View style={styles.page}>
      <Text style={styles.titre}>Programme du campus</Text>
      {liste.length === 0 ? (
        <Text style={styles.vide}>Aucune activité trouvée.</Text>
      ) : (
        <FlatList
          data={liste}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => <CarteActivite activite={item} />}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  page: { flex: 1, padding: 16, backgroundColor: '#fff' },
  titre: { fontSize: 21, fontWeight: 'bold', color: '#00235C', marginBottom: 14 },
  vide: { fontSize: 16, color: '#4C5360', marginTop: 10 },
});