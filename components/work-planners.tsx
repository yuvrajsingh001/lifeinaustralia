"use client";
import Link from "next/link";
import { useState } from "react";
import { grossPay, sumHours, validHours } from "@/lib/work-tools";
const days=["Monday","Tuesday","Wednesday","Thursday","Friday","Saturday","Sunday"];

export function WorkHoursPlanner() {
  const [hours,setHours]=useState<string[]>(Array(14).fill(""));
  const [limit,setLimit]=useState("");
  const weekOne=sumHours(hours.slice(0,7).map(validHours));
  const weekTwo=sumHours(hours.slice(7).map(validHours));
  const total=sumHours([weekOne,weekTwo]);
  const limitValue=Number(limit);
  const hasLimit=limit.trim()!==""&&Number.isFinite(limitValue)&&limitValue>0&&limitValue<=336;
  const difference=Math.round((limitValue-total)*100)/100;
  return <div className="work-tool"><div className="tool-input-heading"><h2>Your planned hours</h2><button type="button" onClick={()=>{setHours(Array(14).fill(""));setLimit("");}}>Reset planner</button></div><div className="planner-weeks">{[0,1].map(week=><fieldset key={week}><legend>Week {week+1}</legend>{days.map((day,index)=>{const position=week*7+index;return <label key={day}><span>{day}</span><span className="hours-input"><input aria-label={`Week ${week+1} ${day} hours`} type="number" min="0" max="24" step="0.25" inputMode="decimal" placeholder="0" value={hours[position]} onChange={event=>{const next=event.target.value;if(next!==""&&(!Number.isFinite(Number(next))||Number(next)<0||Number(next)>24))return;setHours(values=>values.map((value,i)=>i===position?next:value));}}/><span>hrs</span></span></label>;})}</fieldset>)}</div><div className="tool-result" aria-live="polite"><span>Planned total for these 14 days</span><strong>{total} hours</strong><p>Week 1: {weekOne} hours · Week 2: {weekTwo} hours</p></div><label className="limit-label" htmlFor="work-limit">Optional: your confirmed fortnight limit</label><div className="limit-input"><input id="work-limit" type="number" min="1" max="336" step="0.25" inputMode="decimal" placeholder="Enter the limit from your conditions" value={limit} onChange={event=>setLimit(event.target.value)}/><span>hours</span></div>{hasLimit?<p className={difference<0?"tool-comparison tool-over":"tool-comparison"} aria-live="polite">{difference<0?`Your planned total is ${Math.abs(difference)} hours more than the comparison figure you entered. This is an arithmetic comparison, not a visa compliance assessment.`:`Your planned total is ${difference} hours less than the comparison figure you entered. This is an arithmetic comparison, not a visa compliance assessment.`}</p>:null}<p className="tool-context">This adds the hours you enter. It does not check your visa, select the applicable fortnight, or account for overlapping fortnights. Check VEVO and the official conditions before relying on a work schedule.</p><p className="tool-context">General information only. <Link href="/disclaimer" className="text-primary underline underline-offset-4">Read the disclaimer</Link>.</p></div>;
}

export function PayEstimator() {
  const [rate,setRate]=useState("");
  const [hours,setHours]=useState("");
  const hourly=Number(rate), paidHours=Number(hours);
  const valid=rate.trim()!==""&&hours.trim()!==""&&Number.isFinite(hourly)&&Number.isFinite(paidHours)&&hourly>=0&&hourly<=10000&&paidHours>=0&&paidHours<=168;
  const format=(value:number)=>new Intl.NumberFormat("en-AU",{style:"currency",currency:"AUD"}).format(value);
  return <div className="work-tool"><h2>Your paid hours and rate</h2><div className="pay-inputs"><label htmlFor="hourly-rate">Hourly rate (AUD)<input id="hourly-rate" type="number" min="0" max="10000" step="0.01" inputMode="decimal" placeholder="e.g. 30.00" value={rate} onChange={event=>setRate(event.target.value)}/></label><label htmlFor="paid-hours">Paid hours in one week<input id="paid-hours" type="number" min="0" max="168" step="0.25" inputMode="decimal" placeholder="e.g. 20" value={hours} onChange={event=>setHours(event.target.value)}/></label></div><div className="tool-result" aria-live="polite"><span>Estimated weekly gross pay</span><strong>{valid?format(grossPay(hourly,paidHours)):"Enter a rate and hours"}</strong>{valid?<p>{format(hourly)} × {paidHours} paid hours</p>:null}</div><p className="tool-context">An arithmetic estimate before tax and deductions. It excludes super, unpaid breaks, casual loading, overtime, penalties and allowances unless already included in the rate you enter. It does not establish your minimum entitlement. Confirm your rate with Fair Work’s official pay tool.</p><p className="tool-context">General information only. <Link href="/disclaimer" className="text-primary underline underline-offset-4">Read the disclaimer</Link>.</p></div>;
}
