import { renderToString } from "react-dom/server";
import { StaticRouter } from "react-router-dom/server";
import { HelmetProvider, type HelmetServerState } from "react-helmet-async";
import { AppProviders, AppRoutes } from "./App";

export function render(url: string) {
  const helmetContext: { helmet?: HelmetServerState } = {};
  const html = renderToString(
    <HelmetProvider context={helmetContext}>
      <AppProviders>
        <StaticRouter location={url}>
          <AppRoutes />
        </StaticRouter>
      </AppProviders>
    </HelmetProvider>,
  );
  const helmet = helmetContext.helmet;
  return {
    html,
    head: {
      title: helmet?.title.toString() ?? "",
      meta: helmet?.meta.toString() ?? "",
      link: helmet?.link.toString() ?? "",
      script: helmet?.script.toString() ?? "",
    },
  };
}
