import { AbsoluteFill, Composition, spring, useCurrentFrame, useVideoConfig } from "remotion";
import "@fontsource/inter/800.css";

const fontFamily = "Inter";

// Composición de prueba: verifica que el render vertical 9:16 funciona.
export const MyComposition = () => {
  return (
    <Composition
      id="PruebaInstalacion"
      component={PruebaInstalacion}
      durationInFrames={60}
      fps={30}
      width={1080}
      height={1920}
    />
  );
};

export const PruebaInstalacion: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const s = spring({ frame, fps, config: { damping: 14, stiffness: 120 } });
  return (
    <AbsoluteFill style={{ background: "radial-gradient(circle at 30% 20%, #1f3a5f, #0b0f19)", justifyContent: "center", alignItems: "center" }}>
      <div style={{ fontFamily, fontWeight: 800, fontSize: 120, color: "white", opacity: s, transform: `translateY(${(1 - s) * 80}px) scale(${0.9 + s * 0.1})` }}>
        Remotion OK
      </div>
    </AbsoluteFill>
  );
};
