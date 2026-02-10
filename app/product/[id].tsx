import React, { useState } from "react";
import {
  StyleSheet,
  Text,
  View,
  ScrollView,
  Pressable,
  Platform,
  Alert,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { router, useLocalSearchParams } from "expo-router";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { PRODUCTS } from "@/lib/store-data";
import { useCart } from "@/lib/cart-context";
import Colors from "@/constants/colors";
import * as Haptics from "expo-haptics";

export default function ProductDetailScreen() {
  const insets = useSafeAreaInsets();
  const { id } = useLocalSearchParams<{ id: string }>();
  const product = PRODUCTS.find((p) => p.id === id);
  const { addToCart, totalItems } = useCart();
  const webTopInset = Platform.OS === "web" ? 67 : 0;
  const webBottomInset = Platform.OS === "web" ? 34 : 0;

  const [selectedColor, setSelectedColor] = useState(product?.colors[0] || "#000");
  const [selectedSize, setSelectedSize] = useState(product?.sizes?.[1] || undefined);
  const [liked, setLiked] = useState(false);

  if (!product) {
    return (
      <View style={styles.container}>
        <View style={styles.errorContainer}>
          <Ionicons name="alert-circle-outline" size={48} color={Colors.light.textSecondary} />
          <Text style={styles.errorText}>Product not found</Text>
          <Pressable onPress={() => router.back()} style={styles.errorButton}>
            <Text style={styles.errorButtonText}>Go Back</Text>
          </Pressable>
        </View>
      </View>
    );
  }

  const discount = product.originalPrice
    ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)
    : 0;

  const handleAddToCart = () => {
    Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
    addToCart(product, selectedColor, selectedSize);
    Alert.alert("Added to Cart", `${product.name} has been added to your cart.`);
  };

  const handleLike = () => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    setLiked(!liked);
  };

  return (
    <View style={styles.container}>
      <View
        style={[
          styles.topBar,
          { paddingTop: Platform.OS === "web" ? webTopInset : insets.top + 4 },
        ]}
      >
        <Pressable
          onPress={() => router.back()}
          style={styles.topBarButton}
          hitSlop={10}
        >
          <Ionicons name="chevron-back" size={22} color={Colors.light.text} />
        </Pressable>
        <Pressable
          onPress={handleLike}
          style={styles.topBarButton}
          hitSlop={10}
        >
          <Ionicons
            name={liked ? "heart" : "heart-outline"}
            size={22}
            color={liked ? Colors.light.badge : Colors.light.text}
          />
        </Pressable>
      </View>

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={[
          styles.scrollContent,
          { paddingTop: Platform.OS === "web" ? webTopInset + 50 : insets.top + 50 },
        ]}
      >
        <View style={styles.imageSection}>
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
            size={80}
            color={Colors.light.tint}
          />
          {discount > 0 && (
            <View style={styles.discountTag}>
              <Text style={styles.discountTagText}>{discount}% OFF</Text>
            </View>
          )}
        </View>

        <View style={styles.infoSection}>
          <View style={styles.categoryRow}>
            <Text style={styles.categoryLabel}>
              {product.category.charAt(0).toUpperCase() + product.category.slice(1)}
            </Text>
            <View style={styles.ratingPill}>
              <Ionicons name="star" size={13} color={Colors.light.gold} />
              <Text style={styles.ratingValue}>{product.rating}</Text>
              <Text style={styles.reviewsCount}>({product.reviews} reviews)</Text>
            </View>
          </View>

          <Text style={styles.productName}>{product.name}</Text>

          <View style={styles.priceRow}>
            <Text style={styles.price}>${product.price.toFixed(2)}</Text>
            {product.originalPrice && (
              <Text style={styles.originalPrice}>
                ${product.originalPrice.toFixed(2)}
              </Text>
            )}
          </View>

          <Text style={styles.descriptionTitle}>Description</Text>
          <Text style={styles.description}>{product.description}</Text>

          <Text style={styles.optionTitle}>Color</Text>
          <View style={styles.colorRow}>
            {product.colors.map((color) => (
              <Pressable
                key={color}
                onPress={() => {
                  Haptics.selectionAsync();
                  setSelectedColor(color);
                }}
                style={[
                  styles.colorOption,
                  selectedColor === color && styles.colorOptionSelected,
                ]}
              >
                <View
                  style={[styles.colorSwatch, { backgroundColor: color }]}
                />
              </Pressable>
            ))}
          </View>

          {product.sizes && (
            <>
              <Text style={styles.optionTitle}>Size</Text>
              <View style={styles.sizeRow}>
                {product.sizes.map((size) => (
                  <Pressable
                    key={size}
                    onPress={() => {
                      Haptics.selectionAsync();
                      setSelectedSize(size);
                    }}
                    style={[
                      styles.sizeOption,
                      selectedSize === size && styles.sizeOptionSelected,
                    ]}
                  >
                    <Text
                      style={[
                        styles.sizeText,
                        selectedSize === size && styles.sizeTextSelected,
                      ]}
                    >
                      {size}
                    </Text>
                  </Pressable>
                ))}
              </View>
            </>
          )}

          <View style={styles.featureRow}>
            <View style={styles.featureItem}>
              <Ionicons name="shield-checkmark" size={20} color={Colors.light.accent} />
              <Text style={styles.featureText}>Quality{"\n"}Guarantee</Text>
            </View>
            <View style={styles.featureItem}>
              <Ionicons name="car" size={20} color={Colors.light.accent} />
              <Text style={styles.featureText}>Free Shipping{"\n"}Over $100</Text>
            </View>
            <View style={styles.featureItem}>
              <Ionicons name="refresh" size={20} color={Colors.light.accent} />
              <Text style={styles.featureText}>30-Day{"\n"}Returns</Text>
            </View>
          </View>
        </View>
      </ScrollView>

      <View
        style={[
          styles.bottomBar,
          { paddingBottom: Platform.OS === "web" ? webBottomInset + 16 : Math.max(insets.bottom, 16) },
        ]}
      >
        <View style={styles.bottomPriceCol}>
          <Text style={styles.bottomPriceLabel}>Price</Text>
          <Text style={styles.bottomPrice}>${product.price.toFixed(2)}</Text>
        </View>
        <Pressable
          onPress={handleAddToCart}
          style={({ pressed }) => [
            styles.addToCartButton,
            { opacity: pressed ? 0.9 : 1, transform: [{ scale: pressed ? 0.98 : 1 }] },
          ]}
        >
          <Ionicons name="cart" size={18} color="#fff" />
          <Text style={styles.addToCartText}>Add to Cart</Text>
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
  topBar: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    zIndex: 10,
    flexDirection: "row",
    justifyContent: "space-between",
    paddingHorizontal: 16,
    paddingBottom: 8,
  },
  topBarButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: "rgba(255,255,255,0.9)",
    alignItems: "center",
    justifyContent: "center",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 6,
    elevation: 3,
  },
  scrollContent: {
    paddingBottom: 140,
  },
  imageSection: {
    height: 280,
    backgroundColor: Colors.light.surfaceSecondary,
    alignItems: "center",
    justifyContent: "center",
    marginHorizontal: 20,
    borderRadius: 24,
    marginBottom: 24,
  },
  discountTag: {
    position: "absolute",
    top: 16,
    right: 16,
    backgroundColor: Colors.light.badge,
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 10,
  },
  discountTagText: {
    fontFamily: "DMSans_700Bold",
    fontSize: 12,
    color: "#fff",
  },
  infoSection: {
    paddingHorizontal: 20,
  },
  categoryRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 8,
  },
  categoryLabel: {
    fontFamily: "DMSans_500Medium",
    fontSize: 14,
    color: Colors.light.tint,
    backgroundColor: Colors.light.tintLight,
    paddingHorizontal: 12,
    paddingVertical: 4,
    borderRadius: 8,
    overflow: "hidden",
  },
  ratingPill: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
  },
  ratingValue: {
    fontFamily: "DMSans_600SemiBold",
    fontSize: 14,
    color: Colors.light.text,
  },
  reviewsCount: {
    fontFamily: "DMSans_400Regular",
    fontSize: 13,
    color: Colors.light.textSecondary,
  },
  productName: {
    fontFamily: "DMSans_700Bold",
    fontSize: 24,
    color: Colors.light.text,
    lineHeight: 30,
    marginBottom: 10,
  },
  priceRow: {
    flexDirection: "row",
    alignItems: "baseline",
    gap: 10,
    marginBottom: 20,
  },
  price: {
    fontFamily: "DMSans_700Bold",
    fontSize: 28,
    color: Colors.light.tint,
  },
  originalPrice: {
    fontFamily: "DMSans_400Regular",
    fontSize: 18,
    color: Colors.light.textSecondary,
    textDecorationLine: "line-through" as const,
  },
  descriptionTitle: {
    fontFamily: "DMSans_600SemiBold",
    fontSize: 16,
    color: Colors.light.text,
    marginBottom: 8,
  },
  description: {
    fontFamily: "DMSans_400Regular",
    fontSize: 14,
    color: Colors.light.textSecondary,
    lineHeight: 22,
    marginBottom: 20,
  },
  optionTitle: {
    fontFamily: "DMSans_600SemiBold",
    fontSize: 16,
    color: Colors.light.text,
    marginBottom: 10,
  },
  colorRow: {
    flexDirection: "row",
    gap: 12,
    marginBottom: 20,
  },
  colorOption: {
    width: 40,
    height: 40,
    borderRadius: 20,
    alignItems: "center",
    justifyContent: "center",
    borderWidth: 2,
    borderColor: "transparent",
  },
  colorOptionSelected: {
    borderColor: Colors.light.tint,
  },
  colorSwatch: {
    width: 30,
    height: 30,
    borderRadius: 15,
    borderWidth: 1,
    borderColor: Colors.light.border,
  },
  sizeRow: {
    flexDirection: "row",
    gap: 10,
    marginBottom: 24,
    flexWrap: "wrap",
  },
  sizeOption: {
    minWidth: 48,
    height: 40,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: Colors.light.border,
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 12,
    backgroundColor: Colors.light.surface,
  },
  sizeOptionSelected: {
    backgroundColor: Colors.light.tint,
    borderColor: Colors.light.tint,
  },
  sizeText: {
    fontFamily: "DMSans_500Medium",
    fontSize: 14,
    color: Colors.light.text,
  },
  sizeTextSelected: {
    color: "#fff",
  },
  featureRow: {
    flexDirection: "row",
    justifyContent: "space-around",
    backgroundColor: Colors.light.accentLight,
    borderRadius: 16,
    paddingVertical: 16,
    marginBottom: 20,
  },
  featureItem: {
    alignItems: "center",
    gap: 6,
  },
  featureText: {
    fontFamily: "DMSans_400Regular",
    fontSize: 11,
    color: Colors.light.text,
    textAlign: "center",
    lineHeight: 15,
  },
  bottomBar: {
    position: "absolute",
    bottom: 0,
    left: 0,
    right: 0,
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: Colors.light.surface,
    paddingHorizontal: 20,
    paddingTop: 16,
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: -4 },
    shadowOpacity: 0.08,
    shadowRadius: 12,
    elevation: 8,
    gap: 16,
  },
  bottomPriceCol: {
    gap: 2,
  },
  bottomPriceLabel: {
    fontFamily: "DMSans_400Regular",
    fontSize: 12,
    color: Colors.light.textSecondary,
  },
  bottomPrice: {
    fontFamily: "DMSans_700Bold",
    fontSize: 22,
    color: Colors.light.text,
  },
  addToCartButton: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: Colors.light.tint,
    paddingVertical: 16,
    borderRadius: 14,
    gap: 8,
  },
  addToCartText: {
    fontFamily: "DMSans_700Bold",
    fontSize: 16,
    color: "#fff",
  },
  errorContainer: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    gap: 14,
  },
  errorText: {
    fontFamily: "DMSans_600SemiBold",
    fontSize: 18,
    color: Colors.light.text,
  },
  errorButton: {
    paddingHorizontal: 20,
    paddingVertical: 10,
    backgroundColor: Colors.light.tint,
    borderRadius: 10,
  },
  errorButtonText: {
    fontFamily: "DMSans_600SemiBold",
    fontSize: 14,
    color: "#fff",
  },
});
