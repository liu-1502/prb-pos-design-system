import { createContext, useContext } from "react";

/**
 * The DS doesn't depend on a router. Components that link (PageHeader's
 * parent, useRowLink) use plain <a href> and location changes by default;
 * an app with a router wraps itself once:
 *
 *   import { Link, useNavigate } from "react-router";
 *   <RouterProvider value={{ Link: ({ href, ...p }) => <Link to={href} {...p} />, useNavigate }}>
 */
export type LinkProps = React.AnchorHTMLAttributes<HTMLAnchorElement> & { href: string };
type Router = {
  Link: React.ComponentType<LinkProps>;
  useNavigate: () => (href: string) => void;
};

const PlainLink = (props: LinkProps) => <a {...props} />;
const useLocationNavigate = () => (href: string) => window.location.assign(href);

const RouterContext = createContext<Router>({ Link: PlainLink, useNavigate: useLocationNavigate });
export const RouterProvider = RouterContext.Provider;
export const useRouter = () => useContext(RouterContext);
