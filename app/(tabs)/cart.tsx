import React from "react";
import {
  StyleSheet,
  Text,
  View,
  FlatList,
  Pressable,
  Platform,
  Alert,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { useCart } from "@/lib/cart-context";
import { CartItem } from "@/lib/store-data";
import Colors from "@/constants/colors";
import * as Haptics from "expo-haptics";

function CartItemRow({ item }: { item: CartItem }) {
  const { updateQuantity, removeFromCart } = useCart();
  const { product, quantity } = item;

  const handleRemove = () => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    removeFromCart(product.id);
  };

  const handleDecrease = () => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    updateQuantity(product.id, quantity - 1);
  };

  const handleIncrease = () => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    updateQuantity(product.id, quantity + 1);
  };

  return (
    <View style={styles.cartItem}>
      <View style={styles.cartItemImage}>
        <Ionicons
          name={
            product.category === "shoes"
              ? "footsteps"
              : product.category === "electronics"
              ? "headset"
              : product.category === "bags"
              ? "bag"
              : product.category === "accessories"
              ? "watch"
              : "shirt"
          }
          size={28}
          color={Colors.light.tint}
        />
      </View>
      <View style={styles.cartItemDetails}>
        <Text style={styles.cartItemName} numberOfLines={1}>
          {product.name}
        </Text>
        <View style={styles.cartItemMeta}>
          <View
            style={[
              styles.colorDot,
              { backgroundColor: item.selectedColor },
            ]}
          />
          {item.selectedSize && (
            <Text style={styles.cartItemSize}>Size: {item.selectedSize}</Text>
          )}
        </View>
        <Text style={styles.cartItemPrice}>
          ${(product.price * quantity).toFixed(2)}
        </Text>
      </View>
      <View style={styles.quantityControls}>
        <Pressable
          onPress={handleDecrease}
          style={styles.quantityButton}
          hitSlop={6}
        >
          <Ionicons name="remove" size={16} color={Colors.light.text} />
        </Pressable>
        <Text style={styles.quantityText}>{quantity}</Text>
        <Pressable
          onPress={handleIncrease}
          style={styles.quantityButton}
          hitSlop={6}
        >
          <Ionicons name="add" size={16} color={Colors.light.text} />
        </Pressable>
      </View>
      <Pressable onPress={handleRemove} hitSlop={10} style={styles.removeButton}>
        <Ionicons name="trash-outline" size={18} color={Colors.light.badge} />
      </Pressable>
    </View>
  );
}

export default function CartScreen() {
  const insets = useSafeAreaInsets();
  const { items, totalPrice, totalItems, clearCart } = useCart();
  const webTopInset = Platform.OS === "web" ? 67 : 0;
  const webBottomInset = Platform.OS === "web" ? 34 : 0;

  const shipping = totalPrice > 100 ? 0 : 9.99;
  const tax = totalPrice * 0.08;
  const grandTotal = totalPrice + shipping + tax;

  const handleCheckout = () => {
    Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
    Alert.alert(
      "Order Placed",
      `Your order of $${grandTotal.toFixed(2)} has been placed successfully!`,
      [{ text: "OK", onPress: () => clearCart() }]
    );
  };

  const renderItem = ({ item }: { item: CartItem }) => (
    <CartItemRow item={item} />
  );

  if (items.length === 0) {
    return (
      <View style={styles.container}>
        <View style={[styles.emptyContainer, { paddingTop: Platform.OS === "web" ? webTopInset : insets.top + 8 }]}>
          <View style={styles.emptyIconWrap}>
            <Ionicons name="cart-outline" size={64} color={Colors.light.textSecondary} />
          </View>
          <Text style={styles.emptyTitle}>Your cart is empty</Text>
          <Text style={styles.emptySubtitle}>
            Browse our collection and add items you love
          </Text>
        </View>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <View style={{ paddingTop: Platform.OS === "web" ? webTopInset : insets.top + 8 }}>
        <View style={styles.headerRow}>
          <Text style={styles.title}>Cart</Text>
          <Pressable onPress={() => {
            Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
            clearCart();
          }} hitSlop={10}>
            <Text style={styles.clearText}>Clear All</Text>
          </Pressable>
        </View>
      </View>

      <FlatList
        data={items}
        renderItem={renderItem}
        keyExtractor={(item) => item.product.id}
        contentContainerStyle={styles.listContent}
        showsVerticalScrollIndicator={false}
      />

      <View
        style={[
          styles.footer,
          { paddingBottom: Platform.OS === "web" ? webBottomInset + 20 : Math.max(insets.bottom, 20) + 70 },
        ]}
      >
        <View style={styles.summaryRow}>
          <Text style={styles.summaryLabel}>Subtotal ({totalItems} items)</Text>
          <Text style={styles.summaryValue}>${totalPrice.toFixed(2)}</Text>
        </View>
        <View style={styles.summaryRow}>
          <Text style={styles.summaryLabel}>Shipping</Text>
          <Text style={[styles.summaryValue, shipping === 0 && styles.freeShipping]}>
            {shipping === 0 ? "FREE" : `$${shipping.toFixed(2)}`}
          </Text>
        </View>
        <View style={styles.summaryRow}>
          <Text style={styles.summaryLabel}>Tax</Text>
          <Text style={styles.summaryValue}>${tax.toFixed(2)}</Text>
        </View>
        <View style={styles.divider} />
        <View style={styles.totalRow}>
          <Text style={styles.totalLabel}>Total</Text>
          <Text style={styles.totalValue}>${grandTotal.toFixed(2)}</Text>
        </View>
        <Pressable
          onPress={handleCheckout}
          style={({ pressed }) => [
            styles.checkoutButton,
            { opacity: pressed ? 0.9 : 1, transform: [{ scale: pressed ? 0.98 : 1 }] },
          ]}
        >
          <Ionicons name="lock-closed" size={16} color="#fff" />
          <Text style={styles.checkoutText}>Checkout</Text>
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.light.background,
  },
  headerRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: 20,
    marginBottom: 10,
  },
  title: {
    fontFamily: "DMSans_700Bold",
    fontSize: 28,
    color: Colors.light.text,
  },
  clearText: {
    fontFamily: "DMSans_500Medium",
    fontSize: 14,
    color: Colors.light.badge,
  },
  listContent: {
    paddingHorizontal: 20,
    paddingBottom: 10,
  },
  cartItem: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: Colors.light.surface,
    borderRadius: 16,
    padding: 14,
    marginBottom: 10,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.04,
    shadowRadius: 6,
    elevation: 1,
  },
  cartItemImage: {
    width: 56,
    height: 56,
    borderRadius: 14,
    backgroundColor: Colors.light.surfaceSecondary,
    alignItems: "center",
    justifyContent: "center",
    marginRight: 12,
  },
  cartItemDetails: {
    flex: 1,
    gap: 3,
  },
  cartItemName: {
    fontFamily: "DMSans_600SemiBold",
    fontSize: 14,
    color: Colors.light.text,
  },
  cartItemMeta: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
  },
  colorDot: {
    width: 12,
    height: 12,
    borderRadius: 6,
    borderWidth: 1,
    borderColor: Colors.light.border,
  },
  cartItemSize: {
    fontFamily: "DMSans_400Regular",
    fontSize: 12,
    color: Colors.light.textSecondary,
  },
  cartItemPrice: {
    fontFamily: "DMSans_700Bold",
    fontSize: 15,
    color: Colors.light.tint,
  },
  quantityControls: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    marginRight: 10,
  },
  quantityButton: {
    width: 28,
    height: 28,
    borderRadius: 8,
    backgroundColor: Colors.light.surfaceSecondary,
    alignItems: "center",
    justifyContent: "center",
  },
  quantityText: {
    fontFamily: "DMSans_600SemiBold",
    fontSize: 14,
    color: Colors.light.text,
    minWidth: 18,
    textAlign: "center",
  },
  removeButton: {
    padding: 4,
  },
  footer: {
    backgroundColor: Colors.light.surface,
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    paddingHorizontal: 24,
    paddingTop: 20,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: -4 },
    shadowOpacity: 0.06,
    shadowRadius: 12,
    elevation: 8,
  },
  summaryRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 8,
  },
  summaryLabel: {
    fontFamily: "DMSans_400Regular",
    fontSize: 14,
    color: Colors.light.textSecondary,
  },
  summaryValue: {
    fontFamily: "DMSans_500Medium",
    fontSize: 14,
    color: Colors.light.text,
  },
  freeShipping: {
    color: Colors.light.accent,
    fontFamily: "DMSans_600SemiBold",
  },
  divider: {
    height: 1,
    backgroundColor: Colors.light.border,
    marginVertical: 10,
  },
  totalRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 16,
  },
  totalLabel: {
    fontFamily: "DMSans_700Bold",
    fontSize: 18,
    color: Colors.light.text,
  },
  totalValue: {
    fontFamily: "DMSans_700Bold",
    fontSize: 20,
    color: Colors.light.text,
  },
  checkoutButton: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: Colors.light.tint,
    paddingVertical: 16,
    borderRadius: 14,
    gap: 8,
  },
  checkoutText: {
    fontFamily: "DMSans_700Bold",
    fontSize: 16,
    color: "#fff",
  },
  emptyContainer: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 40,
    gap: 14,
  },
  emptyIconWrap: {
    width: 100,
    height: 100,
    borderRadius: 50,
    backgroundColor: Colors.light.surfaceSecondary,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 10,
  },
  emptyTitle: {
    fontFamily: "DMSans_700Bold",
    fontSize: 22,
    color: Colors.light.text,
  },
  emptySubtitle: {
    fontFamily: "DMSans_400Regular",
    fontSize: 15,
    color: Colors.light.textSecondary,
    textAlign: "center",
  },
});
