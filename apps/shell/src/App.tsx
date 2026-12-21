
import { lazy, Suspense } from "react";
import { Navigate, Route, Routes } from "react-router-dom";
import RemoteErrorBoundary from "./components/RemoteErrorBoundary";

const StorefrontApp = lazy(() => import("storefront/App"));
const AdminApp = lazy(() => import("admin/App"));

function App() {
  return (
    <Routes>
      <Route
        path="/"
        element={
          <RemoteErrorBoundary remoteName="Storefront">
            <Suspense
              fallback={
                <div className="flex min-h-screen items-center justify-center">
                  <p className="text-sm text-neutral-500">
                    Loading Storefront...
                  </p>
                </div>
              }
            >
              <StorefrontApp />
            </Suspense>
          </RemoteErrorBoundary>
        }
      />

      <Route
        path="/admin/*"
        element={
          <RemoteErrorBoundary remoteName="Admin">
            <Suspense
              fallback={
                <div className="flex min-h-screen items-center justify-center">
                  <p className="text-sm text-neutral-500">
                    Loading Admin...
                  </p>
                </div>
              }
            >
              <AdminApp />
            </Suspense>
          </RemoteErrorBoundary>
        }
      />

      <Route
        path="*"
        element={<Navigate to="/" replace />}
      />
    </Routes>
  );
}

export default App;
