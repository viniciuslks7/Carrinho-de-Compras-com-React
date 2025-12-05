import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  FlatList,
  Image,
  TouchableOpacity,
  StyleSheet,
  ActivityIndicator,
  Alert,
  TextInput,
  Animated,
} from 'react-native';
import { Feather } from '@expo/vector-icons';
import axios from 'axios';
import { useCart } from '../context/CartContext';
import SkeletonLoader from '../components/SkeletonLoader';
import Toast from '../components/Toast';
import ProductDetailModal from '../components/ProductDetailModal';

// Credenciais configuradas do jsonbin.io
const API_URL = 'https://api.jsonbin.io/v3/b/6930c39dd0ea881f4011201b/latest';
const API_KEY = '$2a$10$mBBrwqYxWRXYdtYySIetTO7F/PBbCbxNpV.Jn8FURilOSuGJp1DPS';

export default function ProductListScreen({ navigation }) {
  const [products, setProducts] = useState([]);
  const [filteredProducts, setFilteredProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('Todos');
  const [categories, setCategories] = useState(['Todos']);
  const [toastVisible, setToastVisible] = useState(false);
  const [toastMessage, setToastMessage] = useState('');
  const [addedProduct, setAddedProduct] = useState(null);
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [modalVisible, setModalVisible] = useState(false);
  const { addToCart, getTotalItems } = useCart();

  useEffect(() => {
    fetchProducts();
  }, []);

  const fetchProducts = async () => {
    try {
      setLoading(true);
      const response = await axios.get(API_URL, {
        headers: {
          'X-Master-Key': API_KEY,
        },
      });
      
      // jsonbin.io retorna os dados em response.data.record
      let productData = response.data.record.produtos || response.data.produtos || [];
      
      // Enriquecer dados dos produtos com categorias, avaliações e descontos
      productData = productData.map((product, index) => ({
        ...product,
        categoria: product.categoria || ['Eletrônicos', 'Informática', 'Games', 'Acessórios', 'Casa'][index % 5],
        avaliacao: product.avaliacao || (4 + Math.random()).toFixed(1),
        numAvaliacoes: product.numAvaliacoes || Math.floor(Math.random() * 500) + 50,
        desconto: product.desconto || (index % 3 === 0 ? Math.floor(Math.random() * 30) + 10 : 0),
        estoque: product.estoque || Math.floor(Math.random() * 50) + 10,
        tag: product.tag || (index % 4 === 0 ? '🔥 Mais Vendido' : index % 4 === 1 ? '⚡ Oferta' : index % 4 === 2 ? '🆕 Novidade' : null),
      }));
      
      setProducts(productData);
      setFilteredProducts(productData);
      
      // Extrair categorias únicas
      const uniqueCategories = ['Todos', ...new Set(productData.map(p => p.categoria))];
      setCategories(uniqueCategories);
    } catch (error) {
      console.error('Erro ao buscar produtos:', error);
      Alert.alert(
        'Erro',
        'Não foi possível carregar os produtos. Verifique a configuração da API.'
      );
    } finally {
      setLoading(false);
    }
  };

  const applyFilters = (searchText = searchQuery, category = selectedCategory) => {
    let filtered = products;
    
    // Filtro de categoria
    if (category !== 'Todos') {
      filtered = filtered.filter((product) => product.categoria === category);
    }
    
    // Filtro de busca
    if (searchText.trim() !== '') {
      filtered = filtered.filter((product) =>
        product.nome.toLowerCase().includes(searchText.toLowerCase())
      );
    }
    
    setFilteredProducts(filtered);
  };

  const handleSearch = (text) => {
    setSearchQuery(text);
    applyFilters(text, selectedCategory);
  };

  const handleCategorySelect = (category) => {
    setSelectedCategory(category);
    applyFilters(searchQuery, category);
  };

  const handleAddToCart = (product) => {
    addToCart(product);
    setAddedProduct(product);
    setToastMessage(`${product.nome} adicionado ao carrinho!`);
    setToastVisible(true);
  };

  const handleProductPress = (product) => {
    setSelectedProduct(product);
    setModalVisible(true);
  };

  const renderProduct = ({ item }) => {
    const precoOriginal = item.desconto > 0 ? item.preco / (1 - item.desconto / 100) : null;
    
    return (
      <TouchableOpacity 
        style={styles.productCard}
        onPress={() => handleProductPress(item)}
        activeOpacity={0.9}
      >
        <View style={styles.imageContainer}>
          <Image
            source={{ uri: item.imagem }}
            style={styles.productImage}
            resizeMode="cover"
            accessibilityLabel={item.nome}
          />
          {item.desconto > 0 && (
            <View style={styles.discountBadge}>
              <Text style={styles.discountText}>-{item.desconto}%</Text>
            </View>
          )}
          {item.tag && (
            <View style={styles.tagBadge}>
              <Text style={styles.tagText}>{item.tag}</Text>
            </View>
          )}
          <View style={styles.quickViewBadge}>
            <Feather name="eye" size={14} color="#fff" />
            <Text style={styles.quickViewText}>Ver Detalhes</Text>
          </View>
        </View>
        
        <View style={styles.productInfo}>
          <Text style={styles.categoryLabel}>{item.categoria}</Text>
          <Text style={styles.productName} numberOfLines={2}>{item.nome}</Text>
          
          <View style={styles.ratingContainer}>
            <Feather name="star" size={14} color="#FFB800" style={{ marginTop: 1 }} />
            <Text style={styles.ratingText}>{item.avaliacao}</Text>
            <Text style={styles.reviewCount}>({item.numAvaliacoes})</Text>
          </View>
          
          <View style={styles.priceContainer}>
            {precoOriginal && (
              <Text style={styles.originalPrice}>
                R$ {precoOriginal.toFixed(2).replace('.', ',')}
              </Text>
            )}
            <Text style={styles.productPrice}>
              R$ {item.preco.toFixed(2).replace('.', ',')}
            </Text>
          </View>
          
          <View style={styles.stockContainer}>
            <Feather name="package" size={12} color={item.estoque < 20 ? '#FF3B30' : '#34C759'} />
            <Text style={[styles.stockText, item.estoque < 20 && styles.stockLow]}>
              {item.estoque < 20 ? `Apenas ${item.estoque} em estoque!` : 'Em estoque'}
            </Text>
          </View>
          
          <TouchableOpacity
            style={styles.addButton}
            onPress={(e) => {
              e.stopPropagation();
              handleAddToCart(item);
            }}
            accessibilityLabel={`Adicionar ${item.nome} ao carrinho`}
            accessibilityRole="button"
          >
            <Feather name="shopping-cart" size={18} color="#fff" />
            <Text style={styles.addButtonText}>Adicionar ao Carrinho</Text>
          </TouchableOpacity>
        </View>
      </TouchableOpacity>
    );
  };

  if (loading) {
    return (
      <View style={styles.container}>
        <View style={styles.searchContainer}>
          <Feather name="search" size={20} color="#999" style={styles.searchIcon} />
          <TextInput
            style={styles.searchInput}
            placeholder="Buscar produtos..."
            editable={false}
          />
        </View>
        <View style={styles.categoriesSection}>
          <View style={styles.categoriesContainer}>
            {[1, 2, 3, 4].map((i) => (
              <View key={i} style={[styles.categoryChip, { width: 80, height: 36 }]} />
            ))}
          </View>
        </View>
        <SkeletonLoader />
      </View>
    );
  }

  const renderCategoryChip = ({ item }) => (
    <TouchableOpacity
      style={[
        styles.categoryChip,
        selectedCategory === item && styles.categoryChipActive
      ]}
      onPress={() => handleCategorySelect(item)}
    >
      <Text style={[
        styles.categoryChipText,
        selectedCategory === item && styles.categoryChipTextActive
      ]}>
        {item}
      </Text>
    </TouchableOpacity>
  );

  return (
    <View style={styles.container}>
      <Toast
        visible={toastVisible}
        message={toastMessage}
        type="success"
        onHide={() => setToastVisible(false)}
      />
      
      <View style={styles.searchContainer}>
        <Feather name="search" size={20} color="#999" style={styles.searchIcon} />
        <TextInput
          style={styles.searchInput}
          placeholder="Buscar produtos..."
          value={searchQuery}
          onChangeText={handleSearch}
          placeholderTextColor="#999"
        />
        {searchQuery.length > 0 && (
          <TouchableOpacity onPress={() => handleSearch('')}>
            <Feather name="x" size={20} color="#999" style={styles.clearIcon} />
          </TouchableOpacity>
        )}
      </View>

      <View style={styles.categoriesSection}>
        <FlatList
          horizontal
          data={categories}
          renderItem={renderCategoryChip}
          keyExtractor={(item) => item}
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.categoriesContainer}
        />
      </View>

      <View style={styles.resultsHeader}>
        <Text style={styles.resultsText}>
          {filteredProducts.length} {filteredProducts.length === 1 ? 'produto encontrado' : 'produtos encontrados'}
        </Text>
      </View>

      <FlatList
        data={filteredProducts}
        renderItem={renderProduct}
        keyExtractor={(item) => item.id.toString()}
        contentContainerStyle={styles.listContainer}
        ListEmptyComponent={
          <View style={styles.emptyContainer}>
            <Feather name="search" size={64} color="#ccc" />
            <Text style={styles.emptyText}>
              {searchQuery ? 'Nenhum produto encontrado' : 'Nenhum produto disponível'}
            </Text>
          </View>
        }
      />
      
      {/* Botão flutuante para ir ao carrinho */}
      <TouchableOpacity
        style={styles.floatingButton}
        onPress={() => navigation.navigate('Cart')}
      >
        <Feather name="shopping-cart" size={24} color="#fff" />
        {getTotalItems() > 0 && (
          <View style={styles.badge}>
            <Text style={styles.badgeText}>{getTotalItems()}</Text>
          </View>
        )}
      </TouchableOpacity>

      <ProductDetailModal
        visible={modalVisible}
        product={selectedProduct}
        onClose={() => setModalVisible(false)}
        onAddToCart={handleAddToCart}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
    maxWidth: 1200,
    alignSelf: 'center',
    width: '100%',
  },
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#fff',
    margin: 16,
    marginBottom: 8,
    paddingHorizontal: 16,
    borderRadius: 12,
    elevation: 3,
  },
  searchIcon: {
    marginRight: 8,
  },
  searchInput: {
    flex: 1,
    paddingVertical: 14,
    fontSize: 16,
    color: '#333',
    outlineStyle: 'none',
  },
  clearIcon: {
    padding: 4,
  },
  categoriesSection: {
    backgroundColor: '#fff',
    borderBottomWidth: 1,
    borderBottomColor: '#e0e0e0',
  },
  categoriesContainer: {
    paddingHorizontal: 12,
    paddingVertical: 12,
    gap: 8,
  },
  categoryChip: {
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderRadius: 20,
    backgroundColor: '#f0f0f0',
    marginRight: 8,
  },
  categoryChipActive: {
    backgroundColor: '#007AFF',
  },
  categoryChipText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#666',
  },
  categoryChipTextActive: {
    color: '#fff',
  },
  resultsHeader: {
    paddingHorizontal: 16,
    paddingVertical: 12,
    backgroundColor: '#f5f5f5',
  },
  resultsText: {
    fontSize: 14,
    color: '#666',
    fontWeight: '600',
  },
  productCard: {
    backgroundColor: '#fff',
    borderRadius: 16,
    marginBottom: 16,
    elevation: 3,
    overflow: 'hidden',
    width: '100%',
    minWidth: 280,
    maxWidth: 380,
  },
  imageContainer: {
    position: 'relative',
    width: '100%',
    height: 220,
  },
  productImage: {
    width: '100%',
    height: '100%',
    backgroundColor: '#e0e0e0',
  },
  discountBadge: {
    position: 'absolute',
    top: 12,
    left: 12,
    backgroundColor: '#FF3B30',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 8,
  },
  discountText: {
    color: '#fff',
    fontSize: 14,
    fontWeight: 'bold',
  },
  tagBadge: {
    position: 'absolute',
    top: 12,
    left: 12,
    backgroundColor: 'rgba(0, 0, 0, 0.8)',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 8,
  },
  tagText: {
    color: '#fff',
    fontSize: 12,
    fontWeight: '700',
  },
  quickViewBadge: {
    position: 'absolute',
    bottom: 12,
    right: 12,
    backgroundColor: 'rgba(0, 0, 0, 0.7)',
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 20,
    gap: 4,
  },
  quickViewText: {
    color: '#fff',
    fontSize: 12,
    fontWeight: '600',
  },
  listContainer: {
    padding: 16,
    paddingBottom: 80,
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  productInfo: {
    padding: 16,
  },
  categoryLabel: {
    fontSize: 12,
    fontWeight: '600',
    color: '#007AFF',
    textTransform: 'uppercase',
    marginBottom: 6,
    letterSpacing: 0.5,
  },
  productName: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 8,
    lineHeight: 22,
  },
  ratingContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
    gap: 4,
  },
  ratingText: {
    fontSize: 14,
    fontWeight: '700',
    color: '#333',
  },
  reviewCount: {
    fontSize: 13,
    color: '#999',
    marginLeft: 2,
  },
  priceContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
    gap: 8,
  },
  originalPrice: {
    fontSize: 14,
    color: '#999',
    textDecorationLine: 'line-through',
  },
  productPrice: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#34C759',
  },
  stockContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
    gap: 4,
  },
  stockText: {
    fontSize: 12,
    color: '#34C759',
    fontWeight: '600',
  },
  stockLow: {
    color: '#FF3B30',
  },
  addButton: {
    flexDirection: 'row',
    backgroundColor: '#007AFF',
    paddingVertical: 14,
    paddingHorizontal: 16,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    elevation: 2,
  },
  addButtonText: {
    color: '#fff',
    fontSize: 15,
    fontWeight: '700',
  },
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingVertical: 60,
  },
  emptyText: {
    marginTop: 16,
    fontSize: 16,
    color: '#999',
  },
  floatingButton: {
    position: 'absolute',
    bottom: 20,
    right: 20,
    backgroundColor: '#007AFF',
    width: 60,
    height: 60,
    borderRadius: 30,
    justifyContent: 'center',
    alignItems: 'center',
    elevation: 8,
  },
  badge: {
    position: 'absolute',
    top: -5,
    right: -5,
    backgroundColor: '#FF3B30',
    borderRadius: 10,
    minWidth: 20,
    height: 20,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 5,
  },
  badgeText: {
    color: '#fff',
    fontSize: 12,
    fontWeight: 'bold',
  },
});
