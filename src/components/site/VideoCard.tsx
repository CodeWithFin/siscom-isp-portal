"use client";

/* eslint-disable @next/next/no-img-element */
import { useState } from "react";

/** Poster with a play button; the video loads and plays in place. */
export function VideoCard({
  src,
  poster,
  alt,
  kicker,
  caption,
  playLabel,
  tall = false,
  external = false,
}: {
  src: string;
  poster: string;
  alt: string;
  kicker: string;
  caption: string;
  playLabel: string;
  tall?: boolean;
  external?: boolean;
}) {
  const [state, setState] = useState<"idle" | "playing" | "failed">("idle");

  return (
    <div className={`media${tall ? " tall" : ""}`}>
      <img src={poster} alt={alt} loading="lazy" />
      {state === "idle" ? (
        <>
          <button className="play" type="button" aria-label={playLabel} onClick={() => setState("playing")}>
            <i />
          </button>
          <div className="cap">
            <small>{kicker}</small>
            <b>{caption}</b>
          </div>
        </>
      ) : null}
      {state === "playing" ? (
        <video src={src} controls autoPlay playsInline onError={() => setState("failed")} />
      ) : null}
      {state === "failed" ? (
        <div className="alt">
          {external ? (
            <>
              <b>This video plays on siscom.tech</b>
              <a href={src} target="_blank" rel="noopener noreferrer">
                Watch the video ↗
              </a>
            </>
          ) : (
            <b>The video could not load. Try again later.</b>
          )}
        </div>
      ) : null}
    </div>
  );
}
