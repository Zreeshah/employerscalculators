import { guide } from "../types";

export default guide({
  type: "guide",
  slug: "employment-allowance-guide",
  image: {
    file: "employment-allowance-uk-employer-ni-relief",
    alt: "Illustration of a UK small business claiming Employment Allowance relief against its employer National Insurance bill",
  },
  title: "Employment Allowance 2026/27 UK",
  metaDescription:
    "Employment Allowance 2026/27 explained: up to £10,500 off your employer NI bill. Who qualifies, who is excluded, how to claim via EPS, and worked examples.",
  h1: "Employment Allowance 2026/27: Eligibility & Claim Guide",
  intro:
    "The Employment Allowance lets eligible employers cut their employer Class 1 National Insurance bill by up to £10,500 in the 2026/27 tax year. With employer NI charged at 15% on pay above the £5,000 secondary threshold, the allowance can wipe out the entire employer NI cost for many small businesses. This guide covers who qualifies, how to claim through payroll, and the mistakes that cost employers the relief. Check [GOV.UK's current eligibility guidance](https://www.gov.uk/claim-employment-allowance/eligibility) before making the payroll declaration.",
  sections: [
    {
      heading: "What the Employment Allowance is",
      body: "The Employment Allowance is an HMRC relief that reduces the employer (secondary) Class 1 National Insurance your business pays each tax year. For 2026/27 it is worth up to £10,500 per employer — not per employee.\n\nKey points:\n\n- it offsets employer NI only, never employee NI or income tax\n- it applies each pay period as your employer NI liability builds up, until the £10,500 is used\n- it must be claimed every tax year — it does not roll over automatically\n- it counts as de minimis state aid, so sector caps can apply to some businesses\n\nThe allowance is claimed through your payroll software as part of normal RTI reporting.",
    },
    {
      heading: "Who can claim",
      body: "You can generally claim the Employment Allowance if you are a business or charity with a liability for employer Class 1 National Insurance. That includes:\n\n- limited companies, sole traders and partnerships employing staff\n- charities and community amateur sports clubs\n- people employing a care or support worker, even if they are otherwise classed as domestic employers\n\nIf your business is part of a group of connected companies — for example under common control — only one company in the group can claim the allowance, so decide which one benefits most. Check the current detailed conditions on GOV.UK before claiming, especially if your structure changed during the year.",
    },
    {
      heading: "Who cannot claim",
      body: "The main exclusions under HMRC rules:\n\n- companies where the only employee paid above the secondary threshold is also the sole director — a very common trap for one-person consultancies\n- public bodies and organisations doing mostly public-sector work\n- employers of domestic staff such as nannies or cleaners, unless the worker is a care or support worker\n- deemed payments under the off-payroll working (IR35) rules, which do not attract the allowance\n\nIf you claimed in a year when you were not eligible, HMRC can recover the relief with interest, so verify eligibility each April rather than assuming last year's claim still applies.",
    },
    {
      heading: "How employer NI works in 2026/27",
      body: "Employers pay Class 1 National Insurance at 15% on each employee's earnings above the secondary threshold of £5,000 a year. Employees separately pay 8% on earnings between £12,570 and £50,270, and 2% above that — but the allowance never touches the employee side.\n\nQuick example: an employee on a £30,000 salary generates employer NI of 15% × (£30,000 − £5,000) = £3,750 for the year. An employer claiming the Employment Allowance pays nothing for this employee until the running total of employer NI across all staff passes £10,500. The employer NI calculator on this site shows the liability for any salary, and our employer NI rates 2026/27 guide covers the thresholds in full.\n\nUse the [Employer National Insurance calculator](/employer-ni-calculator/) to compare the standard liability with an estimate that uses your remaining allowance. Use the [Employee Cost calculator](/employee-cost-calculator/) if you also need pension and other hiring costs.",
    },
    {
      heading: "Worked example: the allowance across a year",
      body: "A small business has three employees whose combined employer NI liability for 2026/27 comes to £9,800. With the allowance claimed, it pays £0 in employer NI all year; the unused £700 of allowance lapses and cannot be carried forward.\n\nA second business has a total employer NI liability of £14,000. The allowance absorbs the first £10,500, so it pays £3,500 over the year — spread across the months after the allowance runs out.\n\nThe planning point: if your expected employer NI is at or below £10,500, the allowance makes your employer NI bill zero, which materially changes the true cost of hiring. Model it with the employee cost calculator before setting salaries.",
    },
    {
      heading: "How to claim through payroll",
      body: "You claim the Employment Allowance through your payroll software — there is no separate application form. The steps:\n\n- check your eligibility for the new tax year\n- in your payroll software, set the Employment Allowance indicator on the Employer Payment Summary (EPS)\n- submit the EPS to HMRC; the allowance then reduces each employer NI payment automatically\n- re-claim every April — last year's claim does not carry over\n\nMissed a year? You can normally still claim for any of the four previous tax years by submitting an EPS for the relevant year, and HMRC will offset or repay the amount. If your software lacks the option, HMRC's Basic PAYE Tools supports the claim.",
    },
    {
      heading: "Common mistakes and how to avoid them",
      body: "The errors that most often cost employers this relief:\n\n- assuming the claim rolls over — it must be made fresh each tax year\n- more than one connected company in a group each claiming the full allowance\n- sole-director companies claiming when no other employee is paid above the secondary threshold\n- forgetting the de minimis state aid rules, which cap total aid for businesses in certain sectors and require you to keep records\n- not checking the claim actually reduced the liability shown on the EPS and HMRC account\n\nIf you discover an incorrect claim, correct it through your payroll software promptly — HMRC treats overclaimed allowance as unpaid NI.",
    },
    {
      "heading": "Employment Allowance decision tree",
      "body": "Check whether the business has employer Class 1 secondary NI, then check exclusions: single-director companies with no other employees, certain public-sector bodies, domestic staff and connected-company restrictions. If more than one connected company could claim, choose one claimant. If de minimis state-aid rules apply, check the relevant sector ceiling before making the declaration in payroll software."
    },
    {
      "heading": "When the allowance runs out",
      "body": "Employment Allowance reduces the employer NI bill until the annual allowance is used. A small employer may have no employer NI to pay for several months, while a larger employer may use the allowance quickly and then pay employer NI as normal. For budgeting, calculate employer NI before allowance, then track how much allowance remains across the whole payroll rather than attaching it permanently to one employee."
    },
    {
      "heading": "Backdated and mid-year claims",
      "body": "Employers can often claim Employment Allowance during the tax year through payroll software and may be able to claim for previous years if eligible. A mid-year claim normally offsets future PAYE liabilities first and may create a credit. Keep evidence of eligibility, connected-company decisions and de minimis declarations in case HMRC asks for support."
    },
  ],
  faq: [
    {
      question: "How much is the Employment Allowance in 2026/27?",
      answer:
        "£10,500 per eligible employer per tax year. It reduces your employer Class 1 National Insurance liability as it accrues, until the allowance is used up or the tax year ends.",
    },
    {
      question: "Do I need to claim the Employment Allowance every year?",
      answer:
        "Yes. The claim does not carry forward automatically. You must set the Employment Allowance indicator on an Employer Payment Summary each tax year, after checking you are still eligible.",
    },
    {
      question: "Can a sole director company claim the Employment Allowance?",
      answer:
        "Not if the sole director is the only employee paid above the £5,000 secondary threshold. The company becomes eligible once it employs other staff with earnings above that threshold.",
    },
    {
      question: "Can I backdate an Employment Allowance claim?",
      answer:
        "Yes. You can normally claim for the current year plus the four previous tax years by submitting an Employer Payment Summary for each year. HMRC will then offset the allowance against your liabilities or repay it.",
    },
    {
      question: "Does the Employment Allowance reduce employee NI?",
      answer:
        "No. It only reduces employer (secondary) Class 1 NI. Employees still pay their own NI at 8% between £12,570 and £50,270 and 2% above that in 2026/27, deducted through PAYE as normal.",
    },
    {
      "question": "Can a company with one director claim Employment Allowance?",
      "answer": "A company where the only employee paid above the secondary threshold is a single director usually cannot claim. The rule can change if there are other eligible employees."
    },
    {
      "question": "Can connected companies all claim?",
      "answer": "No. Where connected companies are eligible, only one company in the group can normally claim the allowance."
    },
    {
      "question": "Does Employment Allowance reduce employee NI?",
      "answer": "No. It reduces employer Class 1 secondary NI only. Employee NI deductions are unaffected."
    },
  ],
  relatedSlugs: [
    "employer-ni-calculator",
    "employer-ni-rates-2026-27",
    "employee-cost-calculator",
  ],
});
