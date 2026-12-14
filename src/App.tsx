import { useEffect, type MouseEvent as ReactMouseEvent } from "react";
import { RouterProvider, useRouter } from "@/lib/router";
import { OrderProvider } from "@/lib/order";
import { site } from "@/content/site";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import OrderDrawer from "@/components/OrderDrawer";
import RequestBar from "@/components/RequestBar";
import Home from "@/pages/Home";
import MenuPage from "@/pages/MenuPage";
import About from "@/pages/About";
import CustomOrders from "@/pages/CustomOrders";
import NotFound from "@/pages/NotFound";

const PAGE_KEYS: Record<string, keyof typeof site.pages> = {
  "/": "home",
  "/menu": "menu",
  "/about": "about",
  "/custom-orders": "custom",
};

function renderPage(path: string) {
  switch (path) {
    case "/":
      return <Home />;
    case "/menu":
      return <MenuPage />;
    case "/about":
      return <About />;
    case "/custom-orders":
      return <CustomOrders />;
    default:
      return <NotFound />;
  }
}

function Shell() {
  const { route } = useRouter();

  // Keep the document head in step with the current page (titles + share text).
  useEffect(() => {
    const key = PAGE_KEYS[route.path];
    const meta = key ? site.pages[key] : null;
    const title = meta ? meta.title : `${site.notFound.title} — ${site.name}`;
    const description = meta ? meta.description : site.notFound.text;
    document.title = title;
    const setAttribute = (selector: string, name: string, value: string) => {
      const element = document.head.querySelector(selector);
      if (element) element.setAttribute(name, value);
    };
    setAttribute('meta[name="description"]', "content", description);
    setAttribute('meta[property="og:title"]', "content", title);
    setAttribute('meta[property="og:description"]', "content", description);
    setAttribute('meta[name="twitter:title"]', "content", title);
    setAttribute('meta[name="twitter:description"]', "content", description);
  }, [route.path]);

  const skipToContent = (event: ReactMouseEvent<HTMLAnchorElement>) => {
    event.preventDefault();
    const main = document.getElementById("main");
    if (!main) return;
    main.focus({ preventScroll: true });
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    main.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" });
  };

  return (
    <div className="flex min-h-screen flex-col bg-paper">
      <a href="#main" onClick={skipToContent} className="skip-link">
        Skip to content
      </a>
      <Header />
      <main id="main" tabIndex={-1} className="flex-1 outline-none">
        {renderPage(route.path)}
      </main>
      <Footer />
      <OrderDrawer />
      <RequestBar />
    </div>
  );
}

export default function App() {
  return (
    <RouterProvider>
      <OrderProvider>
        <Shell />
      </OrderProvider>
    </RouterProvider>
  );
}
