# Appify Social UI Documentation

This documentation describes the UI frontend of the Appify Social Media platform. It outlines the architectural choices, features, and library selections made during development.

---

## 1. Why Choose This Stack?

The frontend is built using **React + Vite + Custom CSS**:

*   **React**: Leverages a component-driven architecture that makes views highly modular and reusable. With React functional components and hooks (like `useState`, `useEffect`, and `useRef`), managing local state, side-effects, and DOM references remains clean and predictable.
*   **Vite**: Chosen over legacy build tools (such as Create React App) because of its extremely fast Hot Module Replacement (HMR) and optimized build times driven by `esbuild`. This yields an instantaneous developer feedback loop.
*   **Vanilla / Custom CSS**: Utilized to style layouts accurately according to the original static design templates. It offers granular control over layout styles, transitions, and responsive dimensions without bloating the bundle with extra frameworks.

---

## 2. What Are the Features?

*   **Secure Route Protection**: The main `/feed` route is guarded and redirects users to `/login` if no valid authentication credentials (JWT access token) are found in local storage.
*   **Interactive Auth Pages**: Full login and registration forms featuring real-time client-side validation, error handling, and transition links.
*   **Infinite Scrolling Feed**: Dynamically requests paginated batches of posts from the server as the user scrolls, calculating target container heights to load content smoothly.
*   **Interactive Post Creation**: Allows users to write posts, optionally attach image URLs, and choose their target audience (`public` or `private`).
*   **Nested Comment Trees**: Renders posts with comments and nested child replies. Users can open collapsible replies and reply directly to any comment.
*   **Instant Engagement Loops**: Users can like/unlike posts and comments instantly, seeing the count update immediately.
*   **Interactive Overlays (Engagement Modals)**: Clickable like counts open overlays displaying a scrollable list of users who liked the item.

---

## 3. Why We Choose These Libraries

To supplement the core React framework, we integrated specific libraries to manage helper functions:

*   **`react-router-dom`**:
    *   *Purpose*: Manages client-side routing.
    *   *Why chosen*: It is the industry standard for single-page applications in React, enabling clean navigation history and declarative route guarding.
*   **`axios`**:
    *   *Purpose*: Manages HTTP communication with the FastAPI backend.
    *   *Why chosen*: Provides an elegant interface compared to the native `fetch` API. It features automatic JSON serialization/deserialization, centralized configuration instances (useful for injecting the Bearer Authorization header), and robust error catching.
*   **`react-toastify`**:
    *   *Purpose*: Displays non-intrusive alert notifications.
    *   *Why chosen*: It offers highly customizable, beautiful toast notifications out of the box with minimal footprint, making it easy to alert users of failed login attempts or successful account registrations.
