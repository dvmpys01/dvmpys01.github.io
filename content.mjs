import {readFileSync} from 'node:fs';
export const profile = {
  name: 'Yongsoo Park', koreanName: '박용수', degree: 'Ph.D. in Veterinary Medicine',
  role: 'Professor · Equine & Companion Animal Science',
  institution: 'Korea National University of Agriculture and Fisheries',
  email: 'dvmpys@korea.kr', phone: '+82 63 238 9291', phoneLink: '+82632389291',
  office: 'Room 206, Equine Industry Training Center',
  address: '1515 Kongjwipatjwi-ro, Deokjin-gu, Jeonju, Jeonbuk, Republic of Korea 54874',
  url: 'https://dvmpys01.github.io',
  source: 'https://www.af.ac.kr/board/post/view.do?boardUid=ff808081944e945801947226eb901ad5&codeUids=ff808081944e9458019472961cc01cb5&orders=ADDT_line:ASC&menuUid=ff8080819416dec901941a202e860123&postUid=d65af65b94e143e9a02b02cecda9c9be'
};

export {researchCategories as research} from './research.mjs';

export const projects = [
  {year:'Ongoing',title:'Swine semen preservation',text:'Development and evaluation of semen-preservation approaches for liquid storage and cryopreservation. Current research in swine reproduction.',partner:'Current R&D',area:'Swine reproduction'},
  {year:'2021–2023',title:'Needle-free intradermal vaccination',text:'Evaluation of the efficacy and safety of PCV2/Mycoplasma vaccines and needle-free injection devices.',partner:'IPET',area:'Animal health'},
  {year:'2019–2021',title:'From ovum pick-up to embryo production',text:'Development and evaluation of individual-cow embryo production using ovum pick-up and in vitro fertilization (OPU–IVF).',partner:'IPET',area:'Reproduction'},
  {year:'2019–2020',title:'Selecting safer riding horses',text:'Development of an early-selection system based on genetic assessment of temperament.',partner:'Korea Racing Authority',area:'Equine science'},
  {year:'2021–2022',title:'A framework for equestrian competition',text:'Development of a systematic competition-management framework to broaden participation in the equine industry.',partner:'Korea Racing Authority',area:'Equine industry'},
  {year:'2014–2016',title:'A breeding foundation for riding horses',text:'Establishing a riding-horse production base using artificial insemination.',partner:'Korea Racing Authority',area:'Reproduction'},
  {year:'2009–2016',title:'Conserving Ulleung Chikso cattle',text:'Conservation of genetic resources and development of a propagation base for Korea’s indigenous brindle cattle.',partner:'Ulleung Agricultural Technology Center',area:'Genetic resources'},
  {year:'2018–2019',title:'NongHyup Horseland development study',text:'Planning research for establishing NongHyup Horseland.',partner:'National Agricultural Cooperative Federation',area:'Equine industry'},
  {year:'2018–2019',title:'Needle-free foot-and-mouth disease vaccination',text:'Experimental-animal evaluation of a simplified needle-free device for foot-and-mouth disease vaccine delivery.',partner:'IPET',area:'Animal health'},
  {year:'2018',title:'Jangsu equine-industry district planning',text:'Planning for designation of an equine-industry special district and a management model for an equestrian leisure park.',partner:'Jangsu County',area:'Equine industry'},
  {year:'2017',title:'Animal biotechnology cluster planning',text:'Development of the basic plan for a national animal-biotechnology support cluster.',partner:'Gyeongsangbuk-do',area:'Industry development'},
  {year:'2016–2017',title:'Horses for therapeutic riding',text:'Research on production, training, certification, and empirical evaluation of horses for therapeutic riding.',partner:'IPET',area:'Equine science'},
  {year:'2016–2018',title:'Pregnancy diagnostics in cattle',text:'Establishing analytical criteria for a diagnostic device using bovine pregnancy hormones.',partner:'IPET',area:'Reproduction'},
  {year:'2011–2013',title:'Domestic riding-horse breeding programs',text:'Development of production and breeding programs for domestically bred riding horses.',partner:'Rural Development Administration',area:'Reproduction'},
  {year:'2011–2013',title:'Chikso sire evaluation',text:'Development of sire-evaluation models and breeding-stock selection techniques for Gyeongbuk Chikso cattle.',partner:'Rural Development Administration',area:'Genetic resources'},
  {year:'2009–2011',title:'Assisted reproduction in riding horses',text:'Development of riding-horse production techniques using artificial insemination and embryo transfer.',partner:'IPET',area:'Reproduction'}
];

// All 69 Scholar entries, plus seven additional university-profile records.
export const publications = JSON.parse(readFileSync(new URL('./publications.json', import.meta.url), 'utf8'));

export const experience = [
  {date:'2013–present',title:'Professor',place:'Equine & Companion Animal Science',detail:profile.institution},
  {date:'2001–2013',title:'Researcher, Hanwoo Research Laboratory',place:'Gyeongsangbuk-do Livestock Research Institute'},
  {date:'1997–2000',title:'Researcher, Feed & Livestock Research Institute',place:'National Livestock Cooperative Federation / NongHyup'}
];
export const education = [
  {date:'2007',title:'Research appointment',place:'Animal Reproduction and Biotechnology Laboratory, Colorado State University'},
  {date:'2001–2004',title:'Ph.D., Veterinary Medicine',place:'Kyungpook National University'},
  {date:'Graduate training',title:'M.S., Veterinary Medicine',place:'Kyungpook National University'},
  {date:'Undergraduate training',title:'Veterinary Medicine',place:'Kyungpook National University'}
];
export const service = [
  {date:'Academic leadership',title:'Academic & student affairs',place:profile.institution},
  {date:'2022–present',title:'Editor-in-Chief',place:'Journal of Practical Agriculture and Fisheries Research'},
  {title:'Editorial and academic service',place:'Editorial roles in Korean embryo-transfer and developmental-biology societies; council service in animal reproduction.'},
  {title:'National Competency Standards',place:'Writing committee: breeding-stock reproduction and disease management.'}
];
export const patents = [
  {title:'Colostrum sterilization device with a UV module',status:'Patent application · 2020',number:'10-2020-0138930'},
  {title:'Genetic markers for identifying Jeju horses',status:'Registered · 2022'},
  {title:'AR gene markers for horse temperament',status:'Registered · 2018',number:'10-1902481'},
  {title:'MAOA gene markers for horse temperament',status:'Registered · 2018',number:'10-1902482'},
  {title:'Ovarian ligation device for large animals',status:'Registered',number:'10-1194372'},
  {title:'Plug for embryo cryopreservation straws',status:'Registered'},
  {title:'Artificial insemination training device',status:'Patent application',number:'10-2010-0040266'},
  {title:'Temperature-controlled carrier for insemination and embryo-transfer instruments',status:'Registered'}
];
