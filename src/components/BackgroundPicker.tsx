import { useEffect, useState } from "react";
import { Box, ButtonBase, Tooltip } from "@mui/material";

type BgKey = "bg1" | "bg2" | "bg3";
const STORAGE_KEY = "bgChoice";


const PREVIEWS: Record<BgKey, string> = {
  bg1: "url('/Grad_13.png')",
  bg2: "url('/Grad_07.png')",
  bg3: "url('/Grad_15.png')",
};


export const BACKGROUNDS: Record<BgKey, string> = {
  bg1: "url('/Grad_13.png')",
  bg2: "url('/Grad_07.png')",
  bg3: "url('/Grad_15.png')",
};

export default function BackgroundPicker() {
  const [selected, setSelected] = useState<BgKey>("bg1");

  useEffect(() => {
    const saved = localStorage.getItem(STORAGE_KEY) as BgKey | null;
    const key: BgKey = saved && BACKGROUNDS[saved] ? saved : "bg1";
    setSelected(key);
    applyBackground(key);
  }, []);

 
  const applyBackground = (key: BgKey) => {
    const bg = BACKGROUNDS[key];
    const common = `${bg} no-repeat fixed center / cover`;
    document.documentElement.style.background = common; 
    document.body.style.background = common;            
  };

  const handlePick = (key: BgKey) => {
    setSelected(key);
    applyBackground(key);
    localStorage.setItem(STORAGE_KEY, key);
  };

  return (
    <Box
      sx={{
        position: { xs: "static", md: "fixed" },
        top: { md: 20 },
        right: { md: 20 },
        mt: { xs: 2, md: 0 },
        display: "flex",
        gap: 1,
        justifyContent: { xs: "flex-end", md: "initial" },
        mb: { xs: 2, md: 0 },
        zIndex: 1300,
      }}
    >
      {(["bg1", "bg2", "bg3"] as const).map((key) => (
        <Tooltip key={key} title={`Background: ${key.toUpperCase()}`}>
          <ButtonBase
            aria-label={`Pick background ${key}`}
            onClick={() => handlePick(key)}
            sx={{
              width: { xs: 36, md: 44 },
              height: { xs: 36, md: 44 },
              borderRadius: 2,
              overflow: "hidden",
              outline:
                selected === key
                  ? "2px solid rgba(0,0,0,0.5)"
                  : "2px solid transparent",
              boxShadow:
                selected === key
                  ? "0 6px 20px rgba(0,0,0,0.25)"
                  : "0 4px 14px rgba(0,0,0,0.18)",
              backgroundImage: PREVIEWS[key],
              backgroundSize: "cover",
              backgroundPosition: "center",
              backgroundRepeat: "no-repeat",
              transition:
                "transform .15s ease, box-shadow .15s ease, outline-color .15s ease",
              "&:hover": {
                transform: "translateY(-1px)",
                boxShadow: "0 8px 24px rgba(0,0,0,0.25)",
              },
              "&:focus-visible": {
                outline: "3px solid rgba(0,0,0,0.45)",
              },
            }}
          />
        </Tooltip>
      ))}
    </Box>
  );
}

