import React, { useState, useEffect, useRef } from 'react';
import {
  View,
  Text,
  FlatList,
  Image,
  TouchableOpacity,
  StyleSheet,
  Animated,
} from 'react-native';
import { Feather } from '@expo/vector-icons';
import { useCart } from '../context/CartContext';
import ConfirmModal from '../components/ConfirmModal';
import CheckoutModal from '../components/CheckoutModal';
import SuccessModal from '../components/SuccessModal';

// Componente separado para item animado do carrinho
const CartItem = ({ item, index, onRemove, onIncrement, onDecrement }) => {
  const animatedValue = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.spring(animatedValue, {
      toValue: 1,
      tension: 50,
      friction: 7,
      useNativeDriver: true,
    }).start();
  }, []);

  const subtotal = item.preco * item.quantity;
  const scale = animatedValue;
  const translateX = animatedValue.interpolate({
    inputRange: [0, 1],
    outputRange: [50, 0],
  });

  return (
    <Animated.View 
      style={[
        styles.cartItem,
        { 
          transform: [{ scale }, { translateX }],
          opacity: animatedValue,
        }
      ]}
    >
      <Image
        source={{ uri: item.imagem }}
        style={styles.itemImage}
        resizeMode="cover"
      />
      
      <View style={styles.itemDetails}>
        <Text style={styles.itemName} numberOfLines={2}>
          {item.nome}
        </Text>
        <Text style={styles.itemPrice}>
          R$ {item.preco.toFixed(2).replace('.', ',')}
        </Text>
        
        <View style={styles.quantityContainer}>
          <TouchableOpacity
            style={styles.quantityButton}
            onPress={() => onDecrement(item.id)}
          >
            <Feather name="minus" size={20} color="#fff" />
          </TouchableOpacity>
          
          <View style={styles.quantityBadge}>
            <Text style={styles.quantityText}>{item.quantity}</Text>
          </View>
          
          <TouchableOpacity
            style={styles.quantityButton}
            onPress={() => onIncrement(item.id)}
          >
            <Feather name="plus" size={20} color="#fff" />
          </TouchableOpacity>
        </View>
        
        <View style={styles.subtotalContainer}>
          <Text style={styles.subtotalLabel}>Subtotal:</Text>
          <Text style={styles.subtotal}>
            R$ {subtotal.toFixed(2).replace('.', ',')}
          </Text>
        </View>
      </View>
      
      <TouchableOpacity
        style={styles.removeButton}
        onPress={() => onRemove(item)}
      >
        <Feather name="trash-2" size={22} color="#FF3B30" />
      </TouchableOpacity>
    </Animated.View>
  );
};

export default function CartScreen({ navigation }) {
  const {
    cartItems,
    incrementQuantity,
    decrementQuantity,
    removeFromCart,
    getTotalPrice,
  } = useCart();

  const [modalVisible, setModalVisible] = useState(false);
  const [itemToRemove, setItemToRemove] = useState(null);
  const [checkoutModalVisible, setCheckoutModalVisible] = useState(false);
  const [successModalVisible, setSuccessModalVisible] = useState(false);

  const handleRemoveItem = (item) => {
    setItemToRemove(item);
    setModalVisible(true);
  };

  const confirmRemove = () => {
    if (itemToRemove) {
      removeFromCart(itemToRemove.id);
    }
    setModalVisible(false);
    setItemToRemove(null);
  };

  const cancelRemove = () => {
    setModalVisible(false);
    setItemToRemove(null);
  };

  const handleCheckout = () => {
    setCheckoutModalVisible(true);
  };

  const confirmCheckout = () => {
    setCheckoutModalVisible(false);
    setSuccessModalVisible(true);
    // Limpar carrinho após 2 segundos
    setTimeout(() => {
      cartItems.forEach(item => removeFromCart(item.id));
    }, 2000);
  };

  const closeSuccessModal = () => {
    setSuccessModalVisible(false);
    navigation.navigate('ProductList');
  };

  const renderCartItem = ({ item, index }) => {
    return (
      <CartItem
        item={item}
        index={index}
        onRemove={handleRemoveItem}
        onIncrement={incrementQuantity}
        onDecrement={decrementQuantity}
      />
    );
  };

  if (cartItems.length === 0) {
    return (
      <View style={styles.emptyContainer}>
        <Feather name="shopping-cart" size={80} color="#ccc" />
        <Text style={styles.emptyTitle}>Seu carrinho está vazio</Text>
        <Text style={styles.emptySubtitle}>
          Adicione produtos para começar suas compras
        </Text>
        <TouchableOpacity
          style={styles.backButton}
          onPress={() => navigation.goBack()}
        >
          <Text style={styles.backButtonText}>Ver Produtos</Text>
        </TouchableOpacity>
      </View>
    );
  }

  const totalItems = cartItems.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <View style={styles.container}>
      <View style={styles.headerContainer}>
        <Feather name="shopping-bag" size={24} color="#007AFF" />
        <Text style={styles.headerText}>
          {totalItems} {totalItems === 1 ? 'item' : 'itens'} no carrinho
        </Text>
      </View>
      
      <FlatList
        data={cartItems}
        renderItem={renderCartItem}
        keyExtractor={(item) => item.id.toString()}
        contentContainerStyle={styles.listContainer}
      />
      
      <View style={styles.totalContainer}>
        <View style={styles.totalRow}>
          <Text style={styles.totalLabel}>Total Geral:</Text>
          <Text style={styles.totalValue}>
            R$ {getTotalPrice().toFixed(2).replace('.', ',')}
          </Text>
        </View>
        
        <TouchableOpacity 
          style={styles.checkoutButton}
          onPress={handleCheckout}
        >
          <Feather name="check-circle" size={20} color="#fff" />
          <Text style={styles.checkoutButtonText}>Finalizar Compra</Text>
        </TouchableOpacity>
      </View>

      <ConfirmModal
        visible={modalVisible}
        title="Remover Item"
        message={itemToRemove ? `Deseja remover "${itemToRemove.nome}" do carrinho?` : ''}
        onConfirm={confirmRemove}
        onCancel={cancelRemove}
        confirmText="Remover"
        cancelText="Cancelar"
      />

      <CheckoutModal
        visible={checkoutModalVisible}
        cartItems={cartItems}
        totalPrice={getTotalPrice()}
        onConfirm={confirmCheckout}
        onCancel={() => setCheckoutModalVisible(false)}
      />

      <SuccessModal
        visible={successModalVisible}
        onClose={closeSuccessModal}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
    maxWidth: 800,
    alignSelf: 'center',
    width: '100%',
  },
  headerContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#fff',
    paddingHorizontal: 20,
    paddingVertical: 16,
    gap: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#e0e0e0',
  },
  headerText: {
    fontSize: 18,
    fontWeight: '700',
    color: '#333',
  },
  listContainer: {
    padding: 16,
    paddingBottom: 20,
  },
  cartItem: {
    flexDirection: 'row',
    backgroundColor: '#fff',
    borderRadius: 16,
    marginBottom: 16,
    padding: 12,
    elevation: 4,
    overflow: 'hidden',
  },
  itemImage: {
    width: 100,
    height: 100,
    borderRadius: 12,
    backgroundColor: '#e0e0e0',
  },
  itemDetails: {
    flex: 1,
    marginLeft: 12,
    justifyContent: 'space-between',
  },
  itemName: {
    fontSize: 16,
    fontWeight: '700',
    color: '#333',
    marginBottom: 4,
    lineHeight: 20,
  },
  itemPrice: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#007AFF',
    marginBottom: 8,
  },
  quantityContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 4,
    gap: 12,
  },
  quantityButton: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: '#007AFF',
    justifyContent: 'center',
    alignItems: 'center',
    elevation: 2,
  },
  quantityBadge: {
    backgroundColor: '#E8F4FF',
    paddingHorizontal: 20,
    paddingVertical: 8,
    borderRadius: 16,
    minWidth: 50,
    alignItems: 'center',
    borderWidth: 2,
    borderColor: '#007AFF',
  },
  quantityText: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#007AFF',
    textAlign: 'center',
  },
  subtotalContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 6,
    gap: 6,
  },
  subtotalLabel: {
    fontSize: 13,
    color: '#666',
    fontWeight: '500',
  },
  subtotal: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#34C759',
  },
  removeButton: {
    position: 'absolute',
    top: 8,
    right: 8,
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: '#FFE8E8',
    justifyContent: 'center',
    alignItems: 'center',
  },
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 32,
    backgroundColor: '#f5f5f5',
  },
  emptyTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#333',
    marginTop: 24,
  },
  emptySubtitle: {
    fontSize: 16,
    color: '#666',
    marginTop: 12,
    textAlign: 'center',
    lineHeight: 22,
  },
  backButton: {
    marginTop: 32,
    backgroundColor: '#007AFF',
    paddingVertical: 16,
    paddingHorizontal: 40,
    borderRadius: 12,
    elevation: 3,
  },
  backButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '700',
  },
  totalContainer: {
    backgroundColor: '#fff',
    padding: 20,
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    elevation: 8,
  },
  totalRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 20,
    paddingBottom: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#f0f0f0',
  },
  totalLabel: {
    fontSize: 20,
    fontWeight: '700',
    color: '#333',
  },
  totalValue: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#007AFF',
  },
  checkoutButton: {
    flexDirection: 'row',
    backgroundColor: '#34C759',
    paddingVertical: 18,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
    gap: 10,
    elevation: 4,
  },
  checkoutButtonText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: 'bold',
  },
});
