# Phase 4: Database Integration for Admin Panel

Convert the recently built admin panel from using mock data to a fully functional, persistent system connected to PostgreSQL via Prisma.

## User Review Required

> [!IMPORTANT]
> **Database Connection**: You will need a running PostgreSQL database. I will provide a `.env.example` file. You must set your `DATABASE_URL` in a `.env` file and run `npx prisma db push` (or `migrate dev`) before the application will work with real data. Are you ready to set up the `.env` file when we begin?

> [!WARNING]
> **Data Fetching Strategy**: Currently, the admin pages are Client Components (`"use client"`). To migrate them quickly while preserving the existing state management, I will use standard `fetch` calls to Next.js API routes (`/api/admin/...`) inside `useEffect` hooks. Is this approach acceptable, or would you prefer a different data-fetching strategy (like SWR or React Query)?

## Proposed Changes

### 1. Database Setup & Seeding

#### [NEW] `prisma/seed.js`
- Create a comprehensive seed script that populates the database with:
  - Admin user credentials
  - Initial categories (Mobile Phones, Laptops, etc.)
  - Initial brands (Apple, Samsung, etc.)
  - Sample products with realistic data and inventory levels
- Update `package.json` to include the `prisma.seed` configuration.

#### [NEW] `.env.example`
- Create a template file to show the required `DATABASE_URL` format.

### 2. API Routes

Create the necessary RESTful API routes under `src/app/api/admin/` to handle CRUD operations.

#### [NEW] `src/app/api/admin/categories/route.js`
- `GET`: Fetch all categories.
- `POST`: Create a new category.

#### [NEW] `src/app/api/admin/categories/[id]/route.js`
- `PUT`: Update a category.
- `DELETE`: Delete a category.

#### [NEW] `src/app/api/admin/brands/route.js`
- `GET`: Fetch all brands.
- `POST`: Create a new brand.

#### [NEW] `src/app/api/admin/brands/[id]/route.js`
- `PUT`: Update a brand.
- `DELETE`: Delete a brand.

#### [NEW] `src/app/api/admin/products/route.js`
- `GET`: Fetch all products (including relations to category, brand, and inventory).
- `POST`: Create a new product (and its associated inventory record).

#### [NEW] `src/app/api/admin/products/[id]/route.js`
- `GET`: Fetch a single product by ID.
- `PUT`: Update a product and its inventory.
- `DELETE`: Delete a product.

#### [NEW] `src/app/api/admin/inventory/route.js`
- `GET`: Fetch all inventory records with product details.
- `PUT`: Update stock quantities.

#### [NEW] `src/app/api/admin/dashboard/route.js`
- `GET`: Aggregate statistics (total products, categories, out-of-stock items) using Prisma aggregations.

### 3. Frontend Integration

Modify the existing admin pages to fetch and mutate data via the new API routes instead of `mockData.js`.

#### [MODIFY] `src/app/admin/(dashboard)/categories/page.js`
- Replace `useState(mockCategories)` with a `useEffect` fetch.
- Update `handleSave` and `handleDelete` to make API calls and refresh data.

#### [MODIFY] `src/app/admin/(dashboard)/brands/page.js`
- Replace mock data with fetched data.
- Update CRUD handlers to use API routes.

#### [MODIFY] `src/app/admin/(dashboard)/products/page.js`
- Fetch products from the API.
- Implement delete and toggle publish status via API calls.

#### [MODIFY] `src/app/admin/(dashboard)/products/[id]/page.js`
- Fetch initial data if editing an existing product.
- Fetch available categories and brands for the select dropdowns.
- Update `handleSubmit` to POST or PUT data to the API.

#### [MODIFY] `src/app/admin/(dashboard)/inventory/page.js`
- Fetch inventory data.
- Implement bulk save or individual stock update API calls.

#### [MODIFY] `src/app/admin/(dashboard)/page.js` (Dashboard)
- Fetch aggregated dashboard statistics from the new endpoint.

## Verification Plan

1.  **Database Connection**: Ensure the application can connect to the specified PostgreSQL instance.
2.  **Seed Script**: Run `npx prisma db seed` and verify data populates correctly.
3.  **CRUD Testing**: Manually test adding, editing, and deleting categories, brands, and products in the admin panel to ensure data persists across page refreshes.
4.  **Dashboard Accuracy**: Verify that the dashboard statistics reflect the actual data in the database.
