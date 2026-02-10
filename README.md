# Shop Home Page

A modern, full-stack e-commerce mobile app built with **Expo**, **React Native**, **TypeScript**, and **Express.js**.

## 📱 Features

- **Tab-based Navigation**: Home, Shop, and Cart screens
- **Product Browsing**: Browse products with detailed product pages
- **Shopping Cart**: Add, remove, and manage items in cart
- **Product Details**: Dynamic product pages with unique IDs
- **Responsive UI**: Works seamlessly on iOS, Android, and Web
- **Real-time Data**: Integrated with Express backend API
- **Database**: PostgreSQL with Drizzle ORM
- **Type-safe**: Full TypeScript support throughout

## 🛠️ Tech Stack

### Frontend
- **Expo** ~54.0 - Development platform for React Native
- **React Native** 0.81.5 - Cross-platform mobile framework
- **React** 19.1.0 - UI library
- **Expo Router** ~6.0 - File-based routing (similar to Next.js)
- **React Query** 5.83.0 - Data fetching & caching
- **TypeScript** ~5.9.2 - Type safety

### Backend
- **Express** 5.0.1 - Node.js web framework
- **PostgreSQL** 8.16.3 - Relational database
- **Drizzle ORM** 0.39.3 - Type-safe database ORM
- **tsx** 4.20.6 - TypeScript execution

### UI & Styling
- **Expo Linear Gradient** - Gradient components
- **Expo Blur** - Blur effect support
- **Expo Vector Icons** - Icon library
- **React Native Reanimated** - Animation library
- **React Native Gesture Handler** - Touch gestures

## 📋 Prerequisites

- **Node.js** 16+ and npm/yarn
- **Git** 2.0+
- **Expo CLI** (optional, can use `npx expo`)
- Android Emulator or iOS Simulator (optional for mobile preview)

## 🚀 Getting Started

### 1. Clone the repository
```bash
git clone https://github.com/ramzanmuqarab05/shop_app.git
cd shop_app
```

### 2. Install dependencies
```bash
npm install
```

### 3. Set up environment variables
Create a `.env` file in the root directory:
```
EXPO_PUBLIC_DOMAIN=your_domain_or_localhost
```

### 4. Start the development server

**For interactive preview (web, Android, iOS):**
```bash
npm start
```
Then press:
- `w` for web
- `a` for Android emulator
- `i` for iOS simulator
- Scan QR code with Expo Go app on physical device

**For web only:**
```bash
npx expo start --web
```

### 5. (Optional) Start the backend server
```bash
npm run server:dev
```
Backend runs on `http://localhost:3000` (or as configured)

## 📁 Project Structure

```
shop_app/
├── app/                          # App routing (Expo Router)
│   ├── (tabs)/                  # Tab-based routes
│   │   ├── _layout.tsx          # Tab layout
│   │   ├── index.tsx            # Home screen
│   │   ├── shop.tsx             # Shop/Products screen
│   │   └── cart.tsx             # Shopping cart screen
│   ├── product/
│   │   └── [id].tsx             # Dynamic product detail page
│   └── _layout.tsx              # Root layout
├── components/                   # Reusable React components
├── lib/                          # Utility libraries
│   ├── cart-context.tsx         # Cart state management
│   ├── query-client.ts          # React Query setup
│   └── store-data.ts            # Data utilities
├── server/                       # Express backend
│   ├── index.ts                 # Server entry point
│   ├── routes.ts                # API routes
│   ├── storage.ts               # Data storage/persistence
│   └── templates/               # HTML templates
├── shared/                       # Shared code (schemas, types)
│   └── schema.ts                # Data schemas (Zod)
├── constants/                    # App constants
│   └── colors.ts                # Color palette
├── assets/                       # Images and static assets
├── package.json                  # Dependencies & scripts
├── tsconfig.json                 # TypeScript config
├── drizzle.config.ts            # Drizzle ORM config
└── .gitignore                    # Git ignore rules
```

## 📦 Available Scripts

```bash
# Start development server (interactive)
npm start

# Start Expo dev with static build
npm run expo:start:static:build

# Build static Expo assets
npm run expo:static:build

# Start backend server in development
npm run server:dev

# Build backend for production
npm run server:build

# Run backend in production
npm run server:prod

# Database migrations
npm run db:push

# Linting
npm run lint

# Fix linting issues
npm run lint:fix
```

## 🔌 API Routes

The backend provides REST API endpoints for products and cart management. See `server/routes.ts` for available endpoints.

Common endpoints:
- `GET /api/products` - Fetch all products
- `GET /api/products/:id` - Fetch product details
- `POST /api/cart` - Add item to cart
- `DELETE /api/cart/:id` - Remove item from cart

## 🎨 Styling

The app uses a consistent color system defined in `constants/colors.ts`. Components use inline styles and React Native's `StyleSheet` for performance.

## 🐛 Debugging

- **Expo DevTools**: Press `j` in the Expo dev terminal to open the debugger menu
- **React Native Debugger**: Available on desktop for deeper inspection
- **VS Code**: Use Expo/React Native extensions for better DX

## 📱 Running on Physical Devices

1. Download [Expo Go](https://expo.dev/go) from your app store
2. Run `npm start` in the project directory
3. Scan the QR code with your device
4. App loads directly on your phone

## 🚢 Deployment

### Frontend (Expo)
```bash
# Build for iOS
eas build --platform ios

# Build for Android
eas build --platform android

# Publish to Expo
eas publish
```

### Backend
Deploy the built backend files to your hosting provider:
```bash
npm run server:build
# Deploy contents of server_dist/ to your server
```

## 🔒 Security

- Keep `.env` files private (already in `.gitignore`)
- Use environment variables for sensitive data
- Validate all user inputs on both client and server
- Use HTTPS in production

## 📝 License

This project is open source and available under the MIT License.

## 👤 Author

**Ramzan Muqarab**
- GitHub: [@ramzanmuqarab05](https://github.com/ramzanmuqarab05)
- Email: ramzanmuqarab05@gmail.com

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## 📞 Support

If you have questions or need help, please open an issue on [GitHub Issues](https://github.com/ramzanmuqarab05/shop_app/issues).

---

**Happy coding! 🎉**
