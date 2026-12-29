import { Toaster } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import NotFound from "@/pages/NotFound";
import { Redirect, Route, Switch, useParams } from "wouter";
import ErrorBoundary from "./components/ErrorBoundary";
import { ThemeProvider } from "./contexts/ThemeContext";
import Home from "./pages/Home";
import Building from "./pages/Building";
import Blog from "./pages/Blog";
import BlogPost from "./pages/BlogPost";
import ProjectPage from "./pages/Project";

/** Old /projects/:slug links keep working after the move to /building/:slug. */
function LegacyProjectRedirect() {
  const { slug } = useParams<{ slug: string }>();
  return <Redirect to={`/building/${slug}`} replace />;
}

function Router() {
  return (
    <Switch>
      <Route path="/" component={Home} />
      <Route path="/building" component={Building} />
      <Route path="/building/:slug" component={ProjectPage} />
      <Route path="/blog" component={Blog} />
      <Route path="/blog/:slug" component={BlogPost} />
      <Route path="/projects/:slug" component={LegacyProjectRedirect} />
      <Route path="/404" component={NotFound} />
      <Route component={NotFound} />
    </Switch>
  );
}

export default function App() {
  return (
    <ErrorBoundary>
      <ThemeProvider defaultTheme="light">
        <TooltipProvider>
          <Toaster />
          <Router />
        </TooltipProvider>
      </ThemeProvider>
    </ErrorBoundary>
  );
}
