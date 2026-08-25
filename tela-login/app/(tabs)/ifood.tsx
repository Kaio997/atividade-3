import { StyleSheet, Text, View } from 'react-native';

export default function Ifood() {
  return (
    <View style={styles.container}>

      {/* HEADER */}
      <View style={styles.header}>
        <View>
          <Text style={styles.smallText}>Entregar em</Text>
          <Text style={styles.address}>📍 Rua Principal, 123</Text>
        </View>

        <Text style={styles.profile}>👤</Text>
      </View>

      {/* BUSCA */}
      <View style={styles.search}>
        <Text style={styles.searchText}>
          🔍 O que você está procurando?
        </Text>
      </View>

      {/* CATEGORIAS */}
      <Text style={styles.sectionTitle}>
        Categorias
      </Text>

      <View style={styles.categories}>

        <View style={styles.category}>
          <Text style={styles.categoryIcon}>🍔</Text>
          <Text style={styles.categoryText}>Lanches</Text>
        </View>

        <View style={styles.category}>
          <Text style={styles.categoryIcon}>🍕</Text>
          <Text style={styles.categoryText}>Pizza</Text>
        </View>

        <View style={styles.category}>
          <Text style={styles.categoryIcon}>🍣</Text>
          <Text style={styles.categoryText}>Japonesa</Text>
        </View>

        <View style={styles.category}>
          <Text style={styles.categoryIcon}>🍰</Text>
          <Text style={styles.categoryText}>Doces</Text>
        </View>

      </View>

      {/* RESTAURANTES */}
      <Text style={styles.sectionTitle}>
        Restaurantes
      </Text>

      {/* RESTAURANTE 1 */}
      <View style={styles.restaurant}>

        <View style={styles.restaurantImage}>
          <Text style={styles.restaurantEmoji}>🍔</Text>
        </View>

        <View style={styles.restaurantInfo}>
          <Text style={styles.restaurantName}>
            Burger House
          </Text>

          <Text style={styles.restaurantDescription}>
            Hambúrgueres e lanches
          </Text>

          <Text style={styles.rating}>
            ⭐ 4.8 • 25-35 min
          </Text>
        </View>

      </View>

      {/* RESTAURANTE 2 */}
      <View style={styles.restaurant}>

        <View style={styles.restaurantImage}>
          <Text style={styles.restaurantEmoji}>🍕</Text>
        </View>

        <View style={styles.restaurantInfo}>
          <Text style={styles.restaurantName}>
            Pizza Express
          </Text>

          <Text style={styles.restaurantDescription}>
            Pizzas artesanais
          </Text>

          <Text style={styles.rating}>
            ⭐ 4.7 • 30-40 min
          </Text>
        </View>

      </View>

      {/* RESTAURANTE 3 */}
      <View style={styles.restaurant}>

        <View style={styles.restaurantImage}>
          <Text style={styles.restaurantEmoji}>🍣</Text>
        </View>

        <View style={styles.restaurantInfo}>
          <Text style={styles.restaurantName}>
            Sushi House
          </Text>

          <Text style={styles.restaurantDescription}>
            Comida japonesa
          </Text>

          <Text style={styles.rating}>
            ⭐ 4.9 • 35-45 min
          </Text>
        </View>

      </View>

    </View>
  );
}

const styles = StyleSheet.create({

  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
    paddingTop: 45,
  },

  // HEADER
  header: {
    height: 75,
    paddingHorizontal: 20,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },

  smallText: {
    fontSize: 12,
    color: '#777777',
  },

  address: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#222222',
    marginTop: 4,
  },

  profile: {
    fontSize: 28,
  },

  // BUSCA
  search: {
    height: 50,
    marginHorizontal: 20,
    backgroundColor: '#F2F2F2',
    borderRadius: 10,
    justifyContent: 'center',
    paddingHorizontal: 15,
  },

  searchText: {
    color: '#777777',
    fontSize: 15,
  },

  // TÍTULOS
  sectionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#222222',
    marginTop: 25,
    marginBottom: 15,
    marginHorizontal: 20,
  },

  // CATEGORIAS
  categories: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    paddingHorizontal: 10,
  },

  category: {
    alignItems: 'center',
    width: 75,
  },

  categoryIcon: {
    fontSize: 32,
    marginBottom: 5,
  },

  categoryText: {
    fontSize: 12,
    color: '#444444',
    textAlign: 'center',
  },

  // RESTAURANTES
  restaurant: {
    height: 95,
    marginHorizontal: 20,
    marginBottom: 15,
    flexDirection: 'row',
    alignItems: 'center',
  },

  restaurantImage: {
    width: 85,
    height: 85,
    borderRadius: 12,
    backgroundColor: '#F2F2F2',
    justifyContent: 'center',
    alignItems: 'center',
  },

  restaurantEmoji: {
    fontSize: 40,
  },

  restaurantInfo: {
    flex: 1,
    marginLeft: 15,
  },

  restaurantName: {
    fontSize: 17,
    fontWeight: 'bold',
    color: '#222222',
  },

  restaurantDescription: {
    fontSize: 13,
    color: '#777777',
    marginTop: 4,
  },

  rating: {
    fontSize: 13,
    color: '#555555',
    marginTop: 6,
  },

});