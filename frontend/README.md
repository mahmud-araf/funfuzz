# FunFuzz Frontend

The interactive user interface for FunFuzz, built with Next.js 13.

## 🚀 Quick Setup

### Prerequisites
- **Node.js**: 16.0 or higher.
- **Package Manager**: npm or yarn.
- **Backend**: Ensure the [Backend](../backend/README.md) is running.

### Installation

1. **Navigate**:
   ```bash
   cd frontend
   ```

2. **Install Dependencies**:
   ```bash
   npm install
   ```

3. **Configure Environment**:
   Create a `.env` file in the root of the `frontend/` directory:
   ```env
   NEXT_PUBLIC_ENDPOINT=http://localhost:8080
   ```

### Execution

- **Development Server**:
  ```bash
  npm run dev
  ```
  Open [http://localhost:3000](http://localhost:3000) to view the app.

- **Build for Production**:
  ```bash
  npm run build
  npm run start
  ```

---

## 🛠 Tech Stack Summary
*For a full feature showcase, see the [Root README](../README.md).*

- **Framework**: Next.js 13 (App Router).
- **Styling**: Tailwind CSS & Shadcn UI.
- **State Management**: React Context API.
- **AR Viewer**: Three.js / WebGL-based model viewing.
