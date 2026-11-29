const staxFields = {
  prefixInput: 'Call No. Prefix',
  middleInput: 'Call No. Middle',
  circDropdown: 'Item Circulation Class',
  reportDropdown: 'Item Report Class',
  locationDropdown: 'Physical Location',
  filterPlaceholder: 'Filter list...'
};

const circTypeLabels = {
  '1': 'Regular Circulation', '104': 'DVD/Video', '107': 'Online', '108': 'Reference',
  '109': 'ILL Items', '110': 'AV Equipment', '111': 'Children/Middle Grade',
  '112': 'New Adult Fiction/Magazine', '113': 'Video Games', '114': 'LoT - Adult',
  '116': 'Laptop', '117': 'DVD New', '118': 'E-Reader Device', '119': 'DVD-info',
  '120': 'Express', '121': 'Board Game', '122': 'Puzzle', '123': 'Doll',
  '124': 'Kitchen Items', '125': 'Kit', '126': 'Undefined',
  '127': 'In-House Only Checkout', '131': 'LoT'
};

const reportClassLabels = {
  '1': '000 - 099', '2': '100 - 199', '3': '200 - 299', '4': '300 - 399', '5': '400 - 499',
  '6': '500 - 599', '7': '600 - 699', '8': '700 - 799', '9': '800 - 899', '10': '900 - 999',
  '11': 'Biography', '12': 'Adult Fiction', '13': 'E Bio', '17': 'Large Print',
  '100': 'DVD', '103': 'Board Book', '107': 'Middle Grade Non Fiction',
  '108': 'Middle Grade Biography', '109': 'Middle Grade Fiction', '114': 'Undefined',
  '116': 'eBook', '117': 'Reference', '125': 'ILL Items', '126': 'Young Adult Fiction',
  '127': 'Young Adult Non Fiction', '128': 'New Book', '129': 'DVD-Youth', '130': 'CD Musical',
  '131': 'Easy Book', '132': 'E Non-Fic', '133': 'Easy Reader', '134': 'Equipment',
  '135': 'Game', '136': 'Graphic Novel', '137': 'Info-File', '138': 'Kit', '139': 'Magazine',
  '140': 'Microform', '143': 'Local and Family History', '144': 'Christmas',
  '146': 'Adult CD Book', '149': 'E-Reader Device', '150': 'Young Adult Audiobook',
  '151': 'Middle Grade Audiobook', '152': 'Juvenile Magazine', '154': 'New DVD',
  '155': 'DVD-Info', '156': 'Video Game', '157': 'Young Adult Graphic Novel',
  '158': 'Middle Grade Graphic Novel', '159': 'Rare Book', '161': 'Newspaper',
  '162': 'Car Travel Kits', '163': 'Memory Kits', '164': 'Household Items',
  '165': 'Outdoor Equipment', '166': 'Storyreaders', '167': 'American Girl Dolls',
  '168': 'Magna Tiles', '169': 'STEAM Toys', '170': 'Literacy Kits', '171': 'AV Equipment',
  '172': 'Arts / Crafts', '173': 'Picture Book - All Things Sparkly',
  '174': 'Picture Book - Animals and Pets', '175': 'Picture Book - Bedtime and Other Stories',
  '176': 'Picture Book - Biography', '177': 'Picture Book - Celebrations',
  '178': 'Picture Book - Concepts', '179': 'Picture Book - Favorites',
  '180': 'Picture Book - Folktales', '181': 'Picture Book - Growing Up',
  '182': 'Picture Book - Our World', '183': 'Picture Book - Rhymes and Songs',
  '184': 'Picture Book - Science and Nature', '185': 'Picture Book - Things That Go',
  '186': 'Picture Book - Vox', '187': 'Halloween',
  '188': 'Middle Grade Fiction - Novels In Verse', '189': 'Middle Grade Fiction - Adventure',
  '190': 'Middle Grade Fiction - Animals', '191': 'Middle Grade Fiction - Classics',
  '192': 'Middle Grade Fiction - Entertainment', '193': 'Middle Grade Fiction - Fantasy',
  '194': 'Middle Grade Fiction - Historical', '195': 'Middle Grade Fiction - Mystery',
  '196': 'Middle Grade Fiction - Realistic', '197': 'Middle Grade Fiction - Scary',
  '198': 'Middle Grade Fiction - Sci-Fi', '199': 'Middle Grade Fiction - Sports'
};

const locationLabels = {
  '101': 'Internet', '102': 'DVD', '104': 'Adult Graphic Novel', '105': 'Bookmobile',
  '106': 'Bookclub', '107': 'Christmas', '113': 'Information Desk',
  '120': 'Picture Book - Biography', '122': 'Youth Non-Fiction', '123': 'Express',
  '124': 'RPG Books', '126': 'Middle Grade Audiobook', '127': 'Middle Grade Fiction',
  '128': 'Discard J-MAGAZINE', '129': 'Middle Grade Graphic Novel',
  '130': 'Local and Family History', '131': 'Large Print', '132': 'Magazine Back Issue',
  '133': 'Current Magazine', '134': 'New Fiction', '135': 'New DVD', '136': 'Non-Fiction',
  '137': 'Oversize Picture Book', '138': 'Picture Book - Animals and Pets',
  '139': 'Picture Book - Bedtime and Other Stories', '140': 'Picture Book - Celebrations',
  '141': 'Picture Book - Concepts', '142': 'Picture Book - Favorites',
  '143': 'Picture Book - Folktales', '144': 'Picture Book - Things That Go',
  '145': 'Picture Book - Growing Up', '146': 'Picture Book - Rhymes and Songs',
  '147': 'Picture Book - Science and Nature', '148': 'Picture Book - All Things Sparkly',
  '149': 'Picture Book - Our World', '150': 'Picture Book', '151': 'Early Reader',
  '152': 'Staff Area', '153': 'Young Adult Audiobook', '154': 'Young Adult Fiction',
  '155': 'Young Adult Graphic Novel', '156': 'Biography', '157': 'Fiction', '158': 'Office',
  '159': 'Adult Audiobook', '160': 'Board Book', '161': 'Board Game', '162': 'Car Kit',
  '163': 'Documentary', '164': 'Doll', '165': 'E-Reader Device', '166': 'Library of Things',
  '167': 'Literacy Kit', '168': 'New Adult Graphic Novel', '169': 'New Biography',
  '170': 'New Middle Grade Books', '171': 'New Non-Fiction', '172': 'New Young Adult Books',
  '174': 'New Youth Non-Fiction', '175': 'Outdoor Equipment', '176': 'Puzzle', '177': 'Rare',
  '180': 'Video Game', '182': 'Magna-Tile Kit', '183': 'Undefined',
  '185': "Children's Board Game", '186': 'Middle Grade Board Game', '187': 'Youth Board Game',
  '188': 'New Large Print', '189': 'Picture Book - Vox', '190': 'Memory Kit', '191': 'Halloween'
};

const bookTypes = {
  'Adult Biography': {
    new: { circType: '1', reportClass: '11', callNumberPrefix: 'New Biography - ', physicalLocation: '169' },
    old: { circType: '1', reportClass: '11', callNumberPrefix: 'Biography - ', physicalLocation: '156' }
  },
  'Adult Fiction': {
    new: { circType: '112', reportClass: '12', callNumberPrefix: 'New Fiction - ', physicalLocation: '134' },
    old: { circType: '1', reportClass: '12', callNumberPrefix: 'Fiction - ', physicalLocation: '157' }
  },
  'Adult Graphic Novel': {
    new: { circType: '1', reportClass: '136', callNumberPrefix: 'New Adult Graphic Novel - ', physicalLocation: '168' },
    old: { circType: '1', reportClass: '136', callNumberPrefix: 'Adult Graphic Novel - ', physicalLocation: '104' }
  },
  'Adult Nonfiction': {
    new: { circType: '1', reportClass: '1', callNumberPrefix: 'New Non-Fiction - ', physicalLocation: '171' },
    old: { circType: '1', reportClass: '1', callNumberPrefix: 'Non-Fiction - ', physicalLocation: '136' }
  },
  "Children's DVD Fiction": {
    new: { circType: '117', reportClass: '129', callNumberPrefix: 'New DVD - ', physicalLocation: '135' },
    old: { circType: '104', reportClass: '129', callNumberPrefix: 'DVD - ', physicalLocation: '102' }
  },
  'DVD Adult Fiction': {
    new: { circType: '117', reportClass: '100', callNumberPrefix: 'New DVD - ', physicalLocation: '135' },
    old: { circType: '104', reportClass: '100', callNumberPrefix: 'DVD - ', physicalLocation: '102' }
  },
  'DVD Documentary': {
    new: { circType: '117', reportClass: '155', callNumberPrefix: 'New DVD - ', physicalLocation: '135' },
    old: { circType: '119', reportClass: '155', callNumberPrefix: 'Documentary - ', physicalLocation: '163' }
  },
  'Large Print Fiction': {
    new: { circType: '1', reportClass: '17', callNumberPrefix: 'New Large Print - ', physicalLocation: '188' },
    old: { circType: '1', reportClass: '17', callNumberPrefix: 'Large Print - ', physicalLocation: '131' }
  },
  'Largeprint Biography': {
    new: { circType: '1', reportClass: '11', callNumberPrefix: 'New Biography - ', physicalLocation: '169' },
    old: { circType: '1', reportClass: '11', callNumberPrefix: 'Biography - ', physicalLocation: '156' }
  },
  'Largeprint Non-Fiction': {
    new: { circType: '1', reportClass: '1', callNumberPrefix: 'New Non-Fiction - ', physicalLocation: '171' },
    old: { circType: '1', reportClass: '1', callNumberPrefix: 'Non-Fiction - ', physicalLocation: '136' }
  },
  'Middle Grade Biography': {
    new: { circType: '111', reportClass: '108', callNumberPrefix: 'New Middle Grade Books - ', physicalLocation: '170' },
    old: { circType: '111', reportClass: '108', callNumberPrefix: 'Biography - ', physicalLocation: '156' }
  },
  'Middle Grade Fiction': {
    new: { circType: '111', reportClass: '109', callNumberPrefix: 'New Middle Grade Books - ', physicalLocation: '170' },
    old: { circType: '111', reportClass: '109', callNumberPrefix: 'Middle Grade Fiction - ', physicalLocation: '127' }
  },
  'Middle Grade Graphic Novel': {
    new: { circType: '111', reportClass: '158', callNumberPrefix: 'New Middle Grade Books - ', physicalLocation: '170' },
    old: { circType: '111', reportClass: '158', callNumberPrefix: 'Middle Grade Graphic Novel - ', physicalLocation: '129' }
  },
  'RPG Books': {
    new: { circType: '1', reportClass: '135', callNumberPrefix: 'RPG Books - ', physicalLocation: '124' },
    old: { circType: '1', reportClass: '135', callNumberPrefix: 'RPG Books - ', physicalLocation: '124' }
  },
  'Young Adult Biography': {
    new: { circType: '1', reportClass: '11', callNumberPrefix: 'New Young Adult Books - ', physicalLocation: '172' },
    old: { circType: '1', reportClass: '11', callNumberPrefix: 'Biography - ', physicalLocation: '156' }
  },
  'Young Adult Fiction': {
    new: { circType: '1', reportClass: '126', callNumberPrefix: 'New Young Adult Books - ', physicalLocation: '172' },
    old: { circType: '1', reportClass: '126', callNumberPrefix: 'Young Adult Fiction - ', physicalLocation: '154' }
  },
  'Young Adult Graphic Novel': {
    new: { circType: '1', reportClass: '157', callNumberPrefix: 'New Young Adult Books - ', physicalLocation: '172' },
    old: { circType: '1', reportClass: '157', callNumberPrefix: 'Young Adult Graphic Novel - ', physicalLocation: '155' }
  },
  'Young Adult Non-Fiction': {
    new: { circType: '1', reportClass: '127', callNumberPrefix: 'New Young Adult Books - ', physicalLocation: '172' },
    old: { circType: '1', reportClass: '1', callNumberPrefix: 'Non-Fiction - ', physicalLocation: '136' }
  },
  'Youth Non-Fiction': {
    new: { circType: '111', reportClass: '1', callNumberPrefix: 'New Youth Non-Fiction - ', physicalLocation: '174' },
    old: { circType: '111', reportClass: '1', callNumberPrefix: 'Youth Non-Fiction - ', physicalLocation: '122' }
  }
};

const lotTypes = {
  'American Girl Dolls': { reportClass: '167' },
  'Arts / Crafts': { reportClass: '172' },
  'AV Equipment': { reportClass: '165' },
  'Car Kits': { reportClass: '162' },
  'Cooking/Baking': { reportClass: '164' },
  'E-Readers': { reportClass: '149' },
  'Literacy Kits': { reportClass: '170' },
  'Magna Tiles': { reportClass: '168' },
  'Memory Kits': { reportClass: '163' },
  'Outdoor Equipment': { reportClass: '165' },
  'Story Readers': { reportClass: '166' },
  'Technology Learning Devices': { reportClass: '169' }
};

const singleEntryTypes = {
  'Adult Audiobook': { circType: '1', reportClass: '146', callNumberPrefix: 'Adult Audiobook - ', physicalLocation: '159' },
  'Board Book': { circType: '111', reportClass: '103', callNumberPrefix: 'Board Book - ', physicalLocation: '160' },
  'Board Game - Adult': { circType: '121', reportClass: '135', callNumberPrefix: 'Board Game - ', callNumberMiddle: 'BOARD GAME', physicalLocation: '161' },
  'Board Game - Youth': { circType: '121', reportClass: '135', callNumberPrefix: 'Youth Board Game - ', callNumberMiddle: 'BOARD GAME', physicalLocation: '187' },
  'Bookclub': { circType: '1', reportClass: '', callNumberPrefix: 'Bookclub - ', physicalLocation: '106' },
  'Christmas': { circType: '111', reportClass: '144', callNumberPrefix: 'Christmas - Ask Staff - ', physicalLocation: '107' },
  'Current Magazine': { circType: '112', reportClass: '139', callNumberPrefix: 'Current Magazine - ', physicalLocation: '133' },
  'Early Reader': { circType: '111', reportClass: '133', callNumberPrefix: 'Early Reader - ', physicalLocation: '151' },
  'Express Checkout Books': { circType: '120', reportClass: '', callNumberPrefix: 'Express - ', physicalLocation: '123' },
  'Local/Family History': { circType: '1', reportClass: '143', callNumberPrefix: 'Local and Family History - ', physicalLocation: '130' },
  'Magazine Back Issue': { circType: '112', reportClass: '139', callNumberPrefix: 'Magazine Back Issue - ', physicalLocation: '132' },
  'Middle Grade Audiobook': { circType: '111', reportClass: '151', callNumberPrefix: 'Middle Grade Audiobook - ', physicalLocation: '126' },
  'Oversize Picture Book': { circType: '1', reportClass: '131', callNumberPrefix: 'Oversize Picture Book - ', physicalLocation: '137' },
  'Puzzle': { circType: '122', reportClass: '135', callNumberPrefix: 'Puzzle - ', physicalLocation: '176' },
  'Rare': { circType: '108', reportClass: '117', callNumberPrefix: 'Rare - ', physicalLocation: '177' },
  'Video Game': { circType: '113', reportClass: '156', physicalLocation: '180' },
  'Young Adult Audiobook': { circType: '1', reportClass: '150', callNumberPrefix: 'Young Adult Audiobook - ', physicalLocation: '153' }
};

const videoGameOptions = [
  { name: 'Nintendo Wii', prefix: 'Video Game - Nintendo Wii - ' },
  { name: 'Nintendo Switch', prefix: 'Video Game - Nintendo Switch - ' },
  { name: 'Nintendo Switch 2', prefix: 'Video Game - Nintendo Switch 2 - ' },
  { name: 'PS4', prefix: 'Video Game - PS4 - ' },
  { name: 'PS5', prefix: 'Video Game - PS5 - ' }
];

const pictureBookOptions = [
  { value: '150', name: 'All Things Sparkly', prefix: 'Picture - All Things Sparkly - ', reportClass: '173' },
  { value: '150', name: 'Animals and Pets', prefix: 'Picture - Animals and Pets - ', reportClass: '174' },
  { value: '150', name: 'Bedtime and Other Stories', prefix: 'Picture - Bedtime and Other - ', reportClass: '175' },
  { value: '120', name: 'Biography', prefix: 'Picture - Biography - ', reportClass: '176' },
  { value: '150', name: 'Celebrations', prefix: 'Picture - Celebrations - ', reportClass: '177' },
  { value: '150', name: 'Concepts', prefix: 'Picture - Concepts - ', reportClass: '178' },
  { value: '150', name: 'Favorites', prefix: 'Picture - Favorites - ', reportClass: '179' },
  { value: '150', name: 'Folktales', prefix: 'Picture - Folktales - ', reportClass: '180' },
  { value: '150', name: 'Growing Up', prefix: 'Picture - Growing Up - ', reportClass: '181' },
  { value: '191', name: 'Halloween', prefix: 'Halloween - Ask Staff - ', reportClass: '187' },
  { value: '150', name: 'Our World', prefix: 'Picture - Our World - ', reportClass: '182' },
  { value: '189', name: 'Vox', prefix: 'Picture - Vox - ', reportClass: '186' },
  { value: '150', name: 'Rhymes and Songs', prefix: 'Picture - Rhymes and Songs - ', reportClass: '183' },
  { value: '150', name: 'Science and Nature', prefix: 'Picture - Science and Nature - ', reportClass: '184' },
  { value: '150', name: 'Things That Go', prefix: 'Picture - Things That Go - ', reportClass: '185' }
].sort((a, b) => a.name.localeCompare(b.name));

const mgGenres = [
  { name: 'Adventure', reportClass: '189', prefix: 'Middle Grade - Adventure - ' },
  { name: 'Animals', reportClass: '190', prefix: 'Middle Grade - Animals - ' },
  { name: 'Classics', reportClass: '191', prefix: 'Middle Grade - Classics - ' },
  { name: 'Entertainment', reportClass: '192', prefix: 'Middle Grade - Entertainment - ' },
  { name: 'Fantasy', reportClass: '193', prefix: 'Middle Grade - Fantasy - ' },
  { name: 'Historical', reportClass: '194', prefix: 'Middle Grade - Historical - ' },
  { name: 'Mystery', reportClass: '195', prefix: 'Middle Grade - Mystery - ' },
  { name: 'Novels In Verse', reportClass: '188', prefix: 'Middle Grade - Novels In Verse - ' },
  { name: 'Realistic', reportClass: '196', prefix: 'Middle Grade - Realistic - ' },
  { name: 'Scary', reportClass: '197', prefix: 'Middle Grade - Scary - ' },
  { name: 'Sci-Fi', reportClass: '198', prefix: 'Middle Grade - Sci-Fi - ' },
  { name: 'Sports', reportClass: '199', prefix: 'Middle Grade - Sports - ' }
];

function createSubMenuNewOld(bookTypeName) {
  createFilterableMenu('Select ' + bookTypeName + ' Status', [
    { name: 'New', action: () => setFields(bookTypes[bookTypeName].new) },
    { name: 'Old', action: () => setFields(bookTypes[bookTypeName].old) }
  ]);
}

function createSubMenuMiddleGradeGenres(isNew) {
  const base = bookTypes['Middle Grade Fiction'][isNew ? 'new' : 'old'];
  createFilterableMenu('Select Middle Grade Genre', mgGenres.map(g => ({
    name: g.name,
    action: () => setFields({
      circType: base.circType,
      reportClass: g.reportClass,
      callNumberPrefix: isNew ? base.callNumberPrefix : g.prefix,
      physicalLocation: base.physicalLocation
    })
  })));
}

function createSubMenuMiddleGradeStatus() {
  createFilterableMenu('Select Status', [
    { name: 'New', action: () => createSubMenuMiddleGradeGenres(true) },
    { name: 'Old', action: () => createSubMenuMiddleGradeGenres(false) }
  ]);
}

function createSubMenuPictureBook() {
  createFilterableMenu('Select Picture Book Location', pictureBookOptions.map(o => ({
    name: o.name,
    action: () => setFields({
      circType: '111',
      reportClass: o.reportClass,
      callNumberPrefix: o.prefix,
      physicalLocation: o.value
    }, true)
  })));
}

function createSubMenuVideoGame() {
  const base = singleEntryTypes['Video Game'];
  createFilterableMenu('Select Video Game Console', videoGameOptions.map(o => ({
    name: o.name,
    action: () => setFields({
      circType: base.circType,
      reportClass: base.reportClass,
      callNumberPrefix: o.prefix,
      physicalLocation: base.physicalLocation
    })
  })));
}

function createSubMenuLocalFamilyHistory() {
  const oldSettings = singleEntryTypes['Local/Family History'];
  const newSettings = {
    circType: oldSettings.circType,
    reportClass: oldSettings.reportClass,
    callNumberPrefix: 'New Non-Fiction - ',
    physicalLocation: '171',
    alert: "Please write 'LFH' under the barcode in the book."
  };
  createFilterableMenu('Select Local/Family History Status', [
    { name: 'New', action: () => setFields(newSettings) },
    { name: 'Old', action: () => setFields(oldSettings) }
  ]);
}

function createSubMenuBoardGame() {
  createFilterableMenu('Select Board Game Type', [
    { name: 'Adult', action: () => setFields(singleEntryTypes['Board Game - Adult']) },
    { name: 'Youth', action: () => setFields(singleEntryTypes['Board Game - Youth']) }
  ]);
}

function createSubMenuLoT() {
  const names = Object.keys(lotTypes).sort((a, b) => a.localeCompare(b));
  createFilterableMenu('Select Library of Things Item', names.map(name => ({
    name,
    action: () => {
      const rc = lotTypes[name].reportClass;
      createFilterableMenu('Select LoT Type for ' + name, [
        { name: 'Adult', action: () => setFields({ circType: '114', reportClass: rc, callNumberPrefix: 'Library of Things - ', physicalLocation: '166' }) },
        { name: 'General', action: () => setFields({ circType: '131', reportClass: rc, callNumberPrefix: 'Library of Things - ', physicalLocation: '166' }) }
      ]);
    }
  })));
}

function createMainMenu() {
  const menuItems = [];
  Object.keys(bookTypes).forEach(typeName => {
    if (typeName === 'Middle Grade Fiction') {
      menuItems.push({ name: typeName, action: createSubMenuMiddleGradeStatus });
    } else {
      menuItems.push({ name: typeName, action: () => createSubMenuNewOld(typeName) });
    }
  });
  Object.keys(singleEntryTypes).forEach(typeName => {
    if (typeName === 'Video Game') {
      menuItems.push({ name: typeName, action: createSubMenuVideoGame });
    } else if (typeName === 'Board Game - Adult' || typeName === 'Board Game - Youth') {
      return;
    } else if (typeName === 'Local/Family History') {
      menuItems.push({ name: typeName, action: createSubMenuLocalFamilyHistory });
    } else {
      menuItems.push({ name: typeName, action: () => setFields(singleEntryTypes[typeName]) });
    }
  });
  menuItems.push({ name: 'Board Game', action: createSubMenuBoardGame });
  menuItems.push({ name: 'Library of Things', action: createSubMenuLoT });
  menuItems.push({ name: 'Picture Book', action: createSubMenuPictureBook });
  menuItems.sort((a, b) => a.name.localeCompare(b.name));
  createFilterableMenu('Select Cataloging Type', menuItems, true);
}

registerStaxConfig({ staxFields, circTypeLabels, reportClassLabels, locationLabels });
createMainMenu();