export interface PlotBox {
  top: number;
  height: number;
}

export interface ChartFrameInput {
  width: number;
  showChairs: boolean;
  subCollapsed: boolean[];
  extraMain?: number;
}

export interface ChartFrame {
  narrow: boolean;
  padLeft: number;
  padRight: number;
  hostHeight: number;
  turn: PlotBox;
  main: PlotBox;
  meeting: PlotBox;
  chair: PlotBox | null;
  subs: PlotBox[];
  sliderTop: number;
  sliderHeight: number;
  sliderBottom: number;
}

const LEGEND_BAND = 28;
const SLIDER_HEIGHT = 22;
const SLIDER_BOTTOM = 4;
const SLIDER_GAP = 8;

export function chartFrame(input: ChartFrameInput): ChartFrame {
  const narrow = input.width < 640;
  const mainHeight = (narrow ? 260 : 320) + Math.max(0, input.extraMain || 0);
  let top = LEGEND_BAND;
  const place = (height: number, gap: number): PlotBox => {
    const box = { top, height };
    top += height + gap;
    return box;
  };
  const turn = place(32, 4);
  const main = place(mainHeight, 22);
  const meeting = place(26, 4);
  const chair = input.showChairs ? place(22, 4) : null;
  const subs = input.subCollapsed.map((collapsed) => place(collapsed ? 18 : 120, 8));
  const trailing = subs.length ? 8 : 4;
  const contentBottom = top - trailing;
  const sliderTop = contentBottom + SLIDER_GAP;
  return {
    narrow,
    padLeft: narrow ? 44 : 64,
    padRight: narrow ? 12 : 72,
    hostHeight: sliderTop + SLIDER_HEIGHT + SLIDER_BOTTOM,
    turn,
    main,
    meeting,
    chair,
    subs,
    sliderTop,
    sliderHeight: SLIDER_HEIGHT,
    sliderBottom: SLIDER_BOTTOM,
  };
}
