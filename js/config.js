/* ===== EDIT YOUR LINKS HERE (full https:// addresses) ===== */
const SITE = {
  appUrl: '',          /* one link for both stores; also used for the QR code */
  iosUrl: '',          /* optional: App Store link */
  androidUrl: '',      /* optional: Google Play link */
  supportUrl: '',      /* contact page or mailto: link */
  supportHours: '',    /* e.g. "Monday to Friday, 9am to 6pm" */
  compatNote: '',      /* e.g. supported iOS and Android versions */
  privacyUrl: '', termsUrl: '',
  socials: {Instagram: '', Facebook: '', LinkedIn: ''}
};

/* ===== EDIT YOUR FOOTER HERE (each line is [name, full https:// link]) ===== */
const FOOTER_COMPANY = [
  ['About Us', 'https://www.paiio.com/index.html#about'],
  ['How it Works', 'https://www.paiio.com/index.html#how-it-works'],
  ['Benefits', 'https://www.paiio.com/index.html#benefits'],
  ['FAQs', 'https://www.paiio.com/index.html#faq'],
  ['Contact Us', 'https://www.paiio.com/contact.html'],
  ['Delete Account', 'https://www.paiio.com/delete-account.html']
];
const FOOTER_LEGAL = [
  ['Terms of Use', 'https://www.paiio.com/termsofuse.html'],
  ['Privacy Policy', 'https://www.paiio.com/privacypolicy.html'],
  ['Opt Out Request', 'https://www.paiio.com/opt_out_form.html'],
  ['California Privacy Policy', 'https://www.paiio.com/california_privacy_policy.html'],
  ['Cancellation Policy', 'https://www.paiio.com/cancellation_policy.html'],
  ['Cookie Policy', 'https://www.paiio.com/cookie_policy.html']
];
/* bottom-right links; leave a link empty and the name shows as plain text */
const FOOTER_BAR = [
  ['Terms of Use', 'https://www.paiio.com/termsofuse.html'],
  ['Privacy Policy', 'https://www.paiio.com/privacypolicy.html'],
  ['EWA Agreement', '']
];
/* social icons (no text): paste your page links here, an empty one shows the icon without a link */
const FOOTER_SOCIALS = {Instagram: '', Facebook: '', X: '', YouTube: ''};

/* ===== EDIT YOUR PRICING HERE ===== */
const PRICING = {
  price: '$19.99',            /* monthly membership; also used in the FAQ answers */
  per: '/ month',             /* text shown after the price */
  includes: ['Earned Wage Access when you\u2019re eligible', 'Budgeting, goals and insights', 'Reminders', 'Member offers'],
  small: 'The membership fee applies whether or not you take an advance.'
};

/* ===== EDIT YOUR FAQ HERE =====
   Each category has a title and a list of [question, answer] pairs. Answers can use simple HTML.
   Shortcuts inside answers: {support} = your support link, {price} = the membership price. */
const FAQ = [
  {id: 'start', title: 'Getting Started', items: [
    ['What exactly is Earned Wage Access (EWA)?', `Earned Wage Access is a benefit that lets you access a portion of the wages you have already earned during your current pay period, before payday. You are accessing money you\u2019ve already worked for\u2014no interest, no credit check to get an advance.`],
    ['How does Otis work?', `Securely connect the bank account where your pay arrives. Otis reviews your financial information to assess your eligibility. You can then view your available advance amount in the app and select how much you would like to access.`],
    ['Who can use Otis?', `Earned Wage Access is available to eligible consumers. Otis reviews your income and financial information to determine your eligibility and how much may be available to you.`]
  ]},
  {id: 'limits', title: 'Balance & Limits', items: [
    ['How is my available balance calculated?', `Your available balance is calculated based on your bank statement. When you securely link your bank account, we analyze your recent statement activity to determine your earned wages and establish your available balance. Your starting limit is shown in the app and can grow with on-time repayments. No employer payroll integration is required.`],
    ['Why did my limit go down?', `Your available amount can change when your pay or account activity changes, such as a smaller, late or missing deposit. If something doesn\u2019t look right, please <a href="{support}">contact support</a>.`],
    ['Why does my available amount show $0?', `This can happen if your bank connection needs attention, your pay schedule has changed or there are no new earnings yet. If it still shows $0, please <a href="{support}">contact support</a>.`],
    ['Can I raise my limit?', `After you successfully repay your advance on time, you may qualify for your next limit. For example, a $50 limit can move to $75 after one successful repayment, with $100 as a later step. Your own limit path is shown in the app.`]
  ]},
  {id: 'money', title: 'Getting Your Money', items: [
    ['How quickly can I receive my money?', `Once you confirm an advance, it is sent to your linked bank account. Timing depends on your bank, and weekends or bank cut-off times can add time.`],
    ['What does it cost?', `Otis membership is {price} a month. There is no interest on advances.`],
    ['My advance hasn\u2019t arrived. What now?', `Weekends and bank cut-off times can add time to a transfer. If yours is taking longer than expected, please <a href="{support}">contact support</a>.`]
  ]},
  {id: 'repay', title: 'Repayment', items: [
    ['How do I repay my advance?', `On your scheduled date, the amount due is collected from your linked bank account. You can also repay early in the app.`],
    ['What happens if a repayment fails?', `If a repayment doesn\u2019t go through, there\u2019s no interest, no late fee, no collections and no credit reporting. You just can\u2019t take another advance until it\u2019s settled.`],
    ['My bank charged me a fee after a repayment. What can I do?', `Please <a href="{support}">contact support</a> with the date and amount of the charge so we can review it.`],
    ['Why is the amount collected different from what I expected?', `You can review your repayment date and the amount due in the app. If the amount collected doesn\u2019t match, please <a href="{support}">contact support</a>.`]
  ]},
  {id: 'budget', title: 'Budgeting & Goals', items: [
    ['How does Otis track my spending?', `Otis uses your transaction data to show your spending. You can set limits for categories such as Bills, Needs and Wants, and follow your progress.`],
    ['What does \u201cLeft to Spend\u201d mean?', `It shows what remains of your budget as you spend. Pending or delayed transactions can affect the figure.`],
    ['Why don\u2019t my balances match my bank?', `Pending transactions or a delay in updating your bank connection can cause differences. Your bank\u2019s balance is the official one.`],
    ['Do Savings Goals move my money?', `No. Goals are a tracker. You record what you\u2019ve set aside toward each goal and can update it any time.`]
  ]},
  {id: 'member', title: 'Membership & Billing', items: [
    ['Do I need a membership to use Otis?', `Otis is free to download. A {price} monthly membership gives you Earned Wage Access when you\u2019re eligible, with budgeting, goals, insights and reminders included. The membership fee applies whether or not you take an advance.`],
    ['What does my membership include?', `Your {price} monthly membership includes Earned Wage Access when you\u2019re eligible, plus budgeting, goals, insights and reminders. Member offers are included too.`],
    ['When and how am I charged?', `Your membership is {price} each month, and the fee applies whether or not you take an advance. You can see your charge date and payment method under Membership in the app.`],
    ['Can I downgrade to a free plan?', `Otis is free to download, and you can browse marketplace offers without a membership. To change your membership, please <a href="{support}">contact support</a>.`],
    ['I was charged and I don\u2019t think I should have been.', `Please <a href="{support}">contact support</a> with the date and amount of the charge. We\u2019ll review it.`],
    ['Can I browse the Marketplace without a membership?', `Yes. You can browse available marketplace offers and read their descriptions without subscribing. Member offers are included with your Otis membership.`]
  ]},
  {id: 'bank', title: 'Bank & Income', items: [
    ['Why can\u2019t I connect my bank?', `Use your online banking login, not your card PIN, and complete any verification code your bank sends. If it still doesn\u2019t work, please <a href="{support}">contact support</a> and tell us your bank\u2019s name.`],
    ['How is my information protected?', `Otis uses industry-standard encryption and security safeguards designed to protect your personal and financial information.`],
    ['I changed jobs or my pay schedule changed. What should I do?', `Make sure the bank account where your new pay arrives is connected. Your available amount may change. If you need help, please <a href="{support}">contact support</a>.`]
  ]},
  {id: 'cancel', title: 'Cancelling & Closing Your Account', items: [
    ['How do I cancel my Otis membership?', `You can cancel your membership at any time by contacting our support team. Cancellation takes effect at the end of your current billing cycle, and you\u2019ll continue to have access to member features until then. Any advance that hasn\u2019t been repaid must be settled before your account can be closed.`],
    ['Will I be refunded if I cancel mid-month?', `Membership fees are non-refundable for partial months. Once cancelled, you will not be charged again in future billing cycles. If you believe you were charged in error, please <a href="{support}">contact support</a>.`],
    ['How do I close my Otis account permanently?', `To permanently close your account, please <a href="{support}">contact support</a> with your request. We\u2019ll verify your identity and confirm that any advance has been repaid. Once closed, your account cannot be restored, and any saved preferences or goals will be removed.`],
    ['Can I delete my data without closing my account?', `You may request deletion of certain personal data by <a href="{support}">contacting support</a>. Some data may be retained as required by applicable law or regulation. Full account closure may be required to remove all associated personal information.`]
  ]},
  {id: 'problems', title: 'Problems, Complaints & Getting Help', items: [
    ['How do I file a complaint?', `If you\u2019re unhappy with any aspect of our service, please <a href="{support}">contact support</a> and let us know. Provide as much detail as possible, including dates, amounts, and any relevant screenshots. We aim to acknowledge complaints promptly and work toward a fair resolution.`],
    ['How long does it take to resolve a complaint?', `We aim to investigate and respond to complaints within 5\u201310 business days. More complex cases may take longer, and we\u2019ll keep you informed of progress. If you haven\u2019t heard from us within 10 business days, please follow up with our support team.`],
    ['What should I do if I suspect fraud on my account?', `If you notice any unauthorized activity or suspect fraud, <a href="{support}">contact support immediately</a> and also notify your bank. We recommend changing your password and monitoring your account activity closely until the matter is resolved.`],
    ['How do I get help if I\u2019m struggling financially?', `If you\u2019re having difficulty repaying an advance or managing your finances, please <a href="{support}">contact support</a> so we can discuss your situation. We may be able to offer flexible repayment options. You may also benefit from speaking with a nonprofit credit counseling agency, which can offer free or low-cost advice.`]
  ]},
  {id: 'account', title: 'Account, Login & Security', items: [
    ['How do I reset my password?', `Use the \u201cForgot Password\u201d link on the login screen. You\u2019ll receive an email with instructions to reset your password. For security reasons, password reset links expire after a short period. If you don\u2019t receive the email, check your spam folder or <a href="{support}">contact support</a>.`],
    ['How do I update my personal information?', `You can update most personal information, such as your address, phone number, and email, in the Settings section of the app. For changes to your legal name or Social Security Number, please <a href="{support}">contact support</a>, as additional verification may be required.`],
    ['What should I do if I\u2019ve been locked out?', `Accounts may be temporarily locked after multiple failed login attempts. Wait a few minutes and try again, or use the password reset option. If you\u2019re still locked out, please <a href="{support}">contact support</a> \u2014 we may need to verify your identity before restoring access.`],
    ['How is my account protected?', `Otis uses industry-standard encryption, secure authentication, and continuous monitoring to protect your account. We recommend using a strong, unique password, enabling any available two-factor authentication, and never sharing your login details with anyone. Always log out when using shared devices.`]
  ]},
  {id: 'help', title: 'Security & Help', items: [
    ['I can\u2019t log in. What should I do?', `Please <a href="{support}">contact support</a>. We may need to verify your identity before restoring access.`],
    ['I see a transaction I don\u2019t recognize.', `Please <a href="{support}">contact support</a> right away, and tell your bank too.`],
    ['How do I reach a person?', `Use Contact Support below to reach our team.`],
    ['I\u2019m struggling to repay or cover my bills.', `Please <a href="{support}">contact support</a> so we can look at your situation. A nonprofit credit counseling agency may also be able to help.`]
  ]}
];
const IMG = {
  /* ===== EDIT YOUR IMAGES HERE =====
     Every image on the page is listed here. To change one, either replace the file in the
     assets folder (keep the same file name), or type the new file name below.
     See README.txt for the size of each image and where it appears. */
  logo: 'assets/logo.webp',
  logo_ar: 0.6538461538461539,   /* logo height divided by width. Change it if your logo has a different shape */

  /* phone screens (3D phone, showcase) */
  dash: 'assets/phone-dashboard.webp',
  insights: 'assets/phone-insights.webp',
  budget: 'assets/phone-budget.webp',
  goals: 'assets/phone-goals.webp',
  offers: 'assets/phone-offers.webp',

  /* feature cards and score section */
  c_limit: 'assets/card-limit.webp',
  c_ladder: 'assets/card-limit-path.webp',
  c_actions: 'assets/card-actions.webp',
  c_cash: 'assets/card-cash.webp',
  c_health: 'assets/card-health.webp',
  c_gauge: 'assets/card-credit-gauge.webp',
  c_bars: 'assets/card-score-bars.webp',
  c_budget: 'assets/card-budget.webp',
  c_goals: 'assets/card-goals.webp',
  c_offers: 'assets/card-offers.webp',

  /* avatars */
  av1: 'assets/avatar-1.webp',
  av2: 'assets/avatar-2.webp',
  av3: 'assets/avatar-3.png',
  av4: 'assets/avatar-4.png',
  av5: 'assets/avatar-5.png',

  /* tablet, flip and fold stages */
  tablet: 'assets/tablet-dashboard.webp',
  f_dash: 'assets/flip-dashboard.webp',        /* flip stage screen, and the fold stage cover screen */
  f_open: 'assets/fold-open-dashboard.webp',   /* fold stage: the full inner screen when unfolded */
  f_goals: 'assets/spare-goals.webp',
};

/* ===== EDIT THE DEVICE CAPTIONS HERE =====
   The small caption under the flip, fold and tablet while you scroll.
   Each line is [how far along the animation (0 to 1), caption]. The last line uses 2 so it always matches. */
const STAGE_STATES = {
  flip: [[.04, 'Closed: Otis on the cover'], [.97, 'Flex mode: dashboard half open'], [2, 'Fully open: your full dashboard']],
  fold: [[.04, 'Folded: cover screen'], [.97, 'Unfolding'], [2, 'Unfolded: your full dashboard']],
  tablet: [[.08, 'Lying flat'], [.35, 'Lifting up'], [2, 'Limit, Score and Menu lifted apart']]
};
