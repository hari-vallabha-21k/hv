/**
 * The services HV Consultancy offers, one entry each, never combined.
 * Each service sits in exactly one filter category.
 *
 * Copy describes what each registration or filing is in general terms. Fees,
 * turnaround times and anything firm-specific stay off until the business confirms them.
 * Limits quoted in `about` are the commonly applied ones; the drawer notes that
 * rules change and that HV confirms what applies before filing. Re-check them yearly.
 */
export const CATEGORIES = ['All', 'Licences', 'Tax & Audit', 'Payroll & Staffing'] as const;

export type Category = (typeof CATEGORIES)[number];

export interface Service {
  n: string;
  name: string;
  cat: Exclude<Category, 'All'>;
  /** Plain-language explanation of the service itself: what it is, why it matters, who it applies to. */
  about: string[];
  desc: string;
  tags: string[];
  what: string;
  who: string;
  included: string[];
  steps: string[];
}

export const SERVICES: Service[] = [
  {
    n: '01',
    name: 'Labour Licence',
    cat: 'Licences',
    about: [
      'A labour licence is the registration a business holds with the Labour Department. For most shops, offices and commercial establishments in Telangana it means Shops & Establishments registration, which records the business and brings it under the rules on working hours, weekly holidays, leave and wages.',
      'Contractors who supply contract workers to other businesses need a separate contract labour licence once they cross the legal limit on workers, and the business using those workers has duties of its own.',
      'Running without the right registration can lead to fines during an inspection, and many banks, landlords and government departments ask to see it before they deal with you.',
    ],
    desc: 'Shops & Establishments registration and the labour-department licences your business needs, applied for and renewed.',
    tags: ['Shops & Establishments', 'Contract labour', 'Renewals'],
    what: 'We find out which labour-department registrations apply to your business, prepare the application and follow it through to the certificate.',
    who: 'Shops, offices and other establishments in Telangana, and contractors who employ contract labour.',
    included: [
      'Shops & Establishments Registration',
      'Contract Labour Licence',
      'Amendments when details change',
      'Licence Renewals',
    ],
    steps: [
      'We check your business and confirm which licence applies.',
      'You share the documents on our checklist; we prepare and file the application.',
      'We follow up until it is issued and remind you before renewal.',
    ],
  },
  {
    n: '02',
    name: 'GST',
    cat: 'Tax & Audit',
    about: [
      'GST (Goods and Services Tax) is the tax charged on most goods and services sold in India. A registered business collects GST on its sales, claims credit for the GST it paid on purchases, and pays the difference to the government.',
      'Registration becomes compulsory once annual turnover crosses the limit for your state and type of business: ₹20 lakh for services, and ₹20 lakh or ₹40 lakh for goods depending on the state. Some businesses must register whatever their turnover, such as those selling goods across state lines or through e-commerce platforms.',
      'Once registered, returns must be filed every month or quarter, even in a month with no sales. Late or missed returns attract late fees and interest, and can block your customers from claiming their input credit.',
    ],
    desc: 'GST registration for new businesses, and monthly or quarterly returns filed on time after that.',
    tags: ['Registration', 'GSTR-1', 'GSTR-3B', 'Annual return'],
    what: 'From getting your GST number to filing every return, we handle GST so your invoices, purchases and returns match.',
    who: 'Businesses that cross the GST turnover limit, sell online or across states, or want to register voluntarily.',
    included: [
      'New GST Registration',
      'Monthly / Quarterly Returns (GSTR-1, GSTR-3B)',
      'Annual Return',
      'Amendments to Registration',
      'Replies to GST Notices',
    ],
    steps: [
      'We confirm whether you need GST and collect the registration documents.',
      'We file the application and follow it up until your GSTIN is issued.',
      'Each period you send sales and purchase details; we file before the due date.',
    ],
  },
  {
    n: '03',
    name: 'EPFO (Provident Fund)',
    cat: 'Payroll & Staffing',
    about: [
      'The Employees’ Provident Fund, run by the EPFO, is a retirement savings scheme for salaried employees. Each month the employee and the employer each contribute a share of the employee’s basic pay, usually 12% each, into the employee’s PF account.',
      'Establishments with 20 or more employees must register, and smaller ones can join voluntarily. Every employee gets a UAN, a single PF number that stays with them across jobs.',
      'The employer files a monthly return (the ECR) and pays the contributions by the due date. Delays bring interest and damages, and missing records cause problems when employees try to withdraw or transfer their PF.',
    ],
    desc: 'PF registration with EPFO, employee UANs and monthly PF returns, handled every month.',
    tags: ['PF registration', 'UAN', 'Monthly ECR'],
    what: 'We register your establishment with EPFO, enrol your employees and file the monthly PF return and challan.',
    who: 'Employers whose headcount brings them under the PF Act, and those who choose to cover staff voluntarily.',
    included: [
      'EPFO Establishment Registration',
      'Employee UAN Generation & KYC',
      'Monthly ECR & Challan',
      'Help with Employee Claims & Transfers',
    ],
    steps: [
      'We register your establishment and enrol your employees.',
      'Each month you send wages; we prepare the ECR and challan.',
      'We file before the due date and keep the receipts on record.',
    ],
  },
  {
    n: '04',
    name: 'TDS',
    cat: 'Tax & Audit',
    about: [
      'TDS (Tax Deducted at Source) means the business making a payment deducts part of it as income tax before paying, and deposits that amount with the government on the receiver’s behalf. It applies to salaries and to payments such as rent, contractor bills, commission and professional fees above set limits.',
      'A business that deducts TDS needs a TAN (Tax Deduction Account Number). It must deposit the tax each month, file a TDS return every quarter, and give employees and vendors certificates showing the tax deducted for them.',
      'Late deposits attract interest, late returns attract a fee for every day of delay, and mistakes mean the people you paid cannot see their tax credit.',
    ],
    desc: 'TAN registration, TDS worked out on salaries and payments, and quarterly TDS returns filed.',
    tags: ['TAN', 'Monthly deposits', 'Quarterly returns', 'Form 16 / 16A'],
    what: 'We work out what tax to deduct, file your quarterly TDS returns and issue the certificates your employees and vendors need.',
    who: 'Businesses that pay salaries, rent, contractors or professional fees above the TDS limits.',
    included: [
      'TAN Registration',
      'TDS Calculation on Salaries & Payments',
      'Quarterly TDS Returns (salary and non-salary)',
      'TDS Certificates (Form 16 / 16A) for Employees & Vendors',
      'Corrections & Notice Replies',
    ],
    steps: [
      'We register your TAN if you do not have one.',
      'Each month you share payments made; we confirm the TDS to deposit.',
      'Each quarter we file the return and issue the certificates.',
    ],
  },
  {
    n: '05',
    name: 'ESIC (ESI)',
    cat: 'Payroll & Staffing',
    about: [
      'ESI (Employees’ State Insurance), run by ESIC, is health insurance and income protection for lower-paid employees. Covered employees and their families get medical treatment at ESI hospitals and dispensaries, plus cash benefits during sickness, maternity and work injury.',
      'Businesses with 10 or more employees in covered areas must register. Employees earning up to ₹21,000 a month are covered, and both employer and employee pay a small share of wages every month.',
      'Contributions are due monthly. If they are missed, the employer can be held liable for the employee’s medical and cash benefits, as well as interest and damages.',
    ],
    desc: 'ESI registration with ESIC, employee enrolment and monthly contributions filed on time.',
    tags: ['ESI registration', 'IP numbers', 'Monthly contribution'],
    what: 'We register your business with ESIC, enrol each eligible employee and file the monthly contribution.',
    who: 'Employers whose staff numbers and wage levels bring them under ESI.',
    included: [
      'ESIC Employer Registration',
      'Employee (IP) Registration',
      'Monthly Contribution Filing',
      'Records for ESI Inspections',
    ],
    steps: [
      'We register your business and enrol eligible employees.',
      'Each month you send wages; we work out and file the contribution.',
      'We keep the challans and records ready for any inspection.',
    ],
  },
  {
    n: '06',
    name: 'Trade Licence',
    cat: 'Licences',
    about: [
      'A trade licence is permission from the municipal corporation (GHMC in Hyderabad) to run a particular trade or business from a particular premises. It confirms the activity is allowed at that location and meets local rules on safety and sanitation.',
      'It is needed by shops, restaurants, offices, workshops and most other businesses operating within municipal limits. The fee depends on the type of trade and the size of the premises.',
      'The licence has to be renewed every year. Trading without one, or with an expired one, can lead to penalties or the premises being sealed.',
    ],
    desc: 'GHMC trade licence for your premises, new applications and yearly renewals.',
    tags: ['GHMC', 'New licence', 'Renewal'],
    what: 'We apply for your trade licence with the municipal corporation and keep it renewed each year.',
    who: 'Any business running a trade from premises within GHMC or other municipal limits.',
    included: ['New Trade Licence', 'Annual Renewal', 'Changes to Name, Address or Trade'],
    steps: [
      'We confirm the trade category and documents for your premises.',
      'We file the application and follow it up with the corporation.',
      'We remind you before renewal and renew it for you.',
    ],
  },
  {
    n: '07',
    name: 'Professional Tax',
    cat: 'Tax & Audit',
    about: [
      'Professional tax is a state tax on people earning a living from a profession, trade or employment. In Telangana it is collected by the Commercial Taxes Department, and the Constitution caps it at ₹2,500 per person per year.',
      'There are two parts. The business itself enrols and pays professional tax for its own activity. As an employer it registers separately, deducts professional tax from employees’ salaries each month and pays it to the state.',
      'Missed registrations, deductions or payments attract interest and penalties, so it is best handled alongside your monthly payroll.',
    ],
    desc: 'Professional tax registration in Telangana, salary deductions worked out and returns filed.',
    tags: ['PT registration', 'PT enrolment', 'Returns'],
    what: 'We register your business for professional tax, work out what to deduct from salaries and file the returns.',
    who: 'Businesses in Telangana and employers who pay salaries above the professional tax threshold.',
    included: [
      'PT Enrolment for the Business',
      'PT Registration as an Employer',
      'Salary Deduction Calculation',
      'Returns & Payments',
    ],
    steps: [
      'We register the business and, if you have staff, the employer account.',
      'We work out the deductions from each salary.',
      'We pay and file on time and keep the receipts.',
    ],
  },
  {
    n: '08',
    name: 'FSSAI Licence',
    cat: 'Licences',
    about: [
      'FSSAI (Food Safety and Standards Authority of India) is the body that regulates food safety. Every food business, from a home kitchen or small shop to a manufacturer, needs an FSSAI registration or licence, and its 14-digit number must be shown on packaging, menus and bills.',
      'Which one you need depends mainly on annual turnover. Basic registration covers small businesses up to about ₹12 lakh, a state licence covers turnover up to about ₹20 crore, and a central licence covers larger businesses, importers and some multi-state operations.',
      'Operating without one, or with an expired one, can bring fines and closure. Licences are issued for one to five years and need renewing before they expire.',
    ],
    desc: 'FSSAI registration or licence for any food business, matched to your turnover, plus renewals.',
    tags: ['Basic registration', 'State licence', 'Central licence', 'Renewal'],
    what: 'We work out which FSSAI registration or licence your food business needs, then apply for and renew it.',
    who: 'Restaurants, cloud kitchens, caterers, food shops, manufacturers, traders and anyone who sells food.',
    included: [
      'FSSAI Basic Registration',
      'FSSAI State Licence',
      'FSSAI Central Licence',
      'Modifications & Renewals',
    ],
    steps: [
      'We check your turnover and activity to pick the right registration or licence.',
      'You share the documents on our checklist; we file the application.',
      'We follow up until it is issued and remind you before it expires.',
    ],
  },
  {
    n: '09',
    name: 'Statutory Audit',
    cat: 'Tax & Audit',
    about: [
      'A statutory audit is an independent check of a company’s accounts that the law requires every year. Under the Companies Act, every company, including small private limited companies, must have its financial statements audited by a Chartered Accountant appointed as its statutory auditor.',
      'The auditor examines the books, tests the figures and reports whether the accounts give a true and fair view. The audit report is filed with the Registrar of Companies along with the annual returns, and banks and investors rely on it.',
      'Without it, a company cannot complete its annual filings, which leads to penalties and can affect its directors.',
    ],
    desc: 'Annual statutory audit, carried out and signed by a practising Chartered Accountant.',
    tags: ['Companies', 'Annual audit', 'Audit report'],
    what: 'We prepare your books for audit and arrange the statutory audit and report, signed by a practising Chartered Accountant.',
    who: 'Every company registered under the Companies Act, and other entities whose accounts must be audited by law.',
    included: [
      'Books Prepared for Audit',
      'Statutory Audit & Audit Report',
      'Support with Year-end Filings',
    ],
    steps: [
      'We review your books and list what the auditor will need.',
      'The audit is carried out and queries are answered.',
      'You receive the signed audit report for your filings.',
    ],
  },
  {
    n: '10',
    name: 'Payroll Management',
    cat: 'Payroll & Staffing',
    about: [
      'Payroll management is the monthly work of paying your staff correctly. It turns attendance and leave into salaries, deducts PF, ESI, professional tax and TDS where they apply, pays everyone on time and issues payslips.',
      'Each deduction feeds a separate government filing with its own due date. A mistake in payroll becomes a mistake in every one of those filings.',
      'Handing payroll to one team that also files those returns keeps salaries, deductions and filings consistent, and gives you clean records for audits, inspections and staff questions.',
    ],
    desc: 'Monthly salaries, payslips and every statutory deduction, PF, ESI, PT and TDS, worked out correctly.',
    tags: ['Salaries', 'Payslips', 'Deductions', 'Attendance'],
    what: 'We run your payroll each month: attendance and leave in, correct salaries and payslips out, with every deduction matched to its filing.',
    who: 'Owners who employ staff but do not want to run payroll themselves.',
    included: [
      'Salary Structure Setup',
      'Monthly Payroll Processing & Payslips',
      'PF, ESI, PT & TDS Deductions',
      'Attendance & Leave Records',
      'Joining & Exit Paperwork',
    ],
    steps: [
      'We set up salary structures and employee records.',
      'Each month you send attendance; we process payroll and payslips.',
      'Deductions flow straight into the PF, ESI, PT and TDS filings.',
    ],
  },
  {
    n: '11',
    name: 'Manpower Supply',
    cat: 'Payroll & Staffing',
    about: [
      'Manpower supply means a provider places staff at your business on contract. The people work at your site under your direction, but the provider employs them: it pays their wages and handles their PF, ESI and other statutory requirements.',
      'It suits work that is seasonal or project-based, or that you would rather not hire for directly, and it lets you scale numbers up or down without changing your own payroll.',
      'The law can hold the business using contract staff responsible if the supplier fails to pay wages or contributions. That is why the supplier’s compliance matters as much as the staff it sends.',
    ],
    desc: 'Staff supplied on contract for your business, with their PF, ESI and payroll handled by us.',
    tags: ['Contract staff', 'PF & ESI covered', 'Monthly billing'],
    what: 'We provide staff on contract and take care of their wages, PF, ESI and paperwork, so you get the people without the compliance work.',
    who: 'Businesses that need staff for ongoing or short-term work without adding them to their own payroll.',
    included: [
      'Staff Sourcing for Your Requirement',
      'Wages, PF & ESI for Supplied Staff',
      'Attendance & Monthly Billing',
    ],
    steps: [
      'You tell us the roles, numbers and timings you need.',
      'We supply the staff and handle their wages and statutory filings.',
      'You receive one monthly bill with attendance attached.',
    ],
  },
  {
    n: '12',
    name: 'PSARA Licence',
    cat: 'Licences',
    about: [
      'A PSARA licence is the licence required to run a private security agency, under the Private Security Agencies (Regulation) Act, 2005. No agency may provide security guards or security services without one. It is issued by the state’s Controlling Authority, which for Telangana sits under the state government.',
      'The application covers the agency’s owners and directors, police verification, arrangements for training guards, and the agency’s office and records. Guards supplied by the agency must also meet the training and verification rules.',
      'The licence is valid for five years and must be renewed before it expires. Operating without a valid licence is an offence.',
    ],
    desc: 'Licence under the Private Security Agencies (Regulation) Act for starting a security agency.',
    tags: ['New licence', 'Renewal', 'Security agencies'],
    what: 'We prepare and file your PSARA licence application, help with the documents the authority asks for and keep the licence renewed.',
    who: 'Anyone starting or running a private security agency in Telangana.',
    included: [
      'New PSARA Licence Application',
      'Documentation & Follow-up',
      'Licence Renewal',
    ],
    steps: [
      'We check eligibility and give you the document checklist.',
      'We prepare and file the application and follow it up with the authority.',
      'We remind you before renewal and handle it for you.',
    ],
  },
];

export const inCategory = (s: Service, c: Category) => c === 'All' || s.cat === c;

/** Options for the enquiry form's service select. */
export const SERVICE_OPTIONS = [...SERVICES.map((s) => s.name), 'Not sure yet'];
