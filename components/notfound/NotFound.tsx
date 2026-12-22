import Button from "@/components/Button";
import SplitText from "@/components/SplitText";
import "./notfound.css";

/** 404 screen: full-viewport centred block (used by app/not-found.tsx). */
export default function NotFound() {
  return (
    <section className="nf">
      <div className="nf-inner">
        <SplitText as="h1" className="h1 nf-title" text="404" immediate />
        <h3 className="nf-h3">Page Not Found</h3>
        <p className="p-lg nf-text">The page you are looking for doesn&apos;t exist or has been moved</p>
        <div className="nf-btn">
          <Button label="BACK TO HOME" href="/" />
        </div>
      </div>
    </section>
  );
}
