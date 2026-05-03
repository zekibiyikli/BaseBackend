# Base Backend

Profesyonel NestJS projelerinde başlangıç noktası olarak kullanılmak üzere hazırlanmış, production-ready base backend projesi.

---

## Teknolojiler

| Kategori | Teknoloji | Versiyon |
|---|---|---|
| Framework | NestJS | 11.x |
| Dil | TypeScript | 5.x |
| Veritabanı | PostgreSQL | 16 |
| ORM | Prisma | 5.x |
| Auth | JWT (access + refresh token) | — |
| Şifreleme | bcrypt | 6.x |
| Validasyon | class-validator / class-transformer | — |
| API Dokümantasyonu | Swagger (OpenAPI) | — |
| Package Manager | pnpm | 10.x |
| Container | Docker + Docker Compose | — |

---

## Proje Yapısı

```
src/
├── common/
│   ├── filters/          # Global exception filter
│   └── interceptors/     # Global response interceptor
├── modules/
│   ├── auth/             # JWT auth, register, login, refresh, logout
│   │   ├── decorators/   # @Public(), @GetUser()
│   │   ├── dto/
│   │   ├── guards/       # JwtAuthGuard
│   │   └── strategies/   # JWT strategy
│   ├── user/             # Kullanıcı CRUD
│   ├── post/             # Post CRUD
│   └── story/            # Story CRUD (24h expire)
├── prisma/               # PrismaService (global)
├── app.module.ts
└── main.ts
prisma/
└── schema.prisma         # User, Post, Story modelleri
```

---

## Veritabanı Şeması

```
User
├── id (UUID)
├── username (unique)
├── email (unique)
├── nameSurname
├── password (hashed)
├── userImage, headerImage, bio
├── userScore, loginType, sex, birthdate
├── accessToken, refreshToken (hashed)
└── createdAt, updatedAt

Post
├── id (UUID)
├── userId → User
├── content, postType, mediaUrl
├── likeCount, commentCount
└── createdAt, updatedAt

Story
├── id (UUID)
├── userId → User
├── mediaUrl, storyType
├── likeCount
├── expiresAt (default: 24 saat)
└── createdAt, updatedAt
```

---

## API Endpointleri

### Auth — `/api/auth`
| Method | Endpoint | Açıklama | Auth |
|---|---|---|---|
| POST | `/register` | Yeni kullanıcı kaydı | — |
| POST | `/login` | Giriş, token döner | — |
| POST | `/refresh` | Access token yenile | — |
| POST | `/logout` | Çıkış, refresh token sil | Bearer |

### Users — `/api/users`
| Method | Endpoint | Açıklama | Auth |
|---|---|---|---|
| GET | `/` | Tüm kullanıcılar | Bearer |
| GET | `/:id` | Kullanıcı detayı | Bearer |
| PATCH | `/:id` | Kullanıcı güncelle | Bearer |
| DELETE | `/:id` | Kullanıcı sil | Bearer |

### Posts — `/api/posts`
| Method | Endpoint | Açıklama | Auth |
|---|---|---|---|
| POST | `/` | Post oluştur | Bearer |
| GET | `/` | Tüm postlar | Bearer |
| GET | `/my` | Kendi postlarım | Bearer |
| GET | `/user/:userId` | Kullanıcının postları | Bearer |
| GET | `/:id` | Post detayı | Bearer |
| PATCH | `/:id` | Post güncelle (sahip) | Bearer |
| DELETE | `/:id` | Post sil (sahip) | Bearer |

### Stories — `/api/stories`
| Method | Endpoint | Açıklama | Auth |
|---|---|---|---|
| POST | `/` | Story oluştur | Bearer |
| GET | `/` | Aktif storyler | Bearer |
| GET | `/my` | Kendi storylerım | Bearer |
| GET | `/user/:userId` | Kullanıcının storyleri | Bearer |
| GET | `/:id` | Story detayı | Bearer |
| PATCH | `/:id` | Story güncelle (sahip) | Bearer |
| DELETE | `/:id` | Story sil (sahip) | Bearer |

---

## Kurulum

### Gereksinimler
- Node.js 20+
- pnpm
- Docker Desktop

### 1. Bağımlılıkları yükle

```bash
pnpm install
```

### 2. Ortam değişkenlerini ayarla

`.env` dosyasını düzenle:

```env
DATABASE_URL="postgresql://postgres:postgres@localhost:5432/base_backend"
PORT=3000

JWT_ACCESS_SECRET="güçlü-bir-secret-gir"
JWT_REFRESH_SECRET="başka-bir-güçlü-secret-gir"
JWT_ACCESS_EXPIRES_IN="15m"
JWT_REFRESH_EXPIRES_IN="7d"
```

### 3. Veritabanını başlat

```bash
docker compose up -d
```

### 4. Prisma migration uygula

```bash
pnpm exec prisma db push
```

### 5. Sunucuyu başlat

```bash
# Geliştirme (hot-reload)
pnpm run start:dev

# Production build
pnpm run build
pnpm run start:prod
```

---

## API Dokümantasyonu

Sunucu çalışırken Swagger UI'a eriş:

```
http://localhost:3000/api/docs
```

---

## Response Formatı

Tüm endpointler tutarlı bir format döner:

**Başarı:**
```json
{
  "success": true,
  "statusCode": 200,
  "data": { ... }
}
```

**Hata:**
```json
{
  "success": false,
  "statusCode": 401,
  "message": "Unauthorized",
  "path": "/api/users",
  "timestamp": "2026-05-04T00:00:00.000Z"
}
```

---

## Auth Akışı

```
1. POST /api/auth/register  →  { user, accessToken, refreshToken }
2. POST /api/auth/login     →  { user, accessToken, refreshToken }
3. Her istekte header:          Authorization: Bearer <accessToken>
4. Token süresi dolunca:
   POST /api/auth/refresh   →  { accessToken, refreshToken }
5. Çıkış:
   POST /api/auth/logout    →  refresh token veritabanından silinir
```

- Access token süresi: **15 dakika**
- Refresh token süresi: **7 gün**
- Refresh token veritabanında **bcrypt hash** olarak saklanır

---

## Geliştirme Komutları

```bash
# Hot-reload ile çalıştır
pnpm run start:dev

# Prisma Studio (veritabanı GUI)
pnpm exec prisma studio

# Schema değişikliği sonrası
pnpm exec prisma db push

# Testler
pnpm run test
pnpm run test:cov
```
