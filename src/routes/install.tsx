import { createFileRoute, Link } from "@tanstack/react-router";
import { Apple, Download, Info, Smartphone, WifiOff } from "lucide-react";
import { Card, PageTitle } from "@/components/shell";

export const Route = createFileRoute("/install")({ component: InstallGuide });

function InstallGuide() {
  return (
    <div className="space-y-6">
      <PageTitle
        kicker="PHONE & TABLET SETUP"
        title="Install ISSB Master"
        lede="Add the academy to your Home Screen for an app-like experience. This installs the website as a Progressive Web App (PWA); it is not an APK or a Play Store download."
      />
      <div className="grid gap-4 md:grid-cols-2">
        <Card>
          <div className="flex items-center gap-3">
            <span className="rounded-xl bg-good/10 p-3 text-good"><Smartphone className="size-6" /></span>
            <div>
              <p className="eyebrow">ANDROID</p>
              <h2 className="font-display text-xl font-extrabold">Google Chrome</h2>
            </div>
          </div>
          <ol className="mt-5 list-decimal space-y-3 pl-5 text-sm leading-relaxed text-muted">
            <li>Open <strong className="text-fg">issb-master-academy.vercel.app</strong> directly in Chrome, not inside another app's browser.</li>
            <li>Tap the three-dot menu in the top corner.</li>
            <li>Choose <strong className="text-fg">Install app</strong>. If that option is not shown, choose <strong className="text-fg">Add to Home screen</strong> and follow the prompt.</li>
            <li>Confirm the installation. Open ISSB Master from your Home Screen.</li>
          </ol>
          <p className="mt-4 text-xs leading-relaxed text-muted">The exact label depends on the Chrome version and device. Keep Chrome updated and use the HTTPS website.</p>
        </Card>
        <Card>
          <div className="flex items-center gap-3">
            <span className="rounded-xl bg-primary/10 p-3 text-primary"><Apple className="size-6" /></span>
            <div>
              <p className="eyebrow">IPHONE & IPAD</p>
              <h2 className="font-display text-xl font-extrabold">Safari</h2>
            </div>
          </div>
          <ol className="mt-5 list-decimal space-y-3 pl-5 text-sm leading-relaxed text-muted">
            <li>Open the academy website in <strong className="text-fg">Safari</strong>.</li>
            <li>Tap the <strong className="text-fg">Share</strong> icon.</li>
            <li>Scroll and select <strong className="text-fg">Add to Home Screen</strong>.</li>
            <li>Keep the suggested name and tap <strong className="text-fg">Add</strong>.</li>
            <li>Open ISSB Master from the new Home Screen icon.</li>
          </ol>
          <p className="mt-4 text-xs leading-relaxed text-muted">Safari provides the most consistent Home Screen installation path on iPhone and iPad.</p>
        </Card>
      </div>
      <Card>
        <div className="flex items-start gap-3">
          <WifiOff className="mt-0.5 size-5 shrink-0 text-primary" />
          <div>
            <h2 className="font-display text-lg font-extrabold">Prepare selected pages for offline study</h2>
            <p className="mt-2 text-sm leading-relaxed text-muted">While connected to the internet, open the Study Assistant, Knowledge Atlas and Study Library once. Let each page finish loading. The app can then cache those pages and some static assets for later offline reading and local practice.</p>
            <p className="mt-2 text-sm leading-relaxed text-muted">Offline mode does not include account sync, sign-in, saved server progress, live news, new downloads or internet search. Reconnect for those features.</p>
            <Link to="/offline-study" className="btn-primary mt-4">Open offline Study Assistant</Link>
          </div>
        </div>
      </Card>
      <Card className="border-warn/30">
        <div className="flex items-start gap-3">
          <Info className="mt-0.5 size-5 shrink-0 text-warn" />
          <div>
            <h2 className="font-display text-base font-extrabold">Important installation notes</h2>
            <p className="mt-2 text-sm leading-relaxed text-muted">This is a browser-installed PWA, not a separately signed Android APK or native iOS app. Installation availability and labels vary by browser, operating system and device. If you cannot see an install option, open the site in the browser listed above and reload it while online.</p>
            <p className="mt-2 text-sm leading-relaxed text-muted">Do not download an unofficial APK from third-party websites. Use the official HTTPS academy address.</p>
          </div>
        </div>
      </Card>
    </div>
  );
}
