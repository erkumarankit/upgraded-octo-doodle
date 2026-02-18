# CourseCraft Store (ReactJS Skeleton)

Complete skeleton for a **course-selling eCommerce website** built with **React + Vite**.

## Quick start

```bash
npm install
npm run dev
```

## Included core flows

- Home page with hero and featured courses
- Course listing page with search + category filters
- Course detail page
- Cart page with totals
- Checkout skeleton page
- 404 page

## Project structure

```text
.
├── index.html
├── package.json
├── vite.config.js
├── eslint.config.js
├── public/
└── src/
    ├── App.jsx
    ├── main.jsx
    ├── assets/
    ├── components/
    │   ├── cart/
    │   │   ├── CartItem.jsx
    │   │   └── CartSummary.jsx
    │   ├── common/
    │   │   └── Hero.jsx
    │   ├── course/
    │   │   ├── CourseCard.jsx
    │   │   ├── CourseFilters.jsx
    │   │   └── CourseGrid.jsx
    │   └── layout/
    │       ├── Footer.jsx
    │       ├── Header.jsx
    │       └── Layout.jsx
    ├── context/
    │   └── CartContext.jsx
    ├── data/
    │   └── courses.js
    ├── hooks/
    │   └── useCourses.js
    ├── pages/
    │   ├── CartPage.jsx
    │   ├── CheckoutPage.jsx
    │   ├── CourseDetailsPage.jsx
    │   ├── CoursesPage.jsx
    │   ├── HomePage.jsx
    │   └── NotFoundPage.jsx
    ├── styles/
    │   └── global.css
    └── utils/
```

## Next steps to productionize

- Replace mock course data with backend API
- Add auth/profile and purchased courses dashboard
- Integrate Stripe/Razorpay/PayPal in checkout
- Add unit/integration tests and CI
- Add CMS/admin panel for course management
