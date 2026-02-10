import React, { useState, useMemo } from "react";
import {
  StyleSheet,
  Text,
  View,
  FlatList,
  Pressable,
  TextInput,
  Dimensions,
  Platform,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { router, useLocalSearchParams } from "expo-router";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { PRODUCTS, CATEGORIES, Product } from "@/lib/store-data";
import Colors from "@/constants/colors";

const { width } = Dimensions.get("window");
const GRID_GAP = 14;
const GRID_PADDING = 20;
const CARD_WIDTH = (width - GRID_PADDING * 2 - GRID_GAP) / 2;

function ProductGridItem({ product }: { product: Product }) {
  const discount = product.originalPrice
    ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)
    : 0;

  return (
    <Pressable
      onPress={() => router.push(`/product/${product.id}`)}
      style={({ pressed }) => [
        styles.gridItem,
        { transform: [{ scale: pressed ? 0.97 : 1 }] },
      ]}
    >
      <View style={styles.gridImagePlaceholder}>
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
          size={40}
          color={Colors.light.tint}
        />
        {discount > 0 && (
          <View style={styles.discountBadge}>
            <Text style={styles.discountText}>-{discount}%</Text>
          </View>
        )}
      </View>
      <View style={styles.gridInfo}>
        <Text style={styles.gridName} numberOfLines={2}>
          {product.name}
        </Text>
        <View style={styles.gridPriceRow}>
          <Text style={styles.gridPrice}>${product.price.toFixed(2)}</Text>
          {product.originalPrice && (
            <Text style={styles.gridOriginalPrice}>
              ${product.originalPrice.toFixed(2)}
            </Text>
          )}
        </View>
        <View style={styles.ratingRow}>
          <Ionicons name="star" size={11} color={Colors.light.gold} />
          <Text style={styles.ratingText}>{product.rating}</Text>
          <Text style={styles.reviewCount}>({product.reviews})</Text>
        </View>
      </View>
    </Pressable>
  );
}

export default function ShopScreen() {
  const insets = useSafeAreaInsets();
  const params = useLocalSearchParams<{ category?: string }>();
  const [selectedCategory, setSelectedCategory] = useState(params.category || "all");
  const [searchQuery, setSearchQuery] = useState("");
  const webTopInset = Platform.OS === "web" ? 67 : 0;

  const filteredProducts = useMemo(() => {
    let products = PRODUCTS;
    if (selectedCategory !== "all") {
      products = products.filter((p) => p.category === selectedCategory);
    }
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      products = products.filter(
        (p) =>
          p.name.toLowerCase().includes(q) ||
          p.category.toLowerCase().includes(q)
      );
    }
    return products;
  }, [selectedCategory, searchQuery]);

  const renderItem = ({ item }: { item: Product }) => (
    <ProductGridItem product={item} />
  );

  return (
    <View style={styles.container}>
      <View style={{ paddingTop: Platform.OS === "web" ? webTopInset : insets.top + 8 }}>
        <View style={styles.headerRow}>
          <Text style={styles.title}>Shop</Text>
          <Text style={styles.resultCount}>{filteredProducts.length} items</Text>
        </View>

        <View style={styles.searchContainer}>
          <Ionicons name="search" size={18} color={Colors.light.textSecondary} />
          <TextInput
            style={styles.searchInput}
            placeholder="Search products..."
            placeholderTextColor={Colors.light.textSecondary}
            value={searchQuery}
            onChangeText={setSearchQuery}
          />
          {searchQuery.length > 0 && (
            <Pressable onPress={() => setSearchQuery("")} hitSlop={10}>
              <Ionicons name="close-circle" size={18} color={Colors.light.textSecondary} />
            </Pressable>
          )}
        </View>

        <FlatList
          data={CATEGORIES}
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.categoryList}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => (
            <Pressable
              onPress={() => setSelectedCategory(item.id)}
              style={[
                styles.categoryPill,
                selectedCategory === item.id && styles.categoryPillActive,
              ]}
            >
              <Ionicons
                name={item.icon as any}
                size={16}
                color={
                  selectedCategory === item.id ? "#fff" : Colors.light.textSecondary
                }
              />
              <Text
                style={[
                  styles.categoryPillText,
                  selectedCategory === item.id && styles.categoryPillTextActive,
                ]}
              >
                {item.name}
              </Text>
            </Pressable>
          )}
        />
      </View>

      <FlatList
        data={filteredProducts}
        numColumns={2}
        renderItem={renderItem}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.gridContainer}
        columnWrapperStyle={styles.gridRow}
        showsVerticalScrollIndicator={false}
        ListEmptyComponent={
          <View style={styles.emptyState}>
            <Ionicons name="search-outline" size={48} color={Colors.light.textSecondary} />
            <Text style={styles.emptyText}>No products found</Text>
            <Text style={styles.emptySubtext}>Try a different search or category</Text>
          </View>
        }
      />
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
    alignItems: "baseline",
    paddingHorizontal: 20,
    marginBottom: 14,
  },
  title: {
    fontFamily: "DMSans_700Bold",
    fontSize: 28,
    color: Colors.light.text,
  },
  resultCount: {
    fontFamily: "DMSans_400Regular",
    fontSize: 14,
    color: Colors.light.textSecondary,
  },
  searchContainer: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: Colors.light.surface,
    marginHorizontal: 20,
    borderRadius: 14,
    paddingHorizontal: 14,
    height: 46,
    gap: 10,
    marginBottom: 14,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.04,
    shadowRadius: 4,
    elevation: 1,
  },
  searchInput: {
    flex: 1,
    fontFamily: "DMSans_400Regular",
    fontSize: 15,
    color: Colors.light.text,
  },
  categoryList: {
    paddingHorizontal: 20,
    gap: 8,
    paddingBottom: 12,
  },
  categoryPill: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 20,
    backgroundColor: Colors.light.surface,
    gap: 6,
    borderWidth: 1,
    borderColor: Colors.light.border,
  },
  categoryPillActive: {
    backgroundColor: Colors.light.tint,
    borderColor: Colors.light.tint,
  },
  categoryPillText: {
    fontFamily: "DMSans_500Medium",
    fontSize: 13,
    color: Colors.light.textSecondary,
  },
  categoryPillTextActive: {
    color: "#fff",
  },
  gridContainer: {
    paddingHorizontal: GRID_PADDING,
    paddingBottom: 120,
    paddingTop: 4,
  },
  gridRow: {
    gap: GRID_GAP,
    marginBottom: GRID_GAP,
  },
  gridItem: {
    width: CARD_WIDTH,
    backgroundColor: Colors.light.surface,
    borderRadius: 16,
    overflow: "hidden",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 10,
    elevation: 2,
  },
  gridImagePlaceholder: {
    width: "100%",
    height: CARD_WIDTH * 0.8,
    backgroundColor: Colors.light.surfaceSecondary,
    alignItems: "center",
    justifyContent: "center",
  },
  discountBadge: {
    position: "absolute",
    top: 8,
    left: 8,
    backgroundColor: Colors.light.badge,
    paddingHorizontal: 7,
    paddingVertical: 3,
    borderRadius: 8,
  },
  discountText: {
    fontFamily: "DMSans_700Bold",
    fontSize: 10,
    color: "#fff",
  },
  gridInfo: {
    padding: 10,
    gap: 3,
  },
  gridName: {
    fontFamily: "DMSans_600SemiBold",
    fontSize: 13,
    color: Colors.light.text,
    lineHeight: 17,
  },
  gridPriceRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 5,
  },
  gridPrice: {
    fontFamily: "DMSans_700Bold",
    fontSize: 15,
    color: Colors.light.text,
  },
  gridOriginalPrice: {
    fontFamily: "DMSans_400Regular",
    fontSize: 11,
    color: Colors.light.textSecondary,
    textDecorationLine: "line-through" as const,
  },
  ratingRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 3,
  },
  ratingText: {
    fontFamily: "DMSans_600SemiBold",
    fontSize: 11,
    color: Colors.light.text,
  },
  reviewCount: {
    fontFamily: "DMSans_400Regular",
    fontSize: 10,
    color: Colors.light.textSecondary,
  },
  emptyState: {
    alignItems: "center",
    justifyContent: "center",
    paddingTop: 60,
    gap: 10,
  },
  emptyText: {
    fontFamily: "DMSans_600SemiBold",
    fontSize: 18,
    color: Colors.light.text,
  },
  emptySubtext: {
    fontFamily: "DMSans_400Regular",
    fontSize: 14,
    color: Colors.light.textSecondary,
  },
});
