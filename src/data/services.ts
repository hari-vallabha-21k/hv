/**
 * The services HV Consultancy offers, one entry each, never combined.
 * Each service sits in exactly one filter category.
 *
 * Copy describes what each registration or filing is in general terms. Fees,
 * turnaround times and anything firm-specific stay off until the business confirms them.
 * Limits quoted in `about` are the commonly applied ones; the drawer notes that
 * rules change and that HV confirms what applies before filing. Re-check them yearly.
 */
export const CATEGORIES = ['All', 'Licences & Registrations', 'Tax & Audit', 'Payroll & Staffing'] as const;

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
    cat: 'Licences & Registrations',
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
    cat: 'Licences & Registrations',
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
    cat: 'Licences & Registrations',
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
    cat: 'Licences & Registrations',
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
  {
    n: '13',
    name: 'Accounting',
    cat: 'Tax & Audit',
    about: [
      'Accounting is the day-to-day record of your business: every sale, purchase, expense and payment written down in the right place. It is what your GST returns, income tax returns, audit and bank loans are all built from.',
      'Done regularly, it shows you each month what you earned, what you owe and what you are owed. Done once a year in a rush, mistakes creep in and returns get filed with numbers nobody trusts.',
      'Clean books also protect you in a tax notice or an audit, because every figure can be traced back to a bill.',
    ],
    desc: 'Bookkeeping kept up to date every month, so your returns, audit and loans start from numbers you can trust.',
    tags: ['Bookkeeping', 'Monthly books', 'Financial statements'],
    what: 'We write up your books, reconcile them with the bank and prepare your financial statements, so the accounts are ready whenever a filing, audit or lender asks.',
    who: 'Proprietors, partnership firms and companies that want their accounts kept properly without hiring an accountant.',
    included: [
      'Bookkeeping & Ledger Maintenance',
      'Bank Reconciliation',
      'Monthly Reports',
      'Profit & Loss Account and Balance Sheet',
    ],
    steps: [
      'You share bills, bank statements and other records on a regular schedule.',
      'We record and reconcile them and raise any gaps with you.',
      'You receive reports and year-end statements ready for filing.',
    ],
  },
  {
    n: '14',
    name: 'CMA Reports',
    cat: 'Tax & Audit',
    about: [
      'A CMA report (Credit Monitoring Arrangement report) is the set of financial figures a bank asks for when you apply for a working capital loan, a cash credit limit or an increase in an existing limit.',
      'It sets out your past results, the current year’s estimate and projections for the coming years, together with the ratios the bank uses to judge how much credit the business can carry.',
      'The bank reads it closely, so its figures must agree with your accounts. A well-prepared CMA report makes the application easier to assess.',
    ],
    desc: 'Credit Monitoring Arrangement reports prepared for your bank loan or working-capital limit application.',
    tags: ['Bank loans', 'Working capital', 'Projections'],
    what: 'We prepare your CMA data in the bank’s format, from your accounts and your expected business, so it is ready to submit with the loan application.',
    who: 'Businesses applying for or renewing a working capital loan, cash credit or overdraft limit.',
    included: [
      'CMA Report in the Bank’s Format',
      'Projected Financial Statements',
      'Ratio Analysis',
      'Updates for Renewal or Enhancement of Limits',
    ],
    steps: [
      'You tell us the loan or limit you need and share your accounts.',
      'We prepare the past, current and projected figures and check them against your books.',
      'You get the report ready to hand to the bank, with changes if the bank asks.',
    ],
  },
  {
    n: '15',
    name: 'Income Tax Filings',
    cat: 'Tax & Audit',
    about: [
      'An income tax return is the yearly statement you file with the Income Tax Department, setting out your income, the deductions you claim and the tax you have already paid. Individuals, firms and companies each file their own kind of return.',
      'Filing is required once income crosses the limits set for your type of taxpayer, and companies must file even if they made a loss. Refunds are paid only after a return is filed.',
      'Late or incorrect returns bring fees, interest and notices, so the figures should match your accounts, your TDS credits and your bank records.',
    ],
    desc: 'Income tax returns filed on time for individuals, firms and private limited companies.',
    tags: ['Individuals', 'Firms', 'Private limited', 'Tax planning'],
    what: 'We prepare and file your income tax return from your accounts and tax statements, and reply to the department if it raises a question.',
    who: 'Salaried people, professionals, proprietors, partnership firms and private limited companies.',
    included: [
      'Returns for Individuals',
      'Returns for Firms (Proprietorship & Partnership)',
      'Returns for Private Limited Companies',
      'Advance Tax Calculation',
      'Replies to Income Tax Notices',
    ],
    steps: [
      'You send your income details, bank statements and tax certificates.',
      'We work out your tax, check it against the department’s records and show you the return.',
      'We file it, e-verify with you and keep the acknowledgement.',
    ],
  },
  {
    n: '16',
    name: 'Firm Registrations',
    cat: 'Licences & Registrations',
    about: [
      'Registering a firm gives your business a legal identity, and the type you choose decides your liability, your paperwork and how you can raise money. The three most common choices are a proprietorship, a partnership and a private limited company.',
      'A proprietorship is the simplest: one owner, with the owner personally responsible for the business. A partnership is run by two or more partners under a partnership deed. A private limited company is a separate legal entity registered with the Registrar of Companies, and its owners’ liability is limited.',
      'Banks, customers and government departments often ask for proof of registration before they deal with you. The right structure at the start saves a costly change later.',
    ],
    desc: 'Proprietorship, partnership and private limited company registrations, with the right structure chosen for you.',
    tags: ['Proprietorship', 'Partnership', 'Private limited'],
    what: 'We help you choose the right structure, prepare the documents and complete the registration, then guide you through the registrations that follow.',
    who: 'People starting a business, and owners changing the form of an existing one.',
    included: [
      'Proprietorship Registration',
      'Partnership Firm Registration & Partnership Deed',
      'Private Limited Company Registration',
      'PAN and Bank Account Guidance after Registration',
    ],
    steps: [
      'We talk through your plans and recommend a structure.',
      'You share the documents on our checklist; we prepare and file the application.',
      'We follow it up until your certificate is issued.',
    ],
  },
  {
    n: '17',
    name: 'Digital Signatures (DSC)',
    cat: 'Licences & Registrations',
    about: [
      'A Digital Signature Certificate (DSC) is the electronic equivalent of your signature. It is stored on a secure USB token and proves that you, and nobody else, signed a document or filing online.',
      'It is needed to file many returns and forms online: company filings with the Registrar of Companies, GST and income tax filings for companies and firms, and government tenders. Company directors need one to register a company.',
      'A DSC is issued for a fixed period, so it must be renewed before it expires, or the filings it signs will be rejected.',
    ],
    desc: 'Digital signature certificates issued and renewed for filings, tenders and company directors.',
    tags: ['New DSC', 'Renewal', 'Tenders', 'Company filings'],
    what: 'We arrange your digital signature certificate from the identity checks to the token, and renew it when it is about to expire.',
    who: 'Company directors, firms and professionals who file returns online, and bidders in government tenders.',
    included: [
      'New DSC for Individuals and Organisations',
      'DSC Renewal',
      'USB Token and Setup',
      'Help Using the DSC on Government Portals',
    ],
    steps: [
      'You share your identity and address documents.',
      'We complete the application and the identity verification with you.',
      'You receive the token with your signature, set up and ready to use.',
    ],
  },
  {
    n: '18',
    name: 'MSME Registration',
    cat: 'Licences & Registrations',
    about: [
      'MSME registration, now done as Udyam Registration, officially records your business as a Micro, Small or Medium Enterprise. It is done online with your Aadhaar and PAN details and gives you a certificate and number.',
      'Registered businesses can apply for benefits meant for small businesses, such as priority bank lending, subsidy and credit-linked schemes, and some preference in government purchasing. The size category depends on your investment and turnover.',
      'The details should match your GST and PAN records, and changes in your business should be updated on the portal.',
    ],
    desc: 'Udyam (MSME) registration completed online, so your business can apply for small-business benefits.',
    tags: ['Udyam', 'Micro, Small & Medium', 'Updates'],
    what: 'We prepare your details, complete your Udyam registration online and give you the certificate, then update it when your business changes.',
    who: 'Proprietors, firms and companies in manufacturing, trading or services that want MSME recognition.',
    included: [
      'New Udyam (MSME) Registration',
      'Udyam Certificate',
      'Updates when Your Details Change',
    ],
    steps: [
      'You send your Aadhaar, PAN and business details.',
      'We fill in and file the registration on the Udyam portal.',
      'You receive your certificate and registration number.',
    ],
  },
];

export const inCategory = (s: Service, c: Category) => c === 'All' || s.cat === c;

/** Options for the enquiry form's service select. */
export const SERVICE_OPTIONS = [...SERVICES.map((s) => s.name), 'Not sure yet'];
