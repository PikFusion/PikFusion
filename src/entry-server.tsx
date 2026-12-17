import React from 'react';
import { PassThrough } from 'node:stream';
import { renderToPipeableStream } from 'react-dom/server';
import { StaticRouter } from 'react-router-dom/server';
import App from './App';
import { SITE_URL } from './data/site';
import { canonical, headHtml, pages } from './data/seo';

export { SITE_URL, canonical, headHtml, pages };

/** Renders a route to complete HTML, waiting for its lazily loaded page. */
export const render = (url: string) =>
  new Promise<string>((resolve, reject) => {
    const { pipe } = renderToPipeableStream(
      <React.StrictMode>
        <StaticRouter location={url}>
          <App />
        </StaticRouter>
      </React.StrictMode>,
      {
        // Keep everything in one piece so crawlers see plain HTML in document order.
        progressiveChunkSize: Number.MAX_SAFE_INTEGER,
        onAllReady() {
          const out = new PassThrough();
          const chunks: Buffer[] = [];
          out.on('data', (chunk: Buffer) => chunks.push(chunk));
          out.on('end', () => resolve(Buffer.concat(chunks).toString('utf8')));
          pipe(out);
        },
        onError: reject,
      },
    );
  });
