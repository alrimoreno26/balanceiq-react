# 🔐 Sistema de Autenticación Implementado

## ✅ Estructura Implementada

```
src/
├── core/
│   └── auth/
│       └── token-cookie.ts          # Manejo seguro de cookies con js-cookie
├── features/
│   └── auth/
│       ├── auth.service.ts          # Servicios de API (login, refresh)
│       ├── auth.store.ts            # Store de Zustand con integración de cookies
│       ├── useAuthBootstrap.ts      # Hook para hidratar estado desde cookies
│       ├── LoginPage.tsx            # Container de login actualizado
│       └── components/
│           └── LoginPageView.tsx    # UI presentacional
├── services/
│   └── api/
│       ├── index.ts                 # Clientes axios (public y authenticated)
│       └── auth-refresh.ts          # Interceptor para refresh automático en 401
└── stores/
    └── useAppStore.ts               # Store de UI (theme, etc.)

.env.development                     # Config para desarrollo
.env.production                      # Config para producción  
.env.local                           # Config local (usa misma URL que dev)
```

## 🔑 Credenciales de Prueba

```
Email: admin@linkapital.com.br
Password: Mn1234567*
```

## 🚀 Endpoints Configurados

- **API Base URL**: `https://lkcoreapi.mosaicai.com.br/api`
- **Login**: `POST /auth/login`
- **Refresh**: `POST /auth/refresh`

## 🏗️ Arquitectura

### 1. Token Management (token-cookie.ts)
- Usa `js-cookie` para manejo seguro de cookies
- Almacena `access_token` y `refresh_token`
- Configuración: `secure: import.meta.env.PROD`, `sameSite: strict`, `path: /`
- Métodos: `getAccess()`, `getRefresh()`, `set()`, `clear()`

### 2. Auth Store (auth.store.ts)
- Estado: `accessToken`, `refreshToken`
- Acciones:
  - `hydrateFromCookie()`: Carga tokens desde cookies al iniciar
  - `setTokens()`: Guarda tokens en store y cookies simultáneamente
  - `clear()`: Limpia store y cookies
  - `isAuthenticated()`: Verifica si hay token válido

### 3. Auth Service (auth.service.ts)
- `login(email, password)`: Autentica usuario
  - Body: `{ email, password, captcha: true }`
  - Retorna: `{ accessToken, refreshToken }`
- `refresh(refreshToken)`: Renueva access token
  - Retorna: `{ accessToken, refreshToken? }`

### 4. API Clients (services/api/)
#### apiPublic
- Para endpoints públicos (login)
- Sin autenticación

#### api
- Para endpoints autenticados
- **Request Interceptor**: Inyecta `Authorization: Bearer <token>` automáticamente
- **Response Interceptor**: Maneja refresh automático en 401

### 5. Auto Refresh (auth-refresh.ts)
Cuando recibe 401:
1. Detiene nuevas requests y las pone en cola
2. Intenta refresh con el `refreshToken`
3. Si tiene éxito:
   - Actualiza tokens en store + cookies
   - Reintenta todas las requests en cola con nuevo token
4. Si falla:
   - Limpia sesión completa
   - Rechaza todas las requests pendientes

### 6. Bootstrap Hook (useAuthBootstrap.ts)
- Se ejecuta al montar App
- Hidrata el store desde las cookies persistidas
- Restaura sesión automáticamente si hay tokens válidos

## 🔄 Flujo de Login

```mermaid
sequenceDiagram
    participant User
    participant LoginPage
    participant AuthService
    participant API
    participant AuthStore
    participant TokenCookie

    User->>LoginPage: Ingresa credenciales
    LoginPage->>AuthService: login(email, password)
    AuthService->>API: POST /auth/login
    API-->>AuthService: {accessToken, refreshToken}
    AuthService-->>LoginPage: tokens
    LoginPage->>AuthStore: setTokens(access, refresh)
    AuthStore->>TokenCookie: Guarda en cookies
    AuthStore->>AuthStore: Actualiza estado
    LoginPage-->>User: Redirige a Dashboard
```

## 🔄 Flujo de Refresh Automático

```mermaid
sequenceDiagram
    participant Component
    participant API
    participant Interceptor
    participant AuthService
    participant AuthStore

    Component->>API: Request con token expirado
    API-->>Interceptor: 401 Unauthorized
    Interceptor->>AuthService: refresh(refreshToken)
    AuthService-->>Interceptor: nuevo accessToken
    Interceptor->>AuthStore: setTokens(nuevo)
    Interceptor->>API: Reintenta request original
    API-->>Component: Respuesta exitosa
```

## ✨ Ventajas de esta Implementación

1. **Persistencia**: Tokens en cookies sobreviven a recargas
2. **Seguridad**: Cookies con flags `secure`, `httpOnly` simulado, `sameSite`
3. **Transparent Refresh**: El usuario no nota expiración de tokens
4. **Request Queuing**: Múltiples requests simultaneas no causan múltiples refreshes
5. **Clean Architecture**: Separación clara de responsabilidades
6. **Type Safety**: TypeScript en todos los niveles
7. **Performance**: Zustand con selectors minimales

## 📝 Variables de Entorno

Todas las configuraciones usan la misma URL del API:

```env
VITE_API_URL=https://lkcoreapi.mosaicai.com.br/api
```

## 🧪 Cómo Probar

1. Abre http://localhost:5174
2. Ingresa credenciales:
   - Email: `admin@linkapital.com.br`
   - Password: `Mn1234567*`
3. Click en "Entrar"
4. El sistema:
   - Llama a la API
   - Guarda tokens en cookies
   - Redirige al Dashboard
5. Recarga la página: la sesión persiste
6. Todas las llamadas API subsecuentes incluyen el token automáticamente

## 🔧 Configuración de Cookies

Las cookies están configuradas para ser `secure` solo en producción:

```typescript
const cookieOpts = {
  secure: import.meta.env.PROD,  // true en producción, false en desarrollo
  sameSite: "strict" as const,
  path: "/",
};
```

Esto permite que funcione correctamente tanto en desarrollo (HTTP) como en producción (HTTPS).

## 🎯 Decisiones de Diseño

1. **Cookie-based**: Más seguro que localStorage para tokens
2. **Zustand**: Store ligero con API simple
3. **Axios Interceptors**: Manejo transparente de auth
4. **Feature-first**: Todo auth en `features/auth/`
5. **Separation of Concerns**: Service, Store, UI separados
6. **Type Safety**: Interfaces para requests/responses
