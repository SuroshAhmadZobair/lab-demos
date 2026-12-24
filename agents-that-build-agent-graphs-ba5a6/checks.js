/* The shop rules as steps a pad can play: set [sku, value], click id, paste text, then look. */
window.CHECKS=[
{n:'Rounds up to full cases',s:[['set','MUG-WHT','30'],['qty','MUG-WHT',36],['set','TWL-NAT','21'],['qty','TWL-NAT',30]]},
{n:'Plus and minus move one case',s:[['click','inc-BRD-SML'],['click','inc-BRD-SML'],['qty','BRD-SML',8],['click','dec-BRD-SML'],['qty','BRD-SML',4]]},
{n:'Cuts to the last full case in stock',s:[['set','MUG-GRN','500'],['qty','MUG-GRN',96],['set','BRD-LRG','30'],['qty','BRD-LRG',28],['click','inc-BRD-LRG'],['qty','BRD-LRG',28]]},
{n:'Junk and negatives become 0',s:[['set','CND-HNY','-12'],['qty','CND-HNY',0],['set','CND-HNY','abc'],['qty','CND-HNY',0]]},
{n:'Colours share one price tier',s:[['set','MUG-WHT','36'],['has','price-MUG','4.35'],['set','MUG-BLU','36'],['has','price-MUG','3.89'],['has','line-MUG-WHT','€140.04'],['set','MUG-GRN','72'],['has','price-MUG','3.42'],['has','line-MUG-WHT','€123.12']]},
{n:'Minimum counts all colours',s:[['set','MUG-WHT','12'],['shown','min-MUG'],['off','place-order'],['set','MUG-BLU','12'],['hidden','min-MUG'],['on','place-order']]},
{n:'Empty order cannot be sent',s:[['off','place-order'],['has','freight','€0.00'],['has','total','€0.00']]},
{n:'Shows units to the next price',s:[['set','MUG-WHT','60'],['has','hint-MUG','12'],['set','MUG-WHT','144'],['hidden','hint-MUG']]},
{n:'No hint when stock cannot reach it',s:[['set','BRD-SML','44'],['has','hint-BRD','4'],['set','BRD-SML','0'],['set','CND-HNY','90'],['hidden','hint-CND']]},
{n:'Freight is free from €500.00',s:[['set','MUG-WHT','24'],['has','freight','€35.00'],['has','total','€139.40'],['set','MUG-WHT','144'],['has','goods','€492.48'],['has','freight','€35.00'],['set','MUG-BLU','12'],['has','goods','€533.52'],['has','freight','€0.00']]},
{n:'Thousands are written €1,234.50',s:[['set','MUG-WHT','480'],['has','goods','€1,641.60']]},
{n:'Paste reads every separator',s:[['paste','mug-wht 30\nTWL-NAT,20\nBRD-SML\t5\ncnd-hny;18'],['qty','MUG-WHT',36],['qty','TWL-NAT',20],['qty','BRD-SML',8],['qty','CND-HNY',18]]},
{n:'Paste adds repeats before rounding',s:[['set','TWL-NAT','40'],['set','MUG-WHT','120'],['paste','MUG-WHT 5\nmug-wht 6'],['qty','MUG-WHT',12],['qty','TWL-NAT',40]]},
{n:'Paste lists bad lines by number',s:[['paste','MUG-WHT 24\nhello there\nXXX-YYY 10\nTWL-NAT 20'],['has','paste-errors','2'],['has','paste-errors','3'],['qty','TWL-NAT',20]]},
{n:'Pasted sold-out colour stays 0',s:[['paste','CND-IVY 18\nCND-HNY 18'],['qty','CND-IVY',0],['qty','CND-HNY',18],['off','qty-CND-IVY']]},
{n:'Every input has a name',s:[['named']]},
{n:'No sideways scroll at 340 px',s:[['set','MUG-WHT','480'],['narrow']]}
];
