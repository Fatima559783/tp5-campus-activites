import { View, Text, StyleSheet } from 'react-native';

export default function Infos() {
  return (
    <View style={styles.page}>
      <Text style={styles.titre}>Infos</Text>
      <Text style={styles.texte}>FSA Ouarzazate</Text>
      <Text style={styles.texte}>Module IAIL S5</Text>
      <Text style={styles.note}>Les donnée sont locales.</Text>
    </View>
  );
}
const styles = StyleSheet.create({
  page: { flex: 1, padding: 24, gap: 12 },
  titre: { fontSize: 22, fontWeight: 'bold', color: '#00235C' },
  texte: { fontSize: 16, color: '#4C5360' },
  note: { marginTop: 8, color: '#003796' },
});