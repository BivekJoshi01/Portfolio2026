import React from "react";
import { createPortal } from "react-dom";
import { useTranslation } from "react-i18next";
import { Volume2, VolumeX } from "lucide-react";
import { DrumHead } from "./Instruments";

/* Music on/off, in the corner of every section. While the browser still holds
   the sound back it says how to start it. */
const SoundToggle = ({ track, isPlaying, waiting, onToggle }) => {
  const { t } = useTranslation();
  const Icon = isPlaying ? Volume2 : VolumeX;

  return createPortal(
    <button
      type="button"
      className="baja-toggle"
      style={{ "--cloth": track.cloth }}
      onClick={onToggle}
      aria-label={`${isPlaying ? t("music_pause") : t("music_play")}: ${track.title}`}
      data-playing={isPlaying || undefined}
      data-waiting={waiting || undefined}
      data-music-control
    >
      <span className="baja-drum">
        <DrumHead />
      </span>
      <span className="baja-toggle-label">
        {waiting ? t("music_tap_to_start") : track.title}
      </span>
      <Icon size={16} aria-hidden />
    </button>,
    document.body
  );
};

export default SoundToggle;
