import { Helmet } from "react-helmet-async";

export const SITE_ORIGIN = "https://goacademix.com";

interface SeoProps {
  title: string;
  description: string;
  /** Path of the page itself, e.g. "/team". */
  path: string;
  type?: "website" | "article";
}

/** Page-specific search and share tags; pre-rendering copies them into each page's static HTML. */
export const Seo = ({ title, description, path, type = "website" }: SeoProps) => {
  const url = `${SITE_ORIGIN}${path}`;
  return (
    <Helmet>
      <title>{title}</title>
      <meta name="description" content={description} />
      <link rel="canonical" href={url} />
      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />
      <meta property="og:url" content={url} />
      <meta property="og:type" content={type} />
      <meta name="twitter:title" content={title} />
      <meta name="twitter:description" content={description} />
    </Helmet>
  );
};
