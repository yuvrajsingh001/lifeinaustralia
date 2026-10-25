import { fireEvent, render, screen, cleanup } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";
import { WorkHoursPlanner, PayEstimator } from "@/components/work-planners";
import { grossPay, sumHours } from "@/lib/work-tools";
afterEach(cleanup);
describe("work planning tools",()=>{
  it("totals decimal shifts and compares only against a reader-entered limit",()=>{
    render(<WorkHoursPlanner/>);
    fireEvent.change(screen.getByLabelText("Week 1 Monday hours"),{target:{value:"12.5"}});
    fireEvent.change(screen.getByLabelText("Week 2 Tuesday hours"),{target:{value:"10"}});
    expect(screen.getByText("22.5 hours")).toBeInTheDocument();
    expect(screen.queryByText(/hours remaining against/)).not.toBeInTheDocument();
    fireEvent.change(screen.getByLabelText("Optional: your confirmed fortnight limit"),{target:{value:"24"}});
    expect(screen.getByText("1.5 hours remaining against the limit you entered.")).toBeInTheDocument();
    fireEvent.change(screen.getByLabelText("Optional: your confirmed fortnight limit"),{target:{value:"20"}});
    expect(screen.getByText("2.5 hours above the limit you entered.")).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button",{name:"Reset planner"}));
    expect(screen.getByText("0 hours")).toBeInTheDocument();
    expect(screen.getByLabelText("Optional: your confirmed fortnight limit")).toHaveValue(null);
  });
  it("does not accept more than 24 hours for a day",()=>{
    render(<WorkHoursPlanner/>);
    fireEvent.change(screen.getByLabelText("Week 1 Monday hours"),{target:{value:"25"}});
    expect(screen.getByText("0 hours")).toBeInTheDocument();
  });
  it("estimates gross pay and does not present a result before inputs are supplied",()=>{
    render(<PayEstimator/>);
    expect(screen.getByText("Enter a rate and hours")).toBeInTheDocument();
    fireEvent.change(screen.getByLabelText("Hourly rate (AUD)"),{target:{value:"30.5"}});
    fireEvent.change(screen.getByLabelText("Paid hours in one week"),{target:{value:"20"}});
    expect(screen.getByText("$610.00")).toBeInTheDocument();
    fireEvent.change(screen.getByLabelText("Paid hours in one week"),{target:{value:"169"}});
    expect(screen.getByText("Enter a rate and hours")).toBeInTheDocument();
  });
  it("rounds money and fractional hours consistently",()=>{
    expect(grossPay(26.44,17.25)).toBe(456.09);
    expect(sumHours([0.1,0.2])).toBe(0.3);
  });
});
