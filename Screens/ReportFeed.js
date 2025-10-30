import { View, ScrollView, StyleSheet } from 'react-native';
import ReportCard from '../components/ReportCard';

export default function ReportFeed() {
  return (
    <View style={styles.container}>
      <ScrollView>
        <ReportCard
          user="Henry Adriano"
          location="Col. Centro, Puebla"
          time="hace 2 horas"
          description="Problema con el alumbrado público en la calle principal"
        />
        <ReportCard
          user="Vincent Perez"
          location="Zona Norte"
          time="hace 5 horas"
          description="Bache grande cerca de la parada del autobús"
        />
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f2f2f2', paddingTop: 10 },
});
