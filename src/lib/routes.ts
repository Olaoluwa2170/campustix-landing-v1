// routes.ts
import { ForgotPasswordForm } from "@/components/auth/ForgotPassword/ForgotPassword";
import { ResetPassword } from "@/components/auth/ForgotPassword/ResetPassword";
import Login from "@/components/auth/Login";
import Register from "@/components/auth/Register";
import {
    CreateEvent,
    Onboarding,
    UploadImage,
} from "@/components/creator";
import WithdrawalRequest from "@/components/dashboard/withdrawalRequest";
import Google from "@/components/Google";
import NotFound from "@/components/NotFound";
import AboutUs from "../About";
import DashBoard from "../DashBoard";
import Discover from "../Discover";
import Event from "../Event";
import FAQ from "../FAQ";
import Home from "../Home";
import Pricing from "../Pricing";
import EventPurchaseHistory from "../TicketHistory";
import TicketView from "../TicketView";
import PaymentVerification from "../VerifyPayment";
import VerifyTicketHost from "../VerifyTicketHost";
import RoleSelectionPage from "@/components/shared/RoleSelection";
import Checkout from "@/Checkout";

export const ROUTE_PATHS = {
  // Public routes
  HOME: "/",
  FAQ: "/faq",
  ABOUT: "/about",
  DISCOVER: "/discover",
  PRICING: "/pricing",
  CHECKOUT: "/checkout",
  
  // Auth routes
  LOGIN: "/login",
  REGISTER: "/register",
  FORGOT_PASSWORD: "/forgot-password",
  RESET_PASSWORD: "/reset-password",
  GOOGLE_AUTH: "/auth/google",
  ROLE_SELECTION: "/role-selection",
  
  // Protected routes
  DASHBOARD: "/dashboard",
  WITHDRAWAL_REQUEST: "/dashboard/withdrawal-request",
  TICKET_HISTORY: "/ticket-history",
  VERIFY_PAYMENT: "/verify-payment",
  VERIFY_TICKET: "/verify-ticket",
  TICKET_VIEW: "/ticket-view",
  
  // Creator routes
  CREATOR_ONBOARDING: "/creator/onboarding",
  CREATE_EVENT: "/creator/onboarding/create-event",
  UPLOAD_IMAGE: "/creator/onboarding/upload",
  
  // Dynamic routes
  EVENT: "/event/:id",
  
  // Fallback
  NOT_FOUND: "*",
};

export const LAYOUTS = {
  AUTH: "authentication",
  MAIN_NAV: "mainNav",
  DASHBOARD: "dashboardSideNav",
  PROTECTED_EVENT: "protectedEvent",
  NONE: "none",
};

// Define proper types
type ComponentProps = Record<string, unknown>;

interface RouteItem {
  path: string;
  component: React.ComponentType<ComponentProps>;
  roleRequired?: string;
}

interface RouteGroup {
  layout: string;
  routes: RouteItem[];
}

interface ConfigItem {
  layout?: string;
  requireAuth?: boolean;
  routes?: (RouteItem | RouteGroup)[];
}

export const routeConfig: ConfigItem[] = [
  // Authentication Layout Routes
  {
    layout: LAYOUTS.AUTH,
    routes: [
      { path: ROUTE_PATHS.LOGIN, component: Login },
      { path: ROUTE_PATHS.REGISTER, component: Register },
      { path: ROUTE_PATHS.FORGOT_PASSWORD, component: ForgotPasswordForm },
      { path: ROUTE_PATHS.RESET_PASSWORD, component: ResetPassword },
    ],
  },
  
  // Google Auth (No Layout)
  {
    layout: LAYOUTS.NONE,
    routes: [
      { path: ROUTE_PATHS.GOOGLE_AUTH, component: Google },
      { path: ROUTE_PATHS.ROLE_SELECTION, component: RoleSelectionPage },
    ],
  },
  
  // Main Navigation Layout Routes
  {
    layout: LAYOUTS.MAIN_NAV,
    routes: [
      { path: ROUTE_PATHS.HOME, component: Home },
      { path: ROUTE_PATHS.FAQ, component: FAQ },
      { path: ROUTE_PATHS.ABOUT, component: AboutUs },
      { path: ROUTE_PATHS.DISCOVER, component: Discover },
      { path: ROUTE_PATHS.PRICING, component: Pricing },
      { path: ROUTE_PATHS.CHECKOUT, component: Checkout },
    ],
  },
  
  // Protected Routes
  {
    requireAuth: true,
    routes: [
      // Dashboard Layout Routes
      {
        layout: LAYOUTS.DASHBOARD,
        routes: [
          { path: ROUTE_PATHS.DASHBOARD, component: DashBoard },
          { path: ROUTE_PATHS.WITHDRAWAL_REQUEST, component: WithdrawalRequest },
        ],
      },
      
      // Creator Onboarding (No Layout)
      {
        layout: LAYOUTS.NONE,
        routes: [
          { path: ROUTE_PATHS.CREATOR_ONBOARDING, component: Onboarding },
        ],
      },
      
      // Protected Main Nav Routes
      {
        layout: LAYOUTS.MAIN_NAV,
        routes: [
          { path: ROUTE_PATHS.TICKET_HISTORY, component: EventPurchaseHistory },
          { path: ROUTE_PATHS.VERIFY_PAYMENT, component: PaymentVerification },
          { 
            path: ROUTE_PATHS.VERIFY_TICKET, 
            component: VerifyTicketHost,
            roleRequired: "HOST" 
          },
          { path: ROUTE_PATHS.TICKET_VIEW, component: TicketView },
        ],
      },
      
      // Protected Event Routes
      {
        layout: LAYOUTS.PROTECTED_EVENT,
        routes: [
          { path: ROUTE_PATHS.CREATE_EVENT, component: CreateEvent },
          { path: ROUTE_PATHS.UPLOAD_IMAGE, component: UploadImage },
        ],
      },
    ],
  },
  
  // Public Routes (No Layout)
  {
    layout: LAYOUTS.NONE,
    routes: [
      { path: ROUTE_PATHS.EVENT, component: Event },
      { path: ROUTE_PATHS.NOT_FOUND, component: NotFound },
    ],
  },
];

// Helper function to flatten route structure for easier processing
export const flattenRoutes = (config: ConfigItem[]) => {
  interface FlatRoute {
    path: string;
    component: React.ComponentType<ComponentProps>;
    layout?: string;
    requireAuth?: boolean;
    roleRequired?: string;
  }
  
  const flatRoutes: FlatRoute[] = [];
  
  const processRoutes = (item: ConfigItem, parentConfig: Partial<ConfigItem> = {}) => {
    const mergedConfig = { ...parentConfig, ...item };
    
    if (item.routes) {
      item.routes.forEach(route => {
        if ('routes' in route) {
          // This is a RouteGroup
          processRoutes(route as RouteGroup, mergedConfig);
        } else {
          // This is a RouteItem
          flatRoutes.push({
            ...(route as RouteItem),
            layout: mergedConfig.layout,
            requireAuth: mergedConfig.requireAuth,
          });
        }
      });
    }
  };
  
  config.forEach((item: ConfigItem) => processRoutes(item));
  return flatRoutes;
};

// Export flattened routes for easy access
export const flatRoutes = flattenRoutes(routeConfig);