import { Switch, Route, Router as WouterRouter } from "wouter";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import NotFound from "@/pages/not-found";

import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import Home from "@/pages/Home";
import Gallery from "@/pages/Gallery";
import Contact from "@/pages/Contact";
import AdminPage from "@/pages/Admin";
import SignInPage from "@/pages/SignInPage";
import { queryClient } from "@/lib/queryClient";
import { SiteContentProvider } from "@/content/SiteContentProvider";
import { AdminAuthProvider } from "@/lib/adminAuth";

const basePath = import.meta.env.BASE_URL.replace(/\/$/, "");

function PublicShell({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />
      <main className="flex-grow">{children}</main>
      <Footer />
    </div>
  );
}

function Routes() {
  return (
    <Switch>
      <Route path="/sign-in" component={SignInPage} />
      <Route path="/admin/*?" component={AdminPage} />
      <Route path="/">
        <PublicShell>
          <Home />
        </PublicShell>
      </Route>
      <Route path="/galerie">
        <PublicShell>
          <Gallery />
        </PublicShell>
      </Route>
      <Route path="/contact">
        <PublicShell>
          <Contact />
        </PublicShell>
      </Route>
      <Route>
        <PublicShell>
          <NotFound />
        </PublicShell>
      </Route>
    </Switch>
  );
}

function App() {
  return (
    <WouterRouter base={basePath}>
      <QueryClientProvider client={queryClient}>
        <AdminAuthProvider>
          <SiteContentProvider>
            <TooltipProvider>
              <Routes />
              <Toaster />
            </TooltipProvider>
          </SiteContentProvider>
        </AdminAuthProvider>
      </QueryClientProvider>
    </WouterRouter>
  );
}

export default App;
