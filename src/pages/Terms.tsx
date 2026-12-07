import { Helmet } from "react-helmet-async";
import { Link } from "react-router-dom";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { termsOfUse } from "@/data/termsOfUse";

export default function Terms() {
  return (
    <div className="min-h-screen flex flex-col">
      <Helmet>
        <title>Terms of Use | GO ACADEMIX</title>
        <meta name="description" content="GO ACADEMIX Terms of Use governing access to our platform, website, software, and related services." />
        <link rel="canonical" href="https://goacademix.com/terms" />
      </Helmet>
      <Header />
      <main className="flex-1 pt-32 pb-20">
        <article className="mx-auto max-w-3xl px-6 text-foreground break-words">
          <h1 className="text-3xl sm:text-4xl font-semibold mb-6">GO ACADEMIX Terms of Use</h1>
          <div className="border-b border-border pb-6 mb-8 text-sm text-muted-foreground space-y-1">
            <p>Effective Date: <time dateTime="2026-04-12">April 12, 2026</time></p>
            <p>Last Updated: <time dateTime="2026-04-12">April 12, 2026</time></p>
          </div>
          {termsOfUse.split(/\n\n+/).map((block, index) => {
            if (block.startsWith("## ")) return <h2 key={index} className="text-2xl font-semibold mt-10 mb-4">{block.slice(3)}</h2>;
            if (block.startsWith("- ")) return <ul key={index} className="list-disc pl-6 space-y-2 my-4 leading-relaxed">{block.split("\n").map((line, item) => <li key={item}>{line.slice(2)}</li>)}</ul>;
            if (block.endsWith("support@goacademix.com")) return <address key={index} className="not-italic leading-relaxed my-4">GO ACADEMIX LLC<br />334 St Francis<br />Wichita, KS 67202<br /><a className="text-primary underline underline-offset-4" href="mailto:support@goacademix.com">support@goacademix.com</a></address>;
            return <p key={index} className="leading-relaxed my-4">{block.split("Privacy Policy").map((part, occurrence) => <span key={occurrence}>{occurrence > 0 && <Link to="/privacy" className="text-primary underline underline-offset-4">Privacy Policy</Link>}{part}</span>)}</p>;
          })}
        </article>
      </main>
      <Footer />
    </div>
  );
}