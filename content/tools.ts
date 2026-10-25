import type { TopicSlug } from "@/lib/types";

export type CommunityTool = { id:string; title:string; description:string; href:string; provider:string; kind:"official"|"planner"|"calculator"; topics:readonly TopicSlug[] };
export const communityTools: readonly CommunityTool[] = [
  {id:"minimum-pay",title:"Find your minimum pay",description:"Use Fair Work’s Pay and Conditions Tool to check award rates, penalties and allowances.",href:"https://calculate.fairwork.gov.au/",provider:"Fair Work Ombudsman",kind:"official",topics:["jobs","tax-super"]},
  {id:"visa-conditions",title:"Check your visa work rights",description:"Open VEVO to check the conditions attached to your current visa.",href:"https://immi.homeaffairs.gov.au/visas/already-have-a-visa/check-visa-details-and-conditions/check-conditions-online",provider:"Department of Home Affairs",kind:"official",topics:["visas","jobs","arriving"]},
  {id:"work-hours",title:"Plan a fortnight of work",description:"Add hours across 14 days and compare the total with a limit you enter.",href:"/tools/work-hours",provider:"Life in Australia",kind:"planner",topics:["jobs","visas","study"]},
  {id:"gross-pay",title:"Estimate your gross pay",description:"Multiply your hourly rate by paid hours to estimate pay before tax and deductions.",href:"/tools/pay-estimator",provider:"Life in Australia",kind:"calculator",topics:["jobs","tax-super"]},
];
