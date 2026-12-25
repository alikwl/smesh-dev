import { continueRender, delayRender, staticFile } from "remotion";
import { useEffect, useState } from "react";

let loaded = false;

export const FontLoader: React.FC = () => {
  const [handle] = useState(() => (loaded ? null : delayRender("fonts")));
  useEffect(() => {
    if (loaded || handle === null) return;
    const faces = [
      new FontFace("Plus Jakarta Sans", `url(${staticFile("fonts/PlusJakartaSans-VariableFont_wght.ttf")})`, { weight: "400 800" }),
      new FontFace("Playfair Display", `url(${staticFile("fonts/PlayfairDisplay-VariableFont_wght.ttf")})`, { weight: "600 700" }),
      new FontFace("Playfair Display", `url(${staticFile("fonts/PlayfairDisplay-Italic-VariableFont_wght.ttf")})`, { weight: "600 700", style: "italic" }),
      new FontFace("JetBrains Mono", `url(${staticFile("fonts/JetBrainsMono-VariableFont_wght.ttf")})`, { weight: "400 700" }),
    ];
    Promise.all(faces.map((face) => face.load()))
      .then((ready) => {
        ready.forEach((face) => document.fonts.add(face));
        loaded = true;
        continueRender(handle);
      })
      .catch(() => continueRender(handle));
  }, [handle]);
  return null;
};
