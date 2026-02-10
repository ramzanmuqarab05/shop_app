import React from "react";
import {
  StyleSheet,
  Text,
  View,
  ScrollView,
  Pressable,
  Dimensions,
  Platform,
} from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import { Ionicons } from "@expo/vector-icons";
import { router } from "expo-router";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { useCart } from "@/lib/cart-context";
import { PRODUCTS, CATEGORIES, Product } from "@/lib/store-data";
import Colors from "@/constants/colors";

const { width } = Dimensions.get("window");
const CARD_WIDTH = width * 0.42;

function HeroBanner() {
  return (
    <Pressable
      onPress={() => router.push("/product/5")}
      style={({ pressed }) => [styles.heroBanner, { opacity: pressed ? 0.95 : 1 }]}
    >
      <LinearGradient
        colors={[Colors.light.cardGradientStart, Colors.light.cardGradientEnd]}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={styles.heroGradient}
      >
        <View style={styles.heroContent}>
          <Text style={styles.heroTag}>NEW ARRIVAL</Text>
          <Text style={styles.heroTitle}>Premium{"\n"}Headphones</Text>
          <Text style={styles.heroSubtitle}>Up to 30% off</Text>
          <View style={styles.heroButton}>
            <Text style={styles.heroButtonText}>Shop Now</Text>
            <Ionicons name="arrow-forward" size={16} color="#fff" />
          </View>
        </View>
        <View style={styles.heroIconContainer}>
          <Ionicons name="headset" size={100} color="rgba(255,255,255,0.2)" />
        </View>
      </LinearGradient>
    </Pressable>
  );
}

function CategoryRow() {
  return (
    <ScrollView
      horizontal
      showsHorizontalScrollIndicator={false}
      contentContainerStyle={styles.categoryRow}
    >
      {CATEGORIES.filter((c) => c.id !== "all").map((cat) => (
        <Pressable
          key={cat.id}
          onPress={() =>
            router.push({ pathname: "/(tabs)/shop", params: { category: cat.id } })
          }
          style={({ pressed }) => [
            styles.categoryChip,
            { transform: [{ scale: pressed ? 0.95 : 1 }] },
          ]}
        >
          <View style={styles.categoryIconWrap}>
            <Ionicons name={cat.icon as any} size={22} color={Colors.light.tint} />
          </View>
          <Text style={styles.categoryLabel}>{cat.name}</Text>
        </Pressable>
      ))}
    </ScrollView>
  );
}

function ProductCard({ product }: { product: Product }) {
  const discount = product.originalPrice
    ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)
    : 0;

  return (
    <Pressable
      onPress={() => router.push(`/product/${product.id}`)}
      style={({ pressed }) => [
        styles.productCard,
        { transform: [{ scale: pressed ? 0.97 : 1 }] },
      ]}
    >
      <View style={styles.productImagePlaceholder}>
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
          size={44}
          color={Colors.light.tint}
        />
        {discount > 0 && (
          <View style={styles.discountBadge}>
            <Text style={styles.discountText}>-{discount}%</Text>
          </View>
        )}
      </View>
      <View style={styles.productInfo}>
        <Text style={styles.productName} numberOfLines={1}>
          {product.name}
        </Text>
        <View style={styles.productPriceRow}>
          <Text style={styles.productPrice}>${product.price.toFixed(2)}</Text>
          {product.originalPrice && (
            <Text style={styles.productOriginalPrice}>
              ${product.originalPrice.toFixed(2)}
            </Text>
          )}
        </View>
        <View style={styles.ratingRow}>
          <Ionicons name="star" size={12} color={Colors.light.gold} />
          <Text style={styles.ratingText}>{product.rating}</Text>
          <Text style={styles.reviewsText}>({product.reviews})</Text>
        </View>
      </View>
    </Pressable>
  );
}

function SectionHeader({
  title,
  onSeeAll,
}: {
  title: string;
  onSeeAll?: () => void;
}) {
  return (
    <View style={styles.sectionHeader}>
      <Text style={styles.sectionTitle}>{title}</Text>
      {onSeeAll && (
        <Pressable onPress={onSeeAll} hitSlop={10}>
          <Text style={styles.seeAll}>See All</Text>
        </Pressable>
      )}
    </View>
  );
}

function DealsSection() {
  const deals = PRODUCTS.filter((p) => p.deal);
  return (
    <View>
      <SectionHeader
        title="Hot Deals"
        onSeeAll={() => router.push("/(tabs)/shop")}
      />
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.horizontalList}
      >
        {deals.map((p) => (
          <ProductCard key={p.id} product={p} />
        ))}
      </ScrollView>
    </View>
  );
}

function TrendingSection() {
  const trending = PRODUCTS.filter((p) => p.trending);
  return (
    <View>
      <SectionHeader
        title="Trending Now"
        onSeeAll={() => router.push("/(tabs)/shop")}
      />
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.horizontalList}
      >
        {trending.map((p) => (
          <ProductCard key={p.id} product={p} />
        ))}
      </ScrollView>
    </View>
  );
}

function FeaturedSection() {
  const featured = PRODUCTS.filter((p) => p.featured);
  return (
    <View>
      <SectionHeader
        title="Featured"
        onSeeAll={() => router.push("/(tabs)/shop")}
      />
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.horizontalList}
      >
        {featured.map((p) => (
          <ProductCard key={p.id} product={p} />
        ))}
      </ScrollView>
    </View>
  );
}

export default function HomeScreen() {
  const insets = useSafeAreaInsets();
  const { totalItems } = useCart();
  const webTopInset = Platform.OS === "web" ? 67 : 0;

  return (
    <View style={styles.container}>
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={[
          styles.scrollContent,
          { paddingBottom: 100 },
        ]}
        contentInsetAdjustmentBehavior="automatic"
      >
        <View style={{ paddingTop: Platform.OS === "web" ? webTopInset : insets.top + 8 }}>
          <View style={styles.header}>
            <View>
              <Text style={styles.greeting}>Welcome to</Text>
              <Text style={styles.brandName}>ShopVibe</Text>
            </View>
            <Pressable
              onPress={() => router.push("/(tabs)/cart")}
              style={styles.cartButton}
            >
              <Ionicons name="cart-outline" size={24} color={Colors.light.text} />
              {totalItems > 0 && (
                <View style={styles.cartBadge}>
                  <Text style={styles.cartBadgeText}>{totalItems}</Text>
                </View>
              )}
            </Pressable>
          </View>

          <HeroBanner />
          <CategoryRow />
          <DealsSection />
          <TrendingSection />
          <FeaturedSection />
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.light.background,
  },
  scrollContent: {
    paddingHorizontal: 0,
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: 20,
    marginBottom: 16,
  },
  greeting: {
    fontFamily: "DMSans_400Regular",
    fontSize: 14,
    color: Colors.light.textSecondary,
  },
  brandName: {
    fontFamily: "DMSans_700Bold",
    fontSize: 26,
    color: Colors.light.text,
    letterSpacing: -0.5,
  },
  cartButton: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: Colors.light.surface,
    alignItems: "center",
    justifyContent: "center",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.06,
    shadowRadius: 8,
    elevation: 2,
  },
  cartBadge: {
    position: "absolute",
    top: 4,
    right: 4,
    backgroundColor: Colors.light.badge,
    width: 18,
    height: 18,
    borderRadius: 9,
    alignItems: "center",
    justifyContent: "center",
  },
  cartBadgeText: {
    fontFamily: "DMSans_700Bold",
    fontSize: 10,
    color: "#fff",
  },
  heroBanner: {
    marginHorizontal: 20,
    marginBottom: 20,
    borderRadius: 20,
    overflow: "hidden",
  },
  heroGradient: {
    flexDirection: "row",
    padding: 24,
    minHeight: 180,
  },
  heroContent: {
    flex: 1,
    justifyContent: "center",
  },
  heroTag: {
    fontFamily: "DMSans_600SemiBold",
    fontSize: 11,
    color: "rgba(255,255,255,0.8)",
    letterSpacing: 1.5,
    marginBottom: 8,
  },
  heroTitle: {
    fontFamily: "DMSans_700Bold",
    fontSize: 24,
    color: "#fff",
    lineHeight: 30,
    marginBottom: 6,
  },
  heroSubtitle: {
    fontFamily: "DMSans_400Regular",
    fontSize: 14,
    color: "rgba(255,255,255,0.85)",
    marginBottom: 14,
  },
  heroButton: {
    flexDirection: "row",
    alignItems: "center",
    alignSelf: "flex-start",
    backgroundColor: "rgba(255,255,255,0.2)",
    paddingVertical: 8,
    paddingHorizontal: 14,
    borderRadius: 20,
    gap: 6,
  },
  heroButtonText: {
    fontFamily: "DMSans_600SemiBold",
    fontSize: 13,
    color: "#fff",
  },
  heroIconContainer: {
    justifyContent: "center",
    alignItems: "center",
    marginLeft: 10,
  },
  categoryRow: {
    paddingHorizontal: 20,
    gap: 12,
    marginBottom: 24,
  },
  categoryChip: {
    alignItems: "center",
    gap: 8,
  },
  categoryIconWrap: {
    width: 56,
    height: 56,
    borderRadius: 18,
    backgroundColor: Colors.light.tintLight,
    alignItems: "center",
    justifyContent: "center",
  },
  categoryLabel: {
    fontFamily: "DMSans_500Medium",
    fontSize: 12,
    color: Colors.light.text,
  },
  sectionHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: 20,
    marginBottom: 14,
  },
  sectionTitle: {
    fontFamily: "DMSans_700Bold",
    fontSize: 20,
    color: Colors.light.text,
  },
  seeAll: {
    fontFamily: "DMSans_500Medium",
    fontSize: 14,
    color: Colors.light.tint,
  },
  horizontalList: {
    paddingHorizontal: 20,
    gap: 14,
    paddingBottom: 24,
  },
  productCard: {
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
  productImagePlaceholder: {
    width: "100%",
    height: CARD_WIDTH * 0.85,
    backgroundColor: Colors.light.surfaceSecondary,
    alignItems: "center",
    justifyContent: "center",
  },
  discountBadge: {
    position: "absolute",
    top: 8,
    left: 8,
    backgroundColor: Colors.light.badge,
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 8,
  },
  discountText: {
    fontFamily: "DMSans_700Bold",
    fontSize: 11,
    color: "#fff",
  },
  productInfo: {
    padding: 12,
    gap: 4,
  },
  productName: {
    fontFamily: "DMSans_600SemiBold",
    fontSize: 13,
    color: Colors.light.text,
  },
  productPriceRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
  },
  productPrice: {
    fontFamily: "DMSans_700Bold",
    fontSize: 16,
    color: Colors.light.text,
  },
  productOriginalPrice: {
    fontFamily: "DMSans_400Regular",
    fontSize: 12,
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
    fontSize: 12,
    color: Colors.light.text,
  },
  reviewsText: {
    fontFamily: "DMSans_400Regular",
    fontSize: 11,
    color: Colors.light.textSecondary,
  },
});
