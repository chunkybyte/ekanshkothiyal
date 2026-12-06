import type { CSSProperties } from "react";

function Layer({ children }: { children: React.ReactNode }) {
  return (
    <div
      aria-hidden="true"
      style={{
        position: "absolute",
        inset: 0,
        overflow: "hidden",
        pointerEvents: "none",
        zIndex: 0,
      }}
    >
      {children}
    </div>
  );
}

function Parallax({
  speed,
  position,
  children,
}: {
  speed: number;
  position: CSSProperties;
  children: React.ReactNode;
}) {
  return (
    <div
      data-parallax="1"
      data-speed={speed}
      style={{ position: "absolute", willChange: "transform", ...position }}
    >
      {children}
    </div>
  );
}

function CircleOutline({
  size,
  color,
  anim,
  duration,
}: {
  size: string;
  color: string;
  anim: string;
  duration: string;
}) {
  return (
    <div
      data-float="1"
      style={{
        width: size,
        height: size,
        borderRadius: "50%",
        border: `1px solid ${color}`,
        animation: `${anim} ${duration} ease-in-out infinite alternate`,
      }}
    />
  );
}

function CircleFill({
  size,
  color,
  anim,
  duration,
}: {
  size: string;
  color: string;
  anim: string;
  duration: string;
}) {
  return (
    <div
      data-float="1"
      style={{
        width: size,
        height: size,
        borderRadius: "50%",
        background: color,
        animation: `${anim} ${duration} ease-in-out infinite alternate`,
      }}
    />
  );
}

function TriangleOutline({
  color,
  anim,
  duration,
}: {
  color: string;
  anim: string;
  duration: string;
}) {
  return (
    <svg
      data-float="1"
      width="104"
      height="92"
      style={{
        overflow: "visible",
        display: "block",
        animation: `${anim} ${duration} ease-in-out infinite alternate`,
      }}
    >
      <polygon points="52,6 98,86 6,86" fill="none" stroke={color} strokeWidth="1" />
    </svg>
  );
}

function TetrahedronFace({ rotateY }: { rotateY: number }) {
  return (
    <div
      style={{
        position: "absolute",
        left: 0,
        bottom: 0,
        width: 128,
        height: 111,
        transformOrigin: "center bottom",
        transform: `rotateY(${rotateY}deg) translateZ(34px) rotateX(-34deg)`,
      }}
    >
      <svg width="128" height="111" style={{ overflow: "visible", display: "block" }}>
        <polygon
          points="64,3 124,107 4,107"
          fill="rgba(188,90,51,0.05)"
          stroke="rgba(188,90,51,0.46)"
          strokeWidth="1"
        />
      </svg>
    </div>
  );
}

function Tetrahedron() {
  return (
    <div style={{ perspective: 620, width: 128, height: 120 }}>
      <div
        data-tilt="22"
        data-basetilt="-18"
        style={{
          position: "relative",
          width: 128,
          height: 120,
          transformStyle: "preserve-3d",
        }}
      >
        <div
          data-float="1"
          style={{
            position: "absolute",
            left: 0,
            bottom: 0,
            width: 128,
            height: 111,
            transformStyle: "preserve-3d",
            animation: "revolveY 22s linear infinite",
          }}
        >
          <TetrahedronFace rotateY={0} />
          <TetrahedronFace rotateY={120} />
          <TetrahedronFace rotateY={240} />
        </div>
      </div>
    </div>
  );
}

export function PremiseShapes() {
  return (
    <Layer>
      <Parallax speed={0.06} position={{ top: "6%", left: "-4%" }}>
        <CircleOutline size="clamp(220px,30vw,360px)" color="rgba(35,38,43,0.10)" anim="floatA" duration="9s" />
      </Parallax>
      <Parallax speed={0.13} position={{ top: "13%", right: "6%" }}>
        <CircleFill size="clamp(120px,16vw,200px)" color="rgba(188,90,51,0.10)" anim="floatB" duration="12s" />
      </Parallax>
      <Parallax speed={-0.09} position={{ bottom: "16%", left: "12%" }}>
        <CircleOutline size="92px" color="rgba(188,90,51,0.40)" anim="floatC" duration="9s" />
      </Parallax>
      <Parallax speed={0.22} position={{ top: "34%", left: "40%" }}>
        <div
          data-float="1"
          style={{
            width: 16,
            height: 16,
            borderRadius: "50%",
            background: "rgba(35,38,43,0.22)",
            animation: "floatD 7s ease-in-out infinite alternate",
          }}
        />
      </Parallax>
      <Parallax speed={-0.1} position={{ bottom: "19%", right: "15%" }}>
        <Tetrahedron />
      </Parallax>
    </Layer>
  );
}

export function CredentialsShapes() {
  return (
    <Layer>
      <Parallax speed={0.06} position={{ top: "8%", right: "5%" }}>
        <CircleOutline size="clamp(160px,20vw,240px)" color="rgba(236,227,210,0.16)" anim="floatA" duration="11s" />
      </Parallax>
      <Parallax speed={-0.07} position={{ bottom: "12%", left: "4%" }}>
        <CircleFill size="clamp(90px,12vw,130px)" color="rgba(188,90,51,0.16)" anim="floatC" duration="9s" />
      </Parallax>
    </Layer>
  );
}

export function ManifestoShapes() {
  return (
    <Layer>
      <Parallax speed={0.08} position={{ top: "12%", left: "4%" }}>
        <CircleOutline size="clamp(140px,18vw,210px)" color="rgba(35,38,43,0.09)" anim="floatB" duration="12s" />
      </Parallax>
      <Parallax speed={-0.06} position={{ bottom: "14%", right: "6%" }}>
        <TriangleOutline color="rgba(188,90,51,0.40)" anim="floatA" duration="12s" />
      </Parallax>
    </Layer>
  );
}

export function MethodShapes() {
  return (
    <Layer>
      <Parallax speed={0.07} position={{ top: "14%", right: "7%" }}>
        <CircleFill size="clamp(120px,15vw,170px)" color="rgba(188,90,51,0.09)" anim="floatC" duration="10s" />
      </Parallax>
      <Parallax speed={-0.05} position={{ bottom: "18%", left: "5%" }}>
        <CircleOutline size="78px" color="rgba(35,38,43,0.12)" anim="floatD" duration="8s" />
      </Parallax>
    </Layer>
  );
}

export function WorkShapes() {
  return (
    <Layer>
      <Parallax speed={0.06} position={{ top: "7%", right: "4%" }}>
        <CircleOutline size="110px" color="rgba(188,90,51,0.34)" anim="floatB" duration="11s" />
      </Parallax>
      <Parallax speed={0.04} position={{ bottom: "-6%", left: "-3%" }}>
        <CircleOutline size="clamp(180px,24vw,280px)" color="rgba(35,38,43,0.08)" anim="floatA" duration="13s" />
      </Parallax>
    </Layer>
  );
}

export function AiShapes() {
  return (
    <Layer>
      <Parallax speed={0.07} position={{ top: "14%", left: "6%" }}>
        <CircleOutline size="clamp(110px,14vw,170px)" color="rgba(236,227,210,0.18)" anim="floatB" duration="12s" />
      </Parallax>
      <Parallax speed={-0.05} position={{ bottom: "10%", right: "8%" }}>
        <TriangleOutline color="rgba(236,227,210,0.26)" anim="floatC" duration="11s" />
      </Parallax>
    </Layer>
  );
}

export function AboutShapes() {
  return (
    <Layer>
      <Parallax speed={0.08} position={{ top: "10%", right: "6%" }}>
        <CircleOutline size="clamp(150px,20vw,230px)" color="rgba(35,38,43,0.09)" anim="floatA" duration="12s" />
      </Parallax>
      <Parallax speed={-0.06} position={{ bottom: "16%", left: "8%" }}>
        <div
          data-float="1"
          style={{
            width: 18,
            height: 18,
            borderRadius: "50%",
            background: "rgba(188,90,51,0.30)",
            animation: "floatD 7s ease-in-out infinite alternate",
          }}
        />
      </Parallax>
    </Layer>
  );
}

export function ContactShapes() {
  return (
    <Layer>
      <Parallax speed={0.06} position={{ top: "-10%", right: "6%" }}>
        <CircleOutline size="clamp(180px,24vw,300px)" color="rgba(236,227,210,0.14)" anim="floatA" duration="13s" />
      </Parallax>
      <Parallax speed={-0.05} position={{ bottom: "14%", left: "5%" }}>
        <CircleFill size="84px" color="rgba(188,90,51,0.16)" anim="floatC" duration="10s" />
      </Parallax>
    </Layer>
  );
}
