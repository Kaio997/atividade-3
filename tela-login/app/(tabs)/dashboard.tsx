import { StyleSheet, Text, View, Pressable } from 'react-native';

export default function Dashboard() {
  return (
    <View style={styles.container}>

      {/* HEADER */}
      <View style={styles.header}>
        <View style={styles.headerLeft}>
          <Text style={styles.headerIcon}>🏠</Text>
          <Text style={styles.headerTitle}>Dashboard</Text>
        </View>

        <Text style={styles.userIcon}>👤</Text>
      </View>

      {/* CONTEÚDO */}
      <View style={styles.content}>

        <Text style={styles.title}>
          Visão geral
        </Text>

        <Text style={styles.subtitle}>
          Confira os principais dados
        </Text>

        {/* GRID 2x2 */}
        <View style={styles.cardsContainer}>

          {/* VENDAS */}
          <View style={styles.card}>
            <Text style={styles.cardIcon}>💰</Text>
            <Text style={styles.cardTitle}>Vendas</Text>
            <Text style={styles.cardNumber}>1.250</Text>
          </View>

          {/* CLIENTES */}
          <View style={styles.card}>
            <Text style={styles.cardIcon}>👥</Text>
            <Text style={styles.cardTitle}>Clientes</Text>
            <Text style={styles.cardNumber}>856</Text>
          </View>

          {/* PRODUTOS */}
          <View style={styles.card}>
            <Text style={styles.cardIcon}>📦</Text>
            <Text style={styles.cardTitle}>Produtos</Text>
            <Text style={styles.cardNumber}>342</Text>
          </View>

          {/* CONFIGURAÇÕES */}
          <View style={styles.card}>
            <Text style={styles.cardIcon}>⚙️</Text>
            <Text style={styles.cardTitle}>Config.</Text>
            <Text style={styles.cardNumber}>24</Text>
          </View>

        </View>

      </View>

      {/* MENU INFERIOR */}
      <View style={styles.bottomMenu}>

        <Pressable style={styles.menuItem}>
          <Text style={styles.menuIcon}>🏠</Text>
          <Text style={styles.menuText}>Início</Text>
        </Pressable>

        <Pressable style={styles.menuItem}>
          <Text style={styles.menuIcon}>📊</Text>
          <Text style={styles.menuText}>Relatórios</Text>
        </Pressable>

        <Pressable style={styles.menuItem}>
          <Text style={styles.menuIcon}>🔔</Text>
          <Text style={styles.menuText}>Alertas</Text>
        </Pressable>

        <Pressable style={styles.menuItem}>
          <Text style={styles.menuIcon}>⚙️</Text>
          <Text style={styles.menuText}>Config.</Text>
        </Pressable>

      </View>

    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5F7FA',
  },

  // HEADER
  header: {
    height: 75,
    backgroundColor: '#219653',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
  },

  headerLeft: {
    flexDirection: 'row',
    alignItems: 'center',
  },

  headerIcon: {
    fontSize: 24,
    marginRight: 10,
  },

  headerTitle: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#FFFFFF',
  },

  userIcon: {
    fontSize: 26,
  },

  // CONTEÚDO
  content: {
    flex: 1,
    padding: 20,
  },

  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#1F2937',
  },

  subtitle: {
    fontSize: 14,
    color: '#6B7280',
    marginTop: 5,
    marginBottom: 20,
  },

  // GRID 2x2
  cardsContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },

  // CARDS
  card: {
    width: '48%',
    height: 150,
    backgroundColor: '#FFFFFF',
    borderRadius: 15,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 15,

    elevation: 3,

    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },

  cardIcon: {
    fontSize: 35,
    marginBottom: 8,
  },

  cardTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#6B7280',
  },

  cardNumber: {
    fontSize: 26,
    fontWeight: 'bold',
    color: '#219653',
    marginTop: 5,
  },

  // MENU INFERIOR
  bottomMenu: {
    height: 75,
    backgroundColor: '#FFFFFF',
    borderTopWidth: 1,
    borderTopColor: '#E5E7EB',
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center',
  },

  menuItem: {
    alignItems: 'center',
    justifyContent: 'center',
  },

  menuIcon: {
    fontSize: 22,
  },

  menuText: {
    fontSize: 11,
    color: '#6B7280',
    marginTop: 3,
  },
});