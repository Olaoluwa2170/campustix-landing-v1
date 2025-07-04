// App.tsx
import React from "react";
import { Route, Routes } from "react-router-dom";
import Authentication from "./components/auth/Authentication";
import { ProtectedRouteEvent } from "./components/creator";
import DashboardSideNav from "./components/dashboard/side-nav";
import MainNav from "./components/LandingPage/MainNav";
import NotFound from "./components/NotFound";
import { Toaster } from "./components/ui/toaster";
import RequireAuth from "./RequreAuth";
import { useRegisterStore, useThemeSync } from "./state/store";
import { flatRoutes, LAYOUTS } from "./lib/routes";

// Interface to match your store type
interface RegisterStore {
  register?: {
    role?: string;
  };
}

// Type for flattened route based on your routes.ts
interface FlatRoute {
  path: string;
  component: React.ComponentType<Record<string, unknown>>;
  layout?: string;
  requireAuth?: boolean;
  roleRequired?: string;
}

// Type for grouped routes
interface GroupedRoute {
  requireAuth?: boolean;
  layout?: string;
  routes: FlatRoute[];
}

function App() {
  const role =
    useRegisterStore((state: RegisterStore) => state?.register?.role) ?? "";
  useThemeSync();

  // Group routes by their layout and auth requirements
  const groupedRoutes = React.useMemo(() => {
    if (!flatRoutes || !Array.isArray(flatRoutes)) {
      console.error("flatRoutes is not properly defined");
      return {};
    }

    return flatRoutes.reduce<Record<string, GroupedRoute>>((acc, route) => {
      const key = `${route.requireAuth ? "auth" : "public"}-${route.layout || "none"}`;
      if (!acc[key]) {
        acc[key] = {
          requireAuth: route.requireAuth,
          layout: route.layout,
          routes: [],
        };
      }
      acc[key].routes.push(route);
      return acc;
    }, {});
  }, []);

  // Render a group of routes with their appropriate wrapper
  const renderRouteGroup = (group: GroupedRoute): React.ReactNode => {
    if (!group || !group.routes) {
      console.error("Invalid group structure", group);
      return null;
    }

    const { requireAuth, layout, routes } = group;

    const routeElements = routes
      .map((route) => {
        if (!route || !route.path || !route.component) {
          console.error("Invalid route structure", route);
          return null;
        }

        const Component = route.component;

        // Handle role-based access
        if (route.roleRequired && route.roleRequired !== role) {
          return (
            <Route key={route.path} path={route.path} element={<NotFound />} />
          );
        }

        return (
          <Route key={route.path} path={route.path} element={<Component />} />
        );
      })
      .filter(Boolean); // Remove null values

    // Apply layout wrapper
    const wrapWithLayout = (children: React.ReactNode): React.ReactNode => {
      switch (layout) {
        case LAYOUTS.AUTH:
          return <Route element={<Authentication />}>{children}</Route>;
        case LAYOUTS.MAIN_NAV:
          return <Route element={<MainNav />}>{children}</Route>;
        case LAYOUTS.DASHBOARD:
          return <Route element={<DashboardSideNav />}>{children}</Route>;
        case LAYOUTS.PROTECTED_EVENT:
          return <Route element={<ProtectedRouteEvent />}>{children}</Route>;
        default:
          return children;
      }
    };

    // Apply auth wrapper if needed
    if (requireAuth) {
      return (
        <Route key={`auth-${layout}`} element={<RequireAuth />}>
          {wrapWithLayout(routeElements)}
        </Route>
      );
    }

    return wrapWithLayout(routeElements);
  };

  return (
    <main className="dark:bg-gray-900 min-h-screen">
      <Routes>
        {Object.entries(groupedRoutes).map(([key, group]) => (
          <React.Fragment key={key}>{renderRouteGroup(group)}</React.Fragment>
        ))}
      </Routes>
      <Toaster />
    </main>
  );
}

export default App;
