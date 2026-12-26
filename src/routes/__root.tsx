import { createRootRoute, HeadContent, Outlet, Scripts } from "@tanstack/react-router";
import { AuthProvider } from "@/lib/auth/provider";
import { PreviewHostBridge } from "@/components/preview-host-bridge";
import { MeProvider } from "@/components/me";
import { Shell } from "@/components/shell";
import { PwaRegistration } from "@/components/pwa-registration";
import appCss from "../styles.css?url";

export const Route = createRootRoute({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { title: "ISSB Master" },
      {
        name: "description",
        content:
          "Free ISSB learning academy with email sign-in, reasoning practice, original knowledge lessons, study plans, courses and progress tracking.",
      },
      { name: "theme-color", content: "#0a101c" },
    ],
    links: [
      { rel: "icon", type: "image/svg+xml", href: "/favicon.svg" },
      { rel: "stylesheet", href: appCss },
      { rel: "manifest", href: "/__grok/manifest.webmanifest" },
      { rel: "apple-touch-icon", href: "/__grok/icon-180.png" },
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
    ],
  }),
  component: () => (
    <html lang="en" suppressHydrationWarning>
      <head>
        <HeadContent />
      </head>
      <body>
        <PwaRegistration />
        <PreviewHostBridge />
        <AuthProvider>
          <MeProvider>
            <Shell>
              <Outlet />
            </Shell>
          </MeProvider>
        </AuthProvider>
        <Scripts />
      </body>
    </html>
  ),
});
