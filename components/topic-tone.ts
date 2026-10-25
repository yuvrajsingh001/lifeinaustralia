import type { TopicSlug } from "@/lib/types";

/** Coloured surfaces for topic tiles. Text colour is set on the tile, including in dark mode. */
export const topicTones: Record<TopicSlug, { tile: string; icon: string }> = {
  visas: {
    tile: "bg-[oklch(0.93_0.045_168)] text-[oklch(0.24_0.04_168)] dark:bg-[oklch(0.32_0.05_168)] dark:text-[oklch(0.95_0.02_168)]",
    icon: "bg-[oklch(0.38_0.07_168)] text-white dark:bg-[oklch(0.82_0.06_168)] dark:text-[oklch(0.22_0.04_168)]",
  },
  arriving: {
    tile: "bg-[oklch(0.93_0.04_210)] text-[oklch(0.26_0.04_220)] dark:bg-[oklch(0.32_0.045_220)] dark:text-[oklch(0.95_0.02_210)]",
    icon: "bg-[oklch(0.42_0.08_230)] text-white dark:bg-[oklch(0.8_0.06_220)] dark:text-[oklch(0.22_0.04_230)]",
  },
  banking: {
    tile: "bg-[oklch(0.94_0.04_75)] text-[oklch(0.3_0.04_60)] dark:bg-[oklch(0.34_0.04_70)] dark:text-[oklch(0.96_0.02_80)]",
    icon: "bg-[oklch(0.48_0.09_55)] text-white dark:bg-[oklch(0.84_0.07_80)] dark:text-[oklch(0.28_0.04_55)]",
  },
  "tax-super": {
    tile: "bg-[oklch(0.93_0.04_125)] text-[oklch(0.28_0.04_130)] dark:bg-[oklch(0.32_0.04_130)] dark:text-[oklch(0.95_0.02_120)]",
    icon: "bg-[oklch(0.4_0.07_135)] text-white dark:bg-[oklch(0.82_0.07_125)] dark:text-[oklch(0.24_0.04_135)]",
  },
  jobs: {
    tile: "bg-[oklch(0.94_0.045_85)] text-[oklch(0.32_0.05_70)] dark:bg-[oklch(0.35_0.05_75)] dark:text-[oklch(0.97_0.02_85)]",
    icon: "bg-[oklch(0.52_0.11_65)] text-white dark:bg-[oklch(0.84_0.08_85)] dark:text-[oklch(0.3_0.05_65)]",
  },
  housing: {
    tile: "bg-[oklch(0.93_0.04_45)] text-[oklch(0.32_0.05_40)] dark:bg-[oklch(0.34_0.045_40)] dark:text-[oklch(0.96_0.02_50)]",
    icon: "bg-[oklch(0.48_0.1_40)] text-white dark:bg-[oklch(0.82_0.07_50)] dark:text-[oklch(0.28_0.05_40)]",
  },
  health: {
    tile: "bg-[oklch(0.93_0.04_185)] text-[oklch(0.26_0.04_190)] dark:bg-[oklch(0.32_0.04_190)] dark:text-[oklch(0.95_0.02_185)]",
    icon: "bg-[oklch(0.4_0.07_185)] text-white dark:bg-[oklch(0.8_0.06_185)] dark:text-[oklch(0.22_0.04_190)]",
  },
  study: {
    tile: "bg-[oklch(0.93_0.035_255)] text-[oklch(0.28_0.04_260)] dark:bg-[oklch(0.32_0.04_260)] dark:text-[oklch(0.95_0.02_255)]",
    icon: "bg-[oklch(0.42_0.08_262)] text-white dark:bg-[oklch(0.8_0.05_255)] dark:text-[oklch(0.24_0.04_262)]",
  },
  transport: {
    tile: "bg-[oklch(0.93_0.035_235)] text-[oklch(0.26_0.04_240)] dark:bg-[oklch(0.32_0.04_240)] dark:text-[oklch(0.95_0.02_230)]",
    icon: "bg-[oklch(0.4_0.08_240)] text-white dark:bg-[oklch(0.8_0.05_230)] dark:text-[oklch(0.22_0.04_240)]",
  },
};
