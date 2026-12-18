/* Product copy and rules. Packs and prices live in catalogue.js.
   ASSUMPTION (needs the client): every delivery time in ETA below. See DESIGN.md, "Placeholders". */
window.ETA = {
  stock: { short: 'Instant', long: 'Shows on your order page 1 to 3 minutes after you pay.' },
  code: { short: 'Within 2 hours', long: 'We buy this code after you pay. Within 2 hours, 10am to 11pm.' },
  account: { short: 'Within 3 hours', long: 'We set the account up after you pay. Within 3 hours, 10am to 11pm.' },
  activation: { short: 'Same day', long: 'Added to your account by hand, the same day between 10am and 11pm.' },
  listing: { short: 'Within 1 hour', long: 'We hand the account over within 1 hour, 10am to 11pm.' }
};
window.SHOP = {
  'gta-6': { name: 'Grand Theft Auto VI', short: 'GTA VI', glyph: 'VI', cat: 'Games', maker: 'Rockstar Games', sub: 'PlayStation and Xbox, Standard and Ultimate',
    about: 'Pick your console, then your edition. On PlayStation you get USA wallet codes that cover the game, for a USA-region PSN account.',
    regionLabel: 'Which console?', regions: [['playstation-usa', 'PlayStation', 'USA-region PSN account only'], ['xbox', 'Xbox', 'Works in any region']],
    opts: [['new-account', 'Give me a new account', 'We hand you an Xbox account with the game on it'], ['existing-account', 'Add it to my account', 'We add the game to the account you already use']],
    redeem: ['On your PlayStation, open PlayStation Store, then Redeem code.', 'Enter every code we sent, one after the other. Do it straight away.', 'Buy GTA VI with the wallet balance.'], asks: 'ms' },
  valorant: { name: 'Valorant Points', short: 'Points', glyph: 'VP', cat: 'Top-ups', brand: 'valorant', sub: 'Turkey and EU / Pakistan codes',
    about: 'A code only works on a Riot account from the same region.', unit: 'VP', calc: true,
    regionLabel: 'Which region is your Riot account?', regions: [['turkey', 'Turkey', 'Store prices show in lira (TRY)'], ['eu-pakistan', 'EU / Pakistan', 'EU and Pakistan Riot accounts']],
    regionHelp: ['Open Valorant and go to the Store.', 'Look at the prices. Turkish lira (TRY) means your account is Turkey region.', 'Any other currency, or not sure? Send us a screenshot before you buy.'],
    redeem: ['Open Valorant and go to Store, then Valorant Points.', 'Choose Prepaid cards & codes.', 'Paste the code and confirm.'] },
  'valorant-accounts': { name: 'Valorant Accounts', short: 'Accounts', glyph: 'Skins', cat: 'Accounts', brand: 'valorant', sub: 'Ready accounts with skins', from: 2599, route: '#/accounts', eta: 'listing' },
  psplus: { name: 'PS Plus', short: 'Plus', glyph: 'PS+', cat: 'Subscriptions', brand: 'playstation', sub: 'Essential, Extra and Deluxe', plans: true,
    about: 'These are Ukraine-region plans. Get a new PSN account with PS Plus on it, or add PS Plus to your own Ukraine-region account.',
    regions: [['ukraine', 'Ukraine', 'Ukraine-region PSN account']],
    opts: [['new-account', 'Give me a new account', 'No password needed from you'], ['my-existing-account', 'Add it to my account', 'We need your PSN login and 3 backup codes']], asks: 'psn',
    redeem: ['Sign in on your console with the details we send.', 'Change the PSN password and the email password.', 'Save the backup codes somewhere safe.'] },
  'psn-wallet': { name: 'PSN Wallet', short: 'Wallet', glyph: 'PSN', cat: 'Top-ups', brand: 'playstation', sub: 'USA and Turkey wallet codes',
    about: 'Money for the PlayStation Store. The code has to match your PSN account region.',
    regionLabel: 'Which region is your PSN account?', regions: [['usa', 'USA', 'Store prices show in dollars'], ['turkey', 'Turkey', 'Store prices show in lira (TL)']],
    regionHelp: ['Open PlayStation Store and look at any price.', 'Dollars means USA. Lira (TL) means Turkey.', 'Any other currency? These codes will not work. Ask us first.'],
    redeem: ['Open PlayStation Store, then Redeem code.', 'Or sign in at store.playstation.com and open your profile menu.', 'Enter the code straight away.'] },
  robux: { name: 'Robux', short: 'Robux', glyph: 'Robux', cat: 'Top-ups', sub: 'Codes for any Roblox account', unit: 'Robux', calc: true,
    about: 'The code adds credit to your Roblox account. You then turn the credit into Robux.',
    redeem: ['Go to roblox.com/redeem and log in.', 'Enter the code exactly as shown and tap Redeem.', 'Convert the credit into Robux.'] },
  'xbox-gamepass': { name: 'Xbox Game Pass', short: 'Game Pass', glyph: 'Pass', cat: 'Subscriptions', brand: 'xbox', sub: 'Ultimate, PC, Premium, Essential', plans: true,
    about: 'Pick a plan and a length. Get a new account with it, or renew on the account you already use.',
    opts: [['new-account', 'Give me a new account', 'No password needed from you'], ['renewal-existing-account', 'Renew my account', 'We add it to your Microsoft account']], asks: 'ms',
    redeem: ['Sign in with the Microsoft account we send.', 'Change the account password and the email password.', 'Open Game Pass and start downloading.'] },
  'xbox-games': { name: 'Xbox Games', short: 'Games', glyph: 'Games', cat: 'Games', brand: 'xbox', sub: 'Or ask us for any other game',
    about: 'Two games ready to buy. Want a different one? Ask for a price and we reply on WhatsApp.',
    opts: [['new-account', 'Give me a new account', 'No password needed from you'], ['existing-account', 'Add it to my account', 'We add the game to your Microsoft account']], asks: 'ms', request: true,
    redeem: ['Sign in with the Microsoft account we send.', 'Change the account password and the email password.', 'Find the game under My games.'] },
  exitlag: { name: 'ExitLag', short: 'ExitLag', glyph: 'Exit', cat: 'Subscriptions', sub: '1, 3 or 12 months', months: true,
    about: 'Lower ping on a new ExitLag account, or renew one you bought from us.',
    opts: [['new-account', 'Give me a new account', 'Ready to sign in'], ['renew-my-playless-account', 'Renew my Playless account', 'Only for accounts you bought here']], asks: 'exitlag',
    redeem: ['Sign in to ExitLag with the details we send.', 'Change the password straight away.', 'Pick your game and apply routes.'] },
  'steam-wallet': { name: 'Steam Wallet', short: 'Steam', glyph: 'Steam', cat: 'Top-ups', sub: 'USA and Pakistan accounts',
    about: 'Wallet codes for Steam accounts set to USA or Pakistan.', regions: [['usa-pakistan', 'USA / Pakistan', 'Steam accounts set to USA or Pakistan']],
    redeem: ['In Steam, open Games, then Redeem a Steam Wallet Code.', 'Enter each code we sent.', 'The balance shows at the top right.'] }
};
window.BRANDS = {
  valorant: { name: 'Valorant', of: ['valorant', 'valorant-accounts'], line: 'Points for your account, or a whole account with the skins on it.' },
  playstation: { name: 'PlayStation', of: ['psplus', 'psn-wallet'], line: 'A PS Plus plan, or wallet money to spend on anything in the store.' },
  xbox: { name: 'Xbox', of: ['xbox-gamepass', 'xbox-games'], line: 'Game Pass for hundreds of games, or one game to keep.' }
};
window.CATS = ['Games', 'Top-ups', 'Subscriptions', 'Accounts'];
window.STORE = { wa: '923195039728', waShow: '0319 503 9728', hours: '10am to 11pm', owner: 'Hamza Rehman', daraz: 'https://www.daraz.pk/shop/skyline-traders', mins: 30, max: 10,
  bank: { bank: 'Allied Bank (ABL)', title: 'SAMPLE ACCOUNT NAME', iban: 'PK00 SMPL 0000 0000 0000 0000' } };
