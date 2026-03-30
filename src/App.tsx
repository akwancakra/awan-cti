import { lazy, Suspense } from "react";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import RootLayout from "./app/layout";

// Auto-discover all page.tsx files one level deep: src/app/[route]/page.tsx
const pageModules = import.meta.glob("./app/*/page.tsx");

// Build routes from glob:
// "./app/overview/page.tsx"     -> path "overview"
// "./app/ioc-explorer/page.tsx" -> path "ioc-explorer"
const routes = Object.entries(pageModules).map(([globPath, loader]) => {
  const routePath = globPath
    .replace("./app/", "")
    .replace("/page.tsx", "");

  const Page = lazy(loader as () => Promise<{ default: React.ComponentType }>);

  return {
    path: routePath,
    element: (
      <Suspense fallback={null}>
        <Page />
      </Suspense>
    ),
  };
});

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<RootLayout />}>
          <Route index element={<Navigate to="/overview" replace />} />
          {routes.map(({ path, element }) => (
            <Route key={path} path={path} element={element} />
          ))}
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
