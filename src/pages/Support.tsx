import { useEffect, useState } from "react";
import { LifeBuoy } from "lucide-react";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { Seo } from "@/components/Seo";

const SUPPORT_FORM_URL = "https://pacific-pajama-f83.notion.site/ebd//431cad49845c81838623f8da937e4b49";

const Support = () => {
  // Heights fit the whole Notion form (it cannot report its own height): about 1560px wide-screen, up to 2020px on the narrowest phones.
  // The form is added after the page loads: the cookie banner swaps blocked iframes, which must not happen to pre-rendered markup.
  const [showForm, setShowForm] = useState(false);
  useEffect(() => setShowForm(true), []);

  return (
    <div className="min-h-screen flex flex-col">
      <Seo
        title="Customer Support | GO ACADEMIX"
        description="Need help with GO ACADEMIX? Send our support team a request and we will get back to you by email."
        path="/support"
      />
      <Header />
      <main className="flex-1 pt-28 pb-12">
        <div className="container mx-auto px-4 sm:px-6">
          <div className="max-w-3xl mx-auto text-center mb-6">
            <span className="pill-badge mb-4">
              <LifeBuoy className="w-3.5 h-3.5" />
              Customer support
            </span>
            <h1 className="heading-xxl text-3xl lg:text-4xl mt-3 mb-3">How can we help?</h1>
            <p className="text-base text-muted-foreground max-w-2xl mx-auto">
              Tell us what you need help with and our team will get back to you.
            </p>
          </div>

          <div className="max-w-3xl mx-auto">
            <div className="rounded-2xl border border-border bg-card p-1.5 sm:p-2 shadow-sm overflow-hidden">
              <div className="w-full rounded-xl h-[2100px] sm:h-[1700px]">
                {showForm && (
                  <iframe
                    src={SUPPORT_FORM_URL}
                    title="GO ACADEMIX customer support request form"
                    className="w-full h-full border-0 rounded-xl"
                    frameBorder={0}
                    allowFullScreen
                  />
                )}
              </div>
            </div>

            <p className="text-center text-sm text-muted-foreground mt-6">
              Prefer email? Reach us at{" "}
              <a href="mailto:support@goacademix.com" className="font-medium text-primary hover:underline">
                support@goacademix.com
              </a>
              .
            </p>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default Support;
