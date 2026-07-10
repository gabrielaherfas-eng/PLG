import { createBrowserRouter, RouterProvider } from "react-router-dom";
import { ThemeProvider } from "./context/ThemeContext";
import { AppShell } from "./components/layout/AppShell";
import { Overview } from "./pages/Overview";
import { Sales } from "./pages/Sales";
import { Products } from "./pages/Products";
import { Customers } from "./pages/Customers";
import { Transactions } from "./pages/Transactions";
import { Growth } from "./pages/Growth";
import { Billing } from "./pages/Billing";
import { NotFound } from "./pages/NotFound";

const router = createBrowserRouter([
  {
    path: "/",
    element: <AppShell />,
    children: [
      { index: true, element: <Overview /> },
      { path: "sales", element: <Sales /> },
      { path: "products", element: <Products /> },
      { path: "customers", element: <Customers /> },
      { path: "transactions", element: <Transactions /> },
      { path: "growth", element: <Growth /> },
      { path: "billing", element: <Billing /> },
      { path: "*", element: <NotFound /> },
    ],
  },
]);

export default function App() {
  return (
    <ThemeProvider>
      <RouterProvider router={router} />
    </ThemeProvider>
  );
}
