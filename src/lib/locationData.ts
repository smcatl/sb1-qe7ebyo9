// Sample of countries and states - can be expanded with more data
export const countries = [
  { code: 'US', name: 'United States' },
  { code: 'CA', name: 'Canada' },
  { code: 'GB', name: 'United Kingdom' },
  { code: 'AU', name: 'Australia' },
  { code: 'MX', name: 'Mexico' },
  { code: 'OTHER', name: 'Other' }
];

export const states = {
  US: [
    { code: 'AL', name: 'Alabama' },
    { code: 'AK', name: 'Alaska' },
    { code: 'AZ', name: 'Arizona' },
    { code: 'AR', name: 'Arkansas' },
    { code: 'CA', name: 'California' },
    { code: 'CO', name: 'Colorado' },
    { code: 'CT', name: 'Connecticut' },
    { code: 'DE', name: 'Delaware' },
    { code: 'FL', name: 'Florida' },
    { code: 'GA', name: 'Georgia' },
    { code: 'HI', name: 'Hawaii' },
    { code: 'ID', name: 'Idaho' },
    { code: 'IL', name: 'Illinois' },
    { code: 'IN', name: 'Indiana' },
    { code: 'IA', name: 'Iowa' },
    { code: 'KS', name: 'Kansas' },
    { code: 'KY', name: 'Kentucky' },
    { code: 'LA', name: 'Louisiana' },
    { code: 'ME', name: 'Maine' },
    { code: 'MD', name: 'Maryland' },
    { code: 'MA', name: 'Massachusetts' },
    { code: 'MI', name: 'Michigan' },
    { code: 'MN', name: 'Minnesota' },
    { code: 'MS', name: 'Mississippi' },
    { code: 'MO', name: 'Missouri' },
    { code: 'MT', name: 'Montana' },
    { code: 'NE', name: 'Nebraska' },
    { code: 'NV', name: 'Nevada' },
    { code: 'NH', name: 'New Hampshire' },
    { code: 'NJ', name: 'New Jersey' },
    { code: 'NM', name: 'New Mexico' },
    { code: 'NY', name: 'New York' },
    { code: 'NC', name: 'North Carolina' },
    { code: 'ND', name: 'North Dakota' },
    { code: 'OH', name: 'Ohio' },
    { code: 'OK', name: 'Oklahoma' },
    { code: 'OR', name: 'Oregon' },
    { code: 'PA', name: 'Pennsylvania' },
    { code: 'RI', name: 'Rhode Island' },
    { code: 'SC', name: 'South Carolina' },
    { code: 'SD', name: 'South Dakota' },
    { code: 'TN', name: 'Tennessee' },
    { code: 'TX', name: 'Texas' },
    { code: 'UT', name: 'Utah' },
    { code: 'VT', name: 'Vermont' },
    { code: 'VA', name: 'Virginia' },
    { code: 'WA', name: 'Washington' },
    { code: 'WV', name: 'West Virginia' },
    { code: 'WI', name: 'Wisconsin' },
    { code: 'WY', name: 'Wyoming' },
    { code: 'DC', name: 'District of Columbia' }
  ],
  CA: [
    { code: 'AB', name: 'Alberta' },
    { code: 'BC', name: 'British Columbia' },
    { code: 'MB', name: 'Manitoba' },
    { code: 'NB', name: 'New Brunswick' },
    { code: 'NL', name: 'Newfoundland and Labrador' },
    { code: 'NS', name: 'Nova Scotia' },
    { code: 'NT', name: 'Northwest Territories' },
    { code: 'NU', name: 'Nunavut' },
    { code: 'ON', name: 'Ontario' },
    { code: 'PE', name: 'Prince Edward Island' },
    { code: 'QC', name: 'Quebec' },
    { code: 'SK', name: 'Saskatchewan' },
    { code: 'YT', name: 'Yukon' }
  ],
  MX: [
    { code: 'AGU', name: 'Aguascalientes' },
    { code: 'BCN', name: 'Baja California' },
    { code: 'BCS', name: 'Baja California Sur' },
    { code: 'CAM', name: 'Campeche' },
    { code: 'CHP', name: 'Chiapas' },
    { code: 'CHH', name: 'Chihuahua' },
    { code: 'COA', name: 'Coahuila' },
    { code: 'COL', name: 'Colima' },
    { code: 'DIF', name: 'Ciudad de México' },
    { code: 'DUR', name: 'Durango' },
    { code: 'GUA', name: 'Guanajuato' },
    { code: 'GRO', name: 'Guerrero' },
    { code: 'HID', name: 'Hidalgo' },
    { code: 'JAL', name: 'Jalisco' },
    { code: 'MEX', name: 'Estado de México' },
    { code: 'MIC', name: 'Michoacán' },
    { code: 'MOR', name: 'Morelos' },
    { code: 'NAY', name: 'Nayarit' },
    { code: 'NLE', name: 'Nuevo León' },
    { code: 'OAX', name: 'Oaxaca' },
    { code: 'PUE', name: 'Puebla' },
    { code: 'QUE', name: 'Querétaro' },
    { code: 'ROO', name: 'Quintana Roo' },
    { code: 'SLP', name: 'San Luis Potosí' },
    { code: 'SIN', name: 'Sinaloa' },
    { code: 'SON', name: 'Sonora' },
    { code: 'TAB', name: 'Tabasco' },
    { code: 'TAM', name: 'Tamaulipas' },
    { code: 'TLA', name: 'Tlaxcala' },
    { code: 'VER', name: 'Veracruz' },
    { code: 'YUC', name: 'Yucatán' },
    { code: 'ZAC', name: 'Zacatecas' }
  ]
};

// Cities data with postal codes
export const cities = {
  // United States
  AL: {
    'Birmingham': '35201',
    'Montgomery': '36101',
    'Huntsville': '35801',
    'Mobile': '36601',
    'Tuscaloosa': '35401'
  },
  AK: {
    'Anchorage': '99501',
    'Fairbanks': '99701',
    'Juneau': '99801',
    'Wasilla': '99654',
    'Sitka': '99835'
  },
  AZ: {
    'Phoenix': '85001',
    'Tucson': '85701',
    'Mesa': '85201',
    'Chandler': '85224',
    'Scottsdale': '85251'
  },
  AR: {
    'Little Rock': '72201',
    'Fort Smith': '72901',
    'Fayetteville': '72701',
    'Springdale': '72762',
    'Jonesboro': '72401'
  },
  CA: {
    'Los Angeles': '90001',
    'San Francisco': '94102',
    'San Diego': '92101',
    'Sacramento': '94203',
    'San Jose': '95101',
    'Fresno': '93650',
    'Oakland': '94601',
    'Long Beach': '90802',
    'Bakersfield': '93301',
    'Anaheim': '92801'
  },
  CO: {
    'Denver': '80201',
    'Colorado Springs': '80901',
    'Aurora': '80010',
    'Fort Collins': '80521',
    'Lakewood': '80226'
  },
  CT: {
    'Hartford': '06101',
    'New Haven': '06501',
    'Stamford': '06901',
    'Bridgeport': '06601',
    'Waterbury': '06701'
  },
  DE: {
    'Wilmington': '19801',
    'Dover': '19901',
    'Newark': '19711',
    'Middletown': '19709',
    'Smyrna': '19977'
  },
  FL: {
    'Miami': '33101',
    'Orlando': '32801',
    'Tampa': '33601',
    'Jacksonville': '32201',
    'Tallahassee': '32301',
    'St. Petersburg': '33701',
    'Hialeah': '33010',
    'Port St. Lucie': '34952',
    'Cape Coral': '33904',
    'Fort Lauderdale': '33301'
  },
  GA: {
    'Atlanta': '30301',
    'Savannah': '31401',
    'Augusta': '30901',
    'Columbus': '31901',
    'Macon': '31201',
    'Athens': '30601',
    'Sandy Springs': '30328',
    'Roswell': '30075',
    'Johns Creek': '30097',
    'Albany': '31701'
  },
  HI: {
    'Honolulu': '96801',
    'Hilo': '96720',
    'Kailua': '96734',
    'Kapolei': '96707',
    'Kaneohe': '96744'
  },
  ID: {
    'Boise': '83701',
    'Meridian': '83642',
    'Nampa': '83651',
    'Idaho Falls': '83401',
    'Pocatello': '83201'
  },
  IL: {
    'Chicago': '60601',
    'Aurora': '60501',
    'Rockford': '61101',
    'Joliet': '60431',
    'Naperville': '60540'
  },
  IN: {
    'Indianapolis': '46201',
    'Fort Wayne': '46801',
    'Evansville': '47701',
    'South Bend': '46601',
    'Carmel': '46032'
  },
  IA: {
    'Des Moines': '50301',
    'Cedar Rapids': '52401',
    'Davenport': '52801',
    'Sioux City': '51101',
    'Iowa City': '52240'
  },
  KS: {
    'Wichita': '67201',
    'Overland Park': '66201',
    'Kansas City': '66101',
    'Olathe': '66051',
    'Topeka': '66601'
  },
  KY: {
    'Louisville': '40201',
    'Lexington': '40501',
    'Bowling Green': '42101',
    'Owensboro': '42301',
    'Covington': '41011'
  },
  LA: {
    'New Orleans': '70112',
    'Baton Rouge': '70801',
    'Shreveport': '71101',
    'Lafayette': '70501',
    'Lake Charles': '70601'
  },
  ME: {
    'Portland': '04101',
    'Lewiston': '04240',
    'Bangor': '04401',
    'South Portland': '04106',
    'Auburn': '04210'
  },
  MD: {
    'Baltimore': '21201',
    'Frederick': '21701',
    'Rockville': '20850',
    'Gaithersburg': '20877',
    'Annapolis': '21401'
  },
  MA: {
    'Boston': '02201',
    'Worcester': '01601',
    'Springfield': '01101',
    'Cambridge': '02138',
    'Lowell': '01851'
  },
  MI: {
    'Detroit': '48201',
    'Grand Rapids': '49501',
    'Warren': '48089',
    'Sterling Heights': '48310',
    'Lansing': '48901'
  },
  MN: {
    'Minneapolis': '55401',
    'St. Paul': '55101',
    'Rochester': '55901',
    'Duluth': '55801',
    'Bloomington': '55420'
  },
  MS: {
    'Jackson': '39201',
    'Gulfport': '39501',
    'Southaven': '38671',
    'Hattiesburg': '39401',
    'Biloxi': '39530'
  },
  MO: {
    'Kansas City': '64101',
    'St. Louis': '63101',
    'Springfield': '65801',
    'Columbia': '65201',
    'Independence': '64050'
  },
  MT: {
    'Billings': '59101',
    'Missoula': '59801',
    'Great Falls': '59401',
    'Bozeman': '59715',
    'Helena': '59601'
  },
  NE: {
    'Omaha': '68101',
    'Lincoln': '68501',
    'Bellevue': '68005',
    'Grand Island': '68801',
    'Kearney': '68845'
  },
  NV: {
    'Las Vegas': '89101',
    'Reno': '89501',
    'Henderson': '89002',
    'North Las Vegas': '89030',
    'Sparks': '89431'
  },
  NH: {
    'Manchester': '03101',
    'Nashua': '03060',
    'Concord': '03301',
    'Dover': '03820',
    'Rochester': '03867'
  },
  NJ: {
    'Newark': '07101',
    'Jersey City': '07302',
    'Paterson': '07501',
    'Elizabeth': '07201',
    'Edison': '08817'
  },
  NM: {
    'Albuquerque': '87101',
    'Las Cruces': '88001',
    'Rio Rancho': '87124',
    'Santa Fe': '87501',
    'Roswell': '88201'
  },
  NY: {
    'New York': '10001',
    'Buffalo': '14201',
    'Rochester': '14602',
    'Syracuse': '13201',
    'Albany': '12201',
    'Yonkers': '10701',
    'Schenectady': '12301',
    'Utica': '13501',
    'White Plains': '10601',
    'Binghamton': '13901'
  },
  NC: {
    'Charlotte': '28201',
    'Raleigh': '27601',
    'Greensboro': '27401',
    'Durham': '27701',
    'Winston-Salem': '27101'
  },
  ND: {
    'Fargo': '58102',
    'Bismarck': '58501',
    'Grand Forks': '58201',
    'Minot': '58701',
    'West Fargo': '58078'
  },
  OH: {
    'Columbus': '43201',
    'Cleveland': '44101',
    'Cincinnati': '45201',
    'Toledo': '43601',
    'Akron': '44301'
  },
  OK: {
    'Oklahoma City': '73101',
    'Tulsa': '74101',
    'Norman': '73069',
    'Broken Arrow': '74011',
    'Edmond': '73003'
  },
  OR: {
    'Portland': '97201',
    'Salem': '97301',
    'Eugene': '97401',
    'Gresham': '97030',
    'Hillsboro': '97123'
  },
  PA: {
    'Philadelphia': '19101',
    'Pittsburgh': '15201',
    'Allentown': '18101',
    'Erie': '16501',
    'Reading': '19601'
  },
  RI: {
    'Providence': '02901',
    'Warwick': '02886',
    'Cranston': '02910',
    'Pawtucket': '02860',
    'East Providence': '02914'
  },
  SC: {
    'Columbia': '29201',
    'Charleston': '29401',
    'North Charleston': '29405',
    'Mount Pleasant': '29464',
    'Rock Hill': '29730'
  },
  SD: {
    'Sioux Falls': '57101',
    'Rapid City': '57701',
    'Aberdeen': '57401',
    'Brookings': '57006',
    'Watertown': '57201'
  },
  TN: {
    'Nashville': '37201',
    'Memphis': '38101',
    'Knoxville': '37901',
    'Chattanooga': '37401',
    'Clarksville': '37040'
  },
  TX: {
    'Houston': '77001',
    'Dallas': '75201',
    'Austin': '78701',
    'San Antonio': '78201',
    'Fort Worth': '76101',
    'El Paso': '79901',
    'Arlington': '76001',
    'Corpus Christi': '78401',
    'Plano': '75023',
    'Laredo': '78040'
  },
  UT: {
    'Salt Lake City': '84101',
    'West Valley City': '84119',
    'Provo': '84601',
    'West Jordan': '84084',
    'Orem': '84057'
  },
  VT: {
    'Burlington': '05401',
    'South Burlington': '05403',
    'Rutland': '05701',
    'Essex Junction': '05452',
    'Bennington': '05201'
  },
  VA: {
    'Virginia Beach': '23451',
    'Norfolk': '23501',
    'Chesapeake': '23320',
    'Richmond': '23201',
    'Newport News': '23601'
  },
  WA: {
    'Seattle': '98101',
    'Spokane': '99201',
    'Tacoma': '98401',
    'Vancouver': '98660',
    'Bellevue': '98004'
  },
  WV: {
    'Charleston': '25301',
    'Huntington': '25701',
    'Morgantown': '26501',
    'Parkersburg': '26101',
    'Wheeling': '26003'
  },
  WI: {
    'Milwaukee': '53201',
    'Madison': '53701',
    'Green Bay': '54301',
    'Kenosha': '53140',
    'Racine': '53401'
  },
  WY: {
    'Cheyenne': '82001',
    'Casper': '82601',
    'Laramie': '82070',
    'Gillette': '82716',
    'Rock Springs': '82901'
  },
  DC: {
    'Washington': '20001',
    'Georgetown': '20007',
    'Adams Morgan': '20009',
    'Capitol Hill': '20003',
    'Dupont Circle': '20036'
  },

  // Canada
  AB: {
    'Calgary': 'T2P',
    'Edmonton': 'T5J',
    'Red Deer': 'T4N',
    'Lethbridge': 'T1J',
    'Medicine Hat': 'T1A'
  },
  BC: {
    'Vancouver': 'V6B',
    'Victoria': 'V8W',
    'Surrey': 'V3T',
    'Burnaby': 'V5G',
    'Richmond': 'V6Y'
  },
  MB: {
    'Winnipeg': 'R3B',
    'Brandon': 'R7A',
    'Steinbach': 'R5G',
    'Thompson': 'R8N',
    'Portage la Prairie': 'R1N'
  },
  NB: {
    'Saint John': 'E2L',
    'Moncton': 'E1C',
    'Fredericton': 'E3B',
    'Dieppe': 'E1A',
    'Miramichi': 'E1V'
  },
  NL: {
    'St. Johns': 'A1C',
    'Mount Pearl': 'A1N',
    'Corner Brook': 'A2H',
    'Paradise': 'A1L',
    'Grand Falls-Windsor': 'A2A'
  },
  NS: {
    'Halifax': 'B3J',
    'Dartmouth': 'B2Y',
    'Sydney': 'B1P',
    'Truro': 'B2N',
    'New Glasgow': 'B2H'
  },
  ON: {
    'Toronto': 'M5H',
    'Ottawa': 'K1P',
    'Mississauga': 'L5B',
    'Hamilton': 'L8P',
    'London': 'N6A'
  },
  PE: {
    'Charlottetown': 'C1A',
    'Summerside': 'C1N',
    'Stratford': 'C1B',
    'Cornwall': 'C0A',
    'Montague': 'C0A'
  },
  QC: {
    'Montreal': 'H2Y',
    'Quebec City': 'G1R',
    'Laval': 'H7V',
    'Gatineau': 'J8X',
    'Longueuil': 'J4K'
  },
  SK: {
    'Saskatoon': 'S7K',
    'Regina': 'S4P',
    'Prince Albert': 'S6V',
    'Moose Jaw': 'S6H',
    'Swift Current': 'S9H'
  },
  YT: {
    'Whitehorse': 'Y1A',
    'Dawson City': 'Y0B',
    'Watson Lake': 'Y0A',
    'Haines Junction': 'Y0B',
    'Mayo': 'Y0B'
  },

  // Mexico
  AGU: {
    'Aguascalientes': '20000',
    'Jesús María': '20900',
    'Calvillo': '20800',
    'Rincón de Romos': '20400',
    'Pabellón de Arteaga': '20670'
  },
  BCN: {
    'Tijuana': '22000',
    'Mexicali': '21000',
    'Ensenada': '22800',
    'Rosarito': '22710',
    'Tecate': '21400'
  },
  CHH: {
    'Ciudad Juárez': '32000',
    'Chihuahua': '31000',
    'Delicias': '33000',
    'Cuauhtémoc': '31500',
    'Parral': '33800'
  },
  DIF: {
    'Ciudad de México': '01000',
    'Coyoacán': '04000',
    'Tlalpan': '14000',
    'Iztapalapa': '09000',
    'Benito Juárez': '03100'
  },
  GUA: {
    'León': '37000',
    'Irapuato': '36500',
    'Celaya': '38000',
    'Salamanca': '36700',
    'Guanajuato': '36000'
  },
  JAL: {
    'Guadalajara': '44100',
    'Zapopan': '45010',
    'Tlaquepaque': '45500',
    'Tonalá': '45400',
    'Puerto Vallarta': '48300'
  },
  MEX: {
    'Ecatepec': '55000',
    'Nezahualcóyotl': '57000',
    'Toluca': '50000',
    'Naucalpan': '53000',
    'Tlalnepantla': '54000'
  },
  NLE: {
    'Monterrey': '64000',
    'Guadalupe': '67100',
    'San Nicolás': '66400',
    'Apodaca': '66600',
    'Santa Catarina': '66350'
  },
  PUE: {
    'Puebla': '72000',
    'Tehuacán': '75700',
    'San Martín Texmelucan': '74000',
    'Atlixco': '74200',
    'Huauchinango': '73160'
  },
  QUE: {
    'Querétaro': '76000',
    'San Juan del Río': '76800',
    'Corregidora': '76900',
    'El Marqués': '76246',
    'Tequisquiapan': '76750'
  }
};