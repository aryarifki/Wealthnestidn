import React from "react";
import { continueRender, delayRender, staticFile } from "remotion";

const FONT_CSS = `
@font-face { font-family: 'Jakarta'; src: url('${staticFile("fonts/jakarta-700.woff2")}') format('woff2'); font-weight: 700; }
@font-face { font-family: 'Jakarta'; src: url('${staticFile("fonts/jakarta-800.woff2")}') format('woff2'); font-weight: 800; }
@font-face { font-family: 'Archivo Black'; src: url('${staticFile("fonts/archivo-black.woff2")}') format('woff2'); font-weight: 400; }
@font-face { font-family: 'Anton'; src: url('${staticFile("fonts/anton.woff2")}') format('woff2'); font-weight: 400; }
@font-face { font-family: 'Playfair'; src: url('${staticFile("fonts/playfair-700.woff2")}') format('woff2'); font-weight: 700; font-style: normal; }
@font-face { font-family: 'Playfair'; src: url('${staticFile("fonts/playfair-800.woff2")}') format('woff2'); font-weight: 800; font-style: normal; }
@font-face { font-family: 'Playfair'; src: url('${staticFile("fonts/playfair-700i.woff2")}') format('woff2'); font-weight: 700; font-style: italic; }
@font-face { font-family: 'Grotesk'; src: url('${staticFile("fonts/grotesk-500.woff2")}') format('woff2'); font-weight: 500; }
@font-face { font-family: 'Grotesk'; src: url('${staticFile("fonts/grotesk-700.woff2")}') format('woff2'); font-weight: 700; }
@font-face { font-family: 'Baloo'; src: url('${staticFile("fonts/baloo-800.woff2")}') format('woff2'); font-weight: 700; }
@font-face { font-family: 'Baloo'; src: url('${staticFile("fonts/baloo-800.woff2")}') format('woff2'); font-weight: 800; }
`;

export const FontStyles: React.FC = () => React.createElement("style", null, FONT_CSS);

/** Tahan render sampai font lokal siap, supaya still/frame tidak jatuh ke font cadangan. */
export const useFontsReady = (specs: string[]) => {
  const [handle] = React.useState(() => delayRender("memuat font"));
  React.useEffect(() => {
    let done = false;
    Promise.all(specs.map((s) => document.fonts.load(s)))
      .then(() => {
        if (!done) {
          done = true;
          continueRender(handle);
        }
      })
      .catch(() => {
        if (!done) {
          done = true;
          continueRender(handle);
        }
      });
    const to = setTimeout(() => {
      if (!done) {
        done = true;
        continueRender(handle);
      }
    }, 4000);
    return () => clearTimeout(to);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
};
