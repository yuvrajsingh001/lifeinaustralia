import {
  BadgeCheck,
  Briefcase,
  Car,
  GraduationCap,
  HeartPulse,
  House,
  Landmark,
  PlaneLanding,
  ReceiptText,
  type LucideIcon,
} from "lucide-react";
import type { TopicSlug } from "@/lib/types";

export const topicIcons: Record<TopicSlug, LucideIcon> = {
  visas: BadgeCheck,
  arriving: PlaneLanding,
  banking: Landmark,
  "tax-super": ReceiptText,
  jobs: Briefcase,
  housing: House,
  health: HeartPulse,
  study: GraduationCap,
  transport: Car,
};
