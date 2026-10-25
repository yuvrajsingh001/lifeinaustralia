/** These utilities do arithmetic only; they do not determine legal entitlements. */
export function sumHours(values:readonly number[]):number { return Math.round(values.reduce((sum,value)=>sum+value,0)*100)/100; }
export function grossPay(rate:number,hours:number):number { return Math.round(rate*hours*100)/100; }
export function validHours(value:string):number { const number=Number(value);return Number.isFinite(number)&&number>=0&&number<=24?number:0; }
