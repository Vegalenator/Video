import React from "react";
import {
  useCurrentFrame,
  useVideoConfig,
  interpolate,
  Easing,
} from "remotion";

const terminalLines = [
  { prompt: "root@kali:~#", text: "nmap -sS -sV 192.168.1.0/24", delay: 0 },
  { prompt: "", text: "Starting Nmap 7.94 ( https://nmap.org )", delay: 30 },
  { prompt: "", text: "Scanning 256 hosts...", delay: 50 },
  { prompt: "", text: "Discovered open port 22/tcp on 192.168.1.105", delay: 70 },
  { prompt: "", text: "Discovered open port 80/tcp on 192.168.1.105", delay: 85 },
  { prompt: "", text: "Discovered open port 443/tcp on 192.168.1.105", delay: 95 },
  { prompt: "root@kali:~#", text: "ssh admin@192.168.1.105", delay: 120 },
  { prompt: "", text: "Connection established...", delay: 145 },
  { prompt: "", text: "Authentication successful.", delay: 165 },
  { prompt: "admin@target:~$", text: "sudo cat /etc/shadow", delay: 190 },
  { prompt: "", text: "[sudo] password for admin: ********", delay: 215 },
  { prompt: "", text: "Access granted. Retrieving data...", delay: 235 },
  { prompt: "admin@target:~$", text: "python3 exploit.py --target db", delay: 260 },
  { prompt: "", text: "[*] Initializing exploit framework...", delay: 285 },
  { prompt: "", text: "[*] Payload delivered successfully", delay: 305 },
  { prompt: "", text: "[+] ROOT ACCESS OBTAINED", delay: 325 },
];

const TypingText: React.FC<{
  text: string;
  startFrame: number;
  typingSpeed: number;
}> = ({ text, startFrame, typingSpeed }) => {
  const frame = useCurrentFrame();
  const relativeFrame = frame - startFrame;

  if (relativeFrame < 0) return null;

  const charsToShow = Math.floor(relativeFrame / typingSpeed);
  const displayText = text.slice(0, Math.min(charsToShow, text.length));

  return <span>{displayText}</span>;
};

const Cursor: React.FC<{ visible: boolean }> = ({ visible }) => {
  const frame = useCurrentFrame();
  const blink = Math.floor(frame / 8) % 2 === 0;

  if (!visible) return null;

  return (
    <span
      style={{
        backgroundColor: blink ? "#00ff00" : "transparent",
        width: "10px",
        height: "20px",
        display: "inline-block",
        marginLeft: "2px",
      }}
    >
      {" "}
    </span>
  );
};

const TerminalLine: React.FC<{
  prompt: string;
  text: string;
  startFrame: number;
  typingSpeed: number;
  isActive: boolean;
  isComplete: boolean;
}> = ({ prompt, text, startFrame, typingSpeed, isActive, isComplete }) => {
  const frame = useCurrentFrame();

  if (frame < startFrame) return null;

  const relativeFrame = frame - startFrame;
  const charsTyped = Math.floor(relativeFrame / typingSpeed);
  const lineComplete = charsTyped >= text.length;

  return (
    <div
      style={{
        fontFamily: "'Courier New', monospace",
        fontSize: "18px",
        lineHeight: "1.6",
        marginBottom: "4px",
        textShadow: "0 0 10px #00ff00, 0 0 20px #00ff00",
      }}
    >
      {prompt && (
        <span style={{ color: "#00ff00", fontWeight: "bold" }}>
          {prompt}{" "}
        </span>
      )}
      <TypingText text={text} startFrame={startFrame} typingSpeed={typingSpeed} />
      <Cursor visible={isActive && !lineComplete} />
    </div>
  );
};

const ScanLines: React.FC = () => {
  return (
    <div
      style={{
        position: "absolute",
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        background:
          "repeating-linear-gradient(0deg, rgba(0,0,0,0.15) 0px, rgba(0,0,0,0.15) 1px, transparent 1px, transparent 2px)",
        pointerEvents: "none",
        zIndex: 10,
      }}
    />
  );
};

const Flicker: React.FC = () => {
  const frame = useCurrentFrame();
  const flickerOpacity = interpolate(
    Math.sin(frame * 0.5) + Math.sin(frame * 0.3),
    [-2, 2],
    [0.97, 1],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );

  return (
    <div
      style={{
        position: "absolute",
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        backgroundColor: `rgba(0, 255, 0, ${(1 - flickerOpacity) * 0.05})`,
        pointerEvents: "none",
        zIndex: 5,
      }}
    />
  );
};

export const HackerTerminal: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const typingSpeed = 1.5;

  let currentLineIndex = 0;
  for (let i = 0; i < terminalLines.length; i++) {
    const line = terminalLines[i];
    const lineEndFrame = line.delay + line.text.length * typingSpeed + 10;
    if (frame >= line.delay && frame < lineEndFrame + 20) {
      currentLineIndex = i;
    } else if (frame >= lineEndFrame + 20) {
      currentLineIndex = i + 1;
    }
  }

  const bootSequence = frame < 30;
  const bootOpacity = interpolate(frame, [0, 30], [0, 1], {
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.cubic),
  });

  return (
    <div
      style={{
        flex: 1,
        backgroundColor: "#0a0a0a",
        width: "100%",
        height: "100%",
        position: "relative",
        overflow: "hidden",
      }}
    >
      <div
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          background:
            "radial-gradient(ellipse at center, #0a1a0a 0%, #000000 100%)",
        }}
      />

      <ScanLines />
      <Flicker />

      <div
        style={{
          position: "relative",
          zIndex: 1,
          padding: "40px",
          opacity: bootOpacity,
        }}
      >
        <div
          style={{
            color: "#00ff00",
            fontFamily: "'Courier New', monospace",
            fontSize: "14px",
            marginBottom: "20px",
            opacity: 0.7,
          }}
        >
          ╔══════════════════════════════════════════════════════════════════╗
          <br />
          ║ SYSTEM BREACH INITIATED - UNAUTHORIZED ACCESS SIMULATION ║
          <br />
          ╚══════════════════════════════════════════════════════════════════╝
        </div>

        {terminalLines.map((line, index) => (
          <TerminalLine
            key={index}
            prompt={line.prompt}
            text={line.text}
            startFrame={line.delay}
            typingSpeed={typingSpeed}
            isActive={index === currentLineIndex}
            isComplete={
              frame >= line.delay + line.text.length * typingSpeed
            }
          />
        ))}

        {frame > 325 && (
          <div
            style={{
              marginTop: "30px",
              padding: "20px",
              border: "2px solid #00ff00",
              backgroundColor: "rgba(0, 255, 0, 0.1)",
              fontFamily: "'Courier New', monospace",
              fontSize: "24px",
              color: "#00ff00",
              textAlign: "center",
              textShadow: "0 0 20px #00ff00, 0 0 40px #00ff00",
              animation: "pulse 1s infinite",
              opacity: interpolate(frame, [325, 345], [0, 1], {
                extrapolateRight: "clamp",
              }),
            }}
          >
            ██ SYSTEM COMPROMISED ██
          </div>
        )}
      </div>

      <div
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          boxShadow: "inset 0 0 150px rgba(0, 255, 0, 0.1)",
          pointerEvents: "none",
          zIndex: 20,
        }}
      />
    </div>
  );
};
