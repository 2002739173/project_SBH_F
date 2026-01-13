
import { FooterLinks } from "./footer/ui";
import type { ReactNode } from "react";
import AuthorizedHeader from "./header/authorized-header/ui";
import GuestHeader from "./header/guest-header/ui";

interface LayoutProps {
  children: ReactNode;
  sidebar?: ReactNode;
  dashboard?: boolean;
  authorized?: boolean
}

const Layout: React.FC<LayoutProps> = ({ children, sidebar, dashboard = false, authorized = true }) => {
  return (
    <div style={{ minHeight: "100vh", display: "flex", flexDirection: "column" }}>

      {/* Header */}
      {!dashboard && (
        <header style={{ height: 100, backgroundColor: "#FBF8F1", padding: "15px 0" }}>
          {authorized ? <AuthorizedHeader /> : <GuestHeader />}
        </header>
      )}

      {/* Main content area: SIDEBAR + MAIN horizontally */}
      <div style={{ display: "flex", flex: 1 }}>

        {dashboard &&
          <aside style={{ width: 275, minHeight: "100%", background: "#fff" }}>
            {sidebar}
          </aside>}

        {/* Main content */}
        <main style={{ flex: 1, padding: "0 16px", backgroundColor: dashboard ? '#f3f4f6' : "#fff" }}>
          {children}
        </main>

      </div>

      {/* Footer */}
      {!dashboard && (
        <footer
          style={{
            backgroundColor: "#1E1E1E",
            height: 323,
            paddingTop: 80,
            marginTop: 50,
          }}
        >
          <FooterLinks />
        </footer>
      )}
    </div>
  );
};

export default Layout;
