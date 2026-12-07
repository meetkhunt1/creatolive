import Link from "next/link";
import SiteShell from "@/components/layout/SiteShell";

export default function NotFound() {
  return (
    <SiteShell>
      <section className="container" style={{ padding: "120px 0", textAlign: "center" }}>
        <h1 className="block-title">Page not found</h1>
        <p style={{ margin: "16px 0 28px" }}>
          The page you are looking for doesn&rsquo;t exist or has moved.
        </p>
        <Link className="btn btn--outline" href="/">
          Back to home
        </Link>
      </section>
    </SiteShell>
  );
}
