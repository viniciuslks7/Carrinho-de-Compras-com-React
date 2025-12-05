import React, { useState } from 'react';
import {
  Modal,
  View,
  Text,
  Image,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  Pressable,
} from 'react-native';
import { Feather } from '@expo/vector-icons';

export default function ProductDetailModal({ visible, product, onClose, onAddToCart }) {
  const [quantity, setQuantity] = useState(1);

  if (!product) return null;

  const handleAddToCart = () => {
    for (let i = 0; i < quantity; i++) {
      onAddToCart(product);
    }
    setQuantity(1);
    onClose();
  };

  return (
    <Modal
      transparent={true}
      visible={visible}
      animationType="slide"
      onRequestClose={onClose}
    >
      <Pressable style={styles.overlay} onPress={onClose}>
        <Pressable style={styles.modalContainer} onPress={(e) => e.stopPropagation()}>
          <ScrollView style={styles.modalContent} showsVerticalScrollIndicator={false}>
            <TouchableOpacity style={styles.closeButton} onPress={onClose}>
              <Feather name="x" size={28} color="#333" />
            </TouchableOpacity>

            <Image
              source={{ uri: product.imagem }}
              style={styles.productImage}
              resizeMode="cover"
            />

            <View style={styles.contentContainer}>
              <View style={styles.badge}>
                <Feather name="star" size={16} color="#FFD700" />
                <Text style={styles.badgeText}>Produto em Destaque</Text>
              </View>

              <Text style={styles.productName}>{product.nome}</Text>
              
              <View style={styles.priceContainer}>
                <Text style={styles.price}>
                  R$ {product.preco.toFixed(2).replace('.', ',')}
                </Text>
                <View style={styles.installment}>
                  <Text style={styles.installmentText}>
                    ou 3x de R$ {(product.preco / 3).toFixed(2).replace('.', ',')}
                  </Text>
                </View>
              </View>

              <View style={styles.divider} />

              <View style={styles.infoSection}>
                <Feather name="truck" size={20} color="#34C759" />
                <Text style={styles.infoText}>Frete grátis para todo Brasil</Text>
              </View>

              <View style={styles.infoSection}>
                <Feather name="shield" size={20} color="#007AFF" />
                <Text style={styles.infoText}>Garantia de 1 ano</Text>
              </View>

              <View style={styles.infoSection}>
                <Feather name="rotate-ccw" size={20} color="#FF9500" />
                <Text style={styles.infoText}>Devolução grátis em 30 dias</Text>
              </View>

              <View style={styles.divider} />

              <Text style={styles.sectionTitle}>Descrição</Text>
              <Text style={styles.description}>
                Produto de alta qualidade, perfeito para o seu dia a dia. 
                Material durável e design moderno que combina com qualquer estilo. 
                Aproveite esta oferta exclusiva!
              </Text>

              <View style={styles.divider} />

              <Text style={styles.sectionTitle}>Quantidade</Text>
              <View style={styles.quantityContainer}>
                <TouchableOpacity
                  style={styles.quantityButton}
                  onPress={() => setQuantity(Math.max(1, quantity - 1))}
                >
                  <Feather name="minus" size={20} color="#007AFF" />
                </TouchableOpacity>
                
                <Text style={styles.quantityText}>{quantity}</Text>
                
                <TouchableOpacity
                  style={styles.quantityButton}
                  onPress={() => setQuantity(quantity + 1)}
                >
                  <Feather name="plus" size={20} color="#007AFF" />
                </TouchableOpacity>
              </View>

              <TouchableOpacity
                style={styles.addButton}
                onPress={handleAddToCart}
              >
                <Feather name="shopping-cart" size={20} color="#fff" />
                <Text style={styles.addButtonText}>
                  Adicionar ao Carrinho - R$ {(product.preco * quantity).toFixed(2).replace('.', ',')}
                </Text>
              </TouchableOpacity>
            </View>
          </ScrollView>
        </Pressable>
      </Pressable>
    </Modal>
  );
}

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'flex-end',
  },
  modalContainer: {
    maxHeight: '90%',
    backgroundColor: '#fff',
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
  },
  modalContent: {
    flex: 1,
  },
  closeButton: {
    position: 'absolute',
    top: 16,
    right: 16,
    zIndex: 10,
    backgroundColor: '#fff',
    borderRadius: 20,
    padding: 8,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 4,
    elevation: 5,
  },
  productImage: {
    width: '100%',
    height: 300,
    backgroundColor: '#f0f0f0',
  },
  contentContainer: {
    padding: 24,
  },
  badge: {
    flexDirection: 'row',
    alignItems: 'center',
    alignSelf: 'flex-start',
    backgroundColor: '#FFF9E6',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 20,
    marginBottom: 16,
    gap: 6,
  },
  badgeText: {
    fontSize: 13,
    fontWeight: '600',
    color: '#F5A623',
  },
  productName: {
    fontSize: 26,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 16,
  },
  priceContainer: {
    marginBottom: 16,
  },
  price: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#007AFF',
    marginBottom: 4,
  },
  installment: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  installmentText: {
    fontSize: 14,
    color: '#666',
  },
  divider: {
    height: 1,
    backgroundColor: '#e0e0e0',
    marginVertical: 20,
  },
  infoSection: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
    gap: 12,
  },
  infoText: {
    fontSize: 15,
    color: '#333',
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 12,
  },
  description: {
    fontSize: 15,
    color: '#666',
    lineHeight: 22,
  },
  quantityContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#F8F9FA',
    padding: 12,
    borderRadius: 12,
    marginBottom: 20,
  },
  quantityButton: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: '#E8F4FF',
    justifyContent: 'center',
    alignItems: 'center',
  },
  quantityText: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#333',
    marginHorizontal: 32,
    minWidth: 40,
    textAlign: 'center',
  },
  addButton: {
    flexDirection: 'row',
    backgroundColor: '#007AFF',
    paddingVertical: 18,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 10,
    shadowColor: '#007AFF',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 8,
  },
  addButtonText: {
    color: '#fff',
    fontSize: 17,
    fontWeight: 'bold',
  },
});
