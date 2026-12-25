import React, { useId } from "react";
import { BIVEK, JOSHI } from "./name";
import "./BrandLogo.css";

/* JB with the folds, scrolls and flame of a gilt toran, and "Bivek Joshi" in Ranjana
   Lipi. In one line for the navbar, or `stacked` where there is room. */

const PINK_LIGHT = "#f5406b";
const PINK_DARK = "#c4244c";
const GOLD_LIGHT = "#ffd766";
const GOLD = "#eea632";
const ORANGE = "#e3831f";
const EDGE = "#e9b260";
const CREAM = "#fff6ea";

/* ---------- The mark, drawn on x 65-838, y 90-880 ---------- */

const J_STEM =
  "M250 99C276 114 300 95 335 95H512V372C468 398 425 440 388 487V172C388 134 366 117 340 121C322 124 314 136 316 148C320 162 338 160 338 149C338 143 332 141 330 141C340 126 368 138 368 160C366 188 326 196 306 172C296 158 297 146 303 134C282 138 260 124 250 99Z";
const J_STEM_LIGHT = "M512 95C466 108 447 144 447 192V420C468 400 490 386 512 372Z";
const J_BOWL =
  "M512 487V660C512 790 410 878 290 878C165 878 70 780 70 650V603H130C155 605 170 625 172 662C174 622 214 606 219 568C222 542 200 528 184 536C176 542 180 552 190 552C198 552 200 546 198 542C206 560 176 576 159 552C146 524 168 504 188 508C172 480 194 474 198 450C206 482 250 500 250 552C250 574 240 588 230 598C262 590 292 614 281 646C277 660 270 666 263 669C270 642 250 624 226 628C200 634 190 652 190 672C196 722 238 758 290 758C350 758 386 715 388 655C390 590 440 530 512 487Z";
const J_BOWL_LIGHT =
  "M512 487V660C512 790 410 878 290 878C165 878 70 780 70 650V605C118 616 118 650 128 690C150 770 220 815 290 815C390 815 447 740 447 660V534C466 516 488 501 512 487Z";
const LEAF = "M570 290C590 360 565 400 520 435C460 480 410 520 384 607C375 530 400 480 450 440C510 395 565 370 570 290Z";
const LEAF_SHADE = "M570 290C590 360 565 400 520 435C460 480 410 520 384 607C392 530 430 488 480 450C545 402 575 366 570 290Z";
const B_TOP =
  "M545 95H625C720 95 792 170 792 270C792 366 726 448 625 448H552C582 420 598 385 598 332H620C652 332 672 305 672 272C672 240 652 215 620 215H545Z";
const B_TOP_SHADE =
  "M545 155H620C690 155 728 210 728 272C728 340 685 390 620 390H588C595 372 598 352 598 332H620C652 332 672 305 672 272C672 240 652 215 620 215H545Z";
const B_LOW =
  "M545 453H645C760 453 835 540 835 650C835 770 750 853 645 853H452C500 815 530 770 540 700C545 658 572 636 602 640C642 646 646 698 612 704C590 706 582 686 595 676C604 672 610 676 610 684C618 672 606 660 592 664C570 672 568 700 584 716C598 728 618 730 640 730C690 730 712 690 712 652C712 605 680 575 635 575H545Z";
const B_LOW_SHADE =
  "M545 515H640C725 515 770 580 770 652C770 735 715 790 640 790H508C526 762 536 734 540 700C545 658 572 636 602 640C642 646 646 698 612 704C590 706 582 686 595 676C604 672 610 676 610 684C618 672 606 660 592 664C570 672 568 700 584 716C598 728 618 730 640 730C690 730 712 690 712 652C712 605 680 575 635 575H545Z";

const Mark = ({ id }) => {
  const edge = { fill: "none", stroke: EDGE, strokeWidth: 7, strokeLinejoin: "round" };
  const fold = { stroke: GOLD_LIGHT, strokeWidth: 3.5, strokeLinejoin: "round" };
  return (
    <g>
      {[[J_STEM, J_STEM_LIGHT], [J_BOWL, J_BOWL_LIGHT]].map(([shape, light]) => (
        <g key={shape}>
          <path d={shape} fill={`url(#${id}-dark)`} />
          <path d={light} fill={`url(#${id}-pink)`} {...fold} />
          <path d={shape} {...edge} />
        </g>
      ))}
      {[[B_TOP, B_TOP_SHADE], [B_LOW, B_LOW_SHADE]].map(([shape, shade]) => (
        <g key={shape}>
          <path d={shape} fill={`url(#${id}-gold)`} />
          <path d={shade} fill={`url(#${id}-orange)`} {...fold} />
          <path d={shape} {...edge} />
        </g>
      ))}
      <path d={LEAF} fill={GOLD_LIGHT} />
      <path d={LEAF_SHADE} fill={GOLD} />
    </g>
  );
};

// Where two strokes of "jo" overlap: no line there
const JOIN = "M1213 125.500H1246V139.500H1238V149H1213Z";

// A fine gold line just inside the edge of every letter
const Word = ({ id, d, join }) => (
  <g>
    <clipPath id={id}>
      <path d={d} />
    </clipPath>
    <path d={d} fill={CREAM} />
    <g clipPath={`url(#${id})`} fill="none" strokeLinejoin="round">
      <path d={d} stroke={GOLD} strokeWidth="11" />
      <path d={d} stroke={CREAM} strokeWidth="7" />
    </g>
    {join && <path d={join} fill={CREAM} />}
  </g>
);

const BrandLogo = ({ stacked = false, className = "", ...props }) => {
  // Of its own: gradients of a hidden copy of the logo would not paint here
  const id = useId();
  const art = stacked ? (
    <>
      <Mark id={id} />
      <path d="M452 893L470 912L452 931L434 912ZM418 912L404 905L276 912L404 919ZM486 912L500 905L628 912L500 919Z" fill={GOLD} />
      <g transform="translate(-424.500 888) scale(1.2)">
        <Word id={`${id}-bivek`} d={BIVEK} />
      </g>
      <g transform="translate(-1150.300 1253) scale(1.2)">
        <Word id={`${id}-joshi`} d={JOSHI} join={JOIN} />
      </g>
    </>
  ) : (
    <>
      <g transform="translate(-14 -24) scale(0.46)">
        <Mark id={id} />
      </g>
      {/* Too small for the gold line */}
      <path d={BIVEK + JOSHI} fill={CREAM} />
    </>
  );

  return (
    <span className={`brand-logo ${className}`} {...props}>
      <svg viewBox={stacked ? "52 78 800 1604" : "0 0 1582 400"}>
        <defs>
          <linearGradient id={`${id}-pink`} x1="0" y1="0" x2="1" y2="1">
            <stop stopColor={PINK_LIGHT} />
            <stop offset="0.6" stopColor="#e93763" />
            <stop offset="1" stopColor="#ff5f86" />
          </linearGradient>
          <linearGradient id={`${id}-dark`} x1="0" y1="0" x2="1" y2="1">
            <stop stopColor="#e5355f" />
            <stop offset="1" stopColor={PINK_DARK} />
          </linearGradient>
          <linearGradient id={`${id}-gold`} x1="0" y1="0" x2="1" y2="0.6">
            <stop stopColor={GOLD} />
            <stop offset="0.75" stopColor={GOLD_LIGHT} />
            <stop offset="1" stopColor={GOLD} />
          </linearGradient>
          <linearGradient id={`${id}-orange`} x1="0" y1="0" x2="1" y2="0.4">
            <stop stopColor={ORANGE} />
            <stop offset="1" stopColor="#f0a031" />
          </linearGradient>
          {stacked && (
            <linearGradient id={`${id}-light`}>
              <stop stopColor="#fff" stopOpacity="0" />
              <stop offset="0.5" stopColor="#fff" stopOpacity="0.8" />
              <stop offset="1" stopColor="#fff" stopOpacity="0" />
            </linearGradient>
          )}
        </defs>
        {art}
        {/* A light passing over it, on the loader */}
        {stacked && (
          <>
            <mask id={`${id}-mask`} style={{ maskType: "alpha" }}>
              {art}
            </mask>
            <g mask={`url(#${id}-mask)`}>
              <rect className="brand-sweep" x="-360" y="78" width="360" height="1604" fill={`url(#${id}-light)`} />
            </g>
          </>
        )}
      </svg>
    </span>
  );
};

export default BrandLogo;
