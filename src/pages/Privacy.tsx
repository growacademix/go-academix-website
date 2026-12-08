import { Helmet } from "react-helmet-async";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { privacyPolicy } from "@/data/privacyPolicy";

export default function Privacy() {
  return (
    <div className="min-h-screen flex flex-col">
      <Helmet>
        <title>Privacy Policy | GO ACADEMIX</title>
        <meta name="description" content="GO ACADEMIX Privacy Policy: how we collect, use, store, and share information across our website and services." />
        <link rel="canonical" href="https://goacademix.com/privacy" />
      </Helmet>
      <Header />
      <main className="flex-1 pt-32 pb-20">
        <article className="mx-auto max-w-3xl px-6 text-foreground">
          <h1 className="text-3xl sm:text-4xl font-semibold mb-6">GO ACADEMIX Privacy Policy</h1>
          <div className="border-b border-border pb-6 mb-8 text-sm text-muted-foreground space-y-1">
            <p>Effective Date: <time dateTime="2026-04-12">April 12, 2026</time></p>
            <p>Last Updated: <time dateTime="2026-04-12">April 12, 2026</time></p>
          </div>
          {privacyPolicy.split(/\n\n+/).map((block, index) => {
            if (block.startsWith("### ")) return <h3 key={index} className="text-lg font-semibold mt-6 mb-3">{block.slice(4)}</h3>;
            if (block.startsWith("## ")) return <h2 key={index} className="text-2xl font-semibold mt-10 mb-4">{block.slice(3)}</h2>;
            if (block.startsWith("- ")) return <ul key={index} className="list-disc pl-6 space-y-2 my-4 leading-relaxed">{block.split("\n").map((line, item) => <li key={item}>{line.slice(2)}</li>)}</ul>;
            if (block.endsWith("support@goacademix.com")) return <address key={index} className="not-italic leading-relaxed my-4">GO ACADEMIX LLC<br />334 St Francis<br />Wichita, KS 67202<br /><a className="text-primary underline underline-offset-4 break-words" href="mailto:support@goacademix.com">support@goacademix.com</a></address>;
            return <p key={index} className="leading-relaxed my-4">{block}</p>;
          })}
          <section aria-labelledby="website-privacy" className="border-t border-border mt-12 pt-8 leading-relaxed space-y-4">
            <h2 id="website-privacy" className="text-2xl font-semibold">Additional information for this marketing website</h2>
            <p>This website is at goacademix.com. The GO ACADEMIX application is separate, at app.goacademix.com. The policy above covers the Services as a whole; the information below describes tools used on this marketing website. School enrollment, student records, payments, and application sign-in take place in the separate application, not on this website.</p>
            <h3 className="text-lg font-semibold">Visitor analytics and hosting</h3>
            <p>Our website uses Lovable’s visitor analytics. It uses no cookies, stores nothing on your device, does not keep IP addresses, and does not identify visitors. It records pages visited, where visitors came from, country, browser, operating system and device type, time on page, page loading speed, errors, and clicks on buttons and links. Detailed data is kept for 90 days and daily summaries for a year.</p>
            <p>We record clicks and other actions for every visitor, unless your browser sends a Global Privacy Control signal.</p>
            <p>We count basic visit statistics for every visitor: pages visited, time on page, page speed and errors. This uses no cookies and doesn’t identify you.</p>
            <p>Lovable collects this data for us. <a href="https://lovable.dev/privacy" className="text-primary underline underline-offset-4">Lovable’s privacy policy</a> explains how it handles it.</p>
            <p>Our hosting provider sets one strictly necessary cookie. It makes sure every page you load comes from the same version of the site. It holds no information about you and expires within 7 days.</p>
            <h3 className="text-lg font-semibold">Google services</h3>
            <p>This website loads Google Tag Manager, which receives connection information such as your IP address and browser information when its script loads. Tags configured in the container may collect usage information and store cookies or other browser identifiers according to their settings. The container’s published tags and their storage and retention settings are managed separately from this website’s code.</p>
            <p>The demo booking page embeds Google Calendar. Loading the calendar sends connection information to Google and may use Google cookies or browser storage. If you book a demo, Google and GO ACADEMIX receive the name, email address, appointment details, and any other information you submit in the booking form. We also load fonts from Google Fonts, which sends your IP address and browser request information to Google when font files are requested. See <a href="https://policies.google.com/privacy" className="text-primary underline underline-offset-4">Google’s privacy policy</a> for its data practices.</p>
            <h3 className="text-lg font-semibold">Visitor identification (RB2B)</h3>
            <p>This website uses RB2B, a visitor identification service. RB2B places a script and cookies or similar identifiers in your browser and collects information such as your IP address, device and browser information, and the pages you view. For visitors in the United States, RB2B may match this information to professional profile data it holds or obtains from partners, such as your name, job title, company, business email address and LinkedIn profile, and share that profile with us. We use it to understand which organizations are interested in GO ACADEMIX and to follow up about our Services. RB2B processes this data under its own privacy policy.</p>
            <p>When you visit or log in to our website, cookies and similar technologies may be used by our online data partners or vendors to associate these activities with other personal information they or others have about you, including by association with your email. We (or service providers on our behalf) may then send communications and marketing to these email addresses. You may opt out of receiving this advertising by visiting <a className="text-primary underline underline-offset-4 break-words" href="https://app.retention.com/optout">https://app.retention.com/optout</a>.</p>
            <p>You can block or delete cookies in your browser settings, use <a className="text-primary underline underline-offset-4" href="https://app.retention.com/optout">RB2B’s opt-out</a>, or email <a className="text-primary underline underline-offset-4" href="mailto:support@goacademix.com">support@goacademix.com</a> to ask us to delete information we received about you and not contact you. Depending on where you live, you may have the right to opt out of this kind of sharing, and we honor Global Privacy Control signals as such a request where required by law.</p>
            <h3 className="text-lg font-semibold">Email and external links</h3>
            <p>If you contact us by email, we and our email provider receive your email address, message, and information you include so we can respond. Links to LinkedIn, news articles, and other third-party sites take you to services governed by their own privacy policies.</p>
          </section>
        </article>
      </main>
      <Footer />
    </div>
  );
}