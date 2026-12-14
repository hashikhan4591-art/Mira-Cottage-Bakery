import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type AnchorHTMLAttributes,
  type ReactNode,
} from "react";

/**
 * A tiny hash-based router.
 *
 * Hash routing keeps every page addressable on any static host (no server
 * rewrites needed) and works from the single-file production build.
 *   #/            #/menu            #/menu?category=seasonal
 *   #/about       #/custom-orders?start=1
 */
export interface Route {
  path: string;
  query: URLSearchParams;
}

function normalizeTo(to: string): string {
  const [rawPath, ...rest] = to.split("?");
  let path = rawPath || "/";
  if (!path.startsWith("/")) path = `/${path}`;
  if (path.length > 1) path = path.replace(/\/+$/, "");
  return path + (rest.length ? `?${rest.join("?")}` : "");
}

function parseHash(): Route {
  const raw = window.location.hash.replace(/^#/, "");
  const [rawPath, ...rest] = raw.split("?");
  let path = rawPath || "/";
  if (!path.startsWith("/")) path = `/${path}`;
  if (path.length > 1) path = path.replace(/\/+$/, "");
  return { path, query: new URLSearchParams(rest.join("?")) };
}

interface RouterValue {
  route: Route;
  navigate: (to: string, options?: { replace?: boolean; scroll?: boolean }) => void;
}

const RouterContext = createContext<RouterValue | null>(null);

export function RouterProvider({ children }: { children: ReactNode }) {
  const [route, setRoute] = useState<Route>(() => parseHash());

  useEffect(() => {
    // Give the first visit a canonical hash so refresh and sharing behave.
    if (!window.location.hash) {
      try {
        window.history.replaceState(null, "", "#/");
      } catch {
        /* ignore — the default route still renders */
      }
    }
    const sync = () => setRoute(parseHash());
    window.addEventListener("popstate", sync);
    window.addEventListener("hashchange", sync);
    return () => {
      window.removeEventListener("popstate", sync);
      window.removeEventListener("hashchange", sync);
    };
  }, []);

  const navigate = useCallback<RouterValue["navigate"]>((to, options = {}) => {
    const { replace = false, scroll = true } = options;
    const hash = `#${normalizeTo(to)}`;
    try {
      if (replace) window.history.replaceState(null, "", hash);
      else window.history.pushState(null, "", hash);
    } catch {
      window.location.hash = normalizeTo(to);
    }
    setRoute(parseHash());
    if (scroll) window.scrollTo({ top: 0, left: 0, behavior: "auto" });
  }, []);

  const value = useMemo<RouterValue>(() => ({ route, navigate }), [route, navigate]);

  return <RouterContext.Provider value={value}>{children}</RouterContext.Provider>;
}

export function useRouter(): RouterValue {
  const value = useContext(RouterContext);
  if (!value) throw new Error("useRouter must be used inside <RouterProvider>.");
  return value;
}

type LinkProps = { to: string } & AnchorHTMLAttributes<HTMLAnchorElement>;

/** An anchor that keeps real hrefs (open-in-new-tab works) but navigates in-app. */
export function Link({ to, children, onClick, ...rest }: LinkProps) {
  const { navigate } = useRouter();
  return (
    <a
      href={`#${normalizeTo(to)}`}
      onClick={(event) => {
        onClick?.(event);
        if (
          event.defaultPrevented ||
          event.button !== 0 ||
          event.metaKey ||
          event.ctrlKey ||
          event.shiftKey ||
          event.altKey
        ) {
          return;
        }
        event.preventDefault();
        navigate(to);
      }}
      {...rest}
    >
      {children}
    </a>
  );
}
