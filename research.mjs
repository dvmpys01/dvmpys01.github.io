export const equineFieldworkPhoto = {
  src: 'equine-fieldwork.jpg',
  width: 720,
  height: 960,
  title: 'Hands-on equine veterinary work',
  alt: 'Park, wearing a green shirt and a long glove, stands beside a horse in a red metal stall.'
};

export const researchCategories = [
  {
    id: 'bovine', name: 'Bovine', number: '01',
    title: 'Embryo production in cattle',
    summary: 'I study how donor variation, egg collection, and culture conditions affect embryo development and pregnancy in Korean native cattle.',
    highlight: {
      title: 'From egg collection to embryo transfer',
      text: 'In the Bovi Tech collaboration, 83 of 176 OPU–IVF transfers resulted in pregnancy (47.2%) in the evaluated cohort.',
      paper: '5nxA0vEk-isC'
    },
    images: [
      {
        src: 'bovine-embryo-microscopy.png', width: 1040, height: 783,
        title: 'Bovine embryos under the microscope',
        alt: 'Several round bovine embryos in an amber microscope field.'
      },
      {
        src: 'bovine-cattle.png', width: 972, height: 729,
        title: 'Cattle in a holding pen',
        alt: 'Two light-brown cattle wearing blue nose rings stand side by side in a barn.'
      }
    ],
    publicationThemes:[
      {id:'embryo-production',title:'Gametes & embryo production',fallback:true},
      {id:'pregnancy',title:'Pregnancy & offspring outcomes',records:['QIV2ME_5wuYC','UebtZRa9Y70C','IjCSPb-OGe4C','Wp0gIr-vW9MC','Se3iqnhoufwC','isC4tDSrTZIC','JV2RwH3_ST0C','k_IJM867U9cC','maZDTaKrznsC','bEWYMUwI8FkC','M3NEmzRMIkIC']},
      {id:'genetics',title:'Genetics & production traits',records:['W7OEmFMy1HYC','M3ejUd6NZC8C','roLk4NBRz8UC','9ZlFYXVOiuMC','YOwf2qJgpHMC']},
      {id:'health',title:'Health & veterinary pharmacology',records:['hqOjcs7Dif8C','L8Ckcad2t8MC','u-x6o8ySG0sC','university-24']}
    ],
  },
  {
    id: 'equine', name: 'Equine', number: '02',
    title: 'Assisted reproduction in horses',
    summary: 'My equine research covers semen preservation, artificial insemination, and embryo transfer. I also collaborate on studies of Jeju horse genetics, temperament, and health.',
    highlight: {
      title: 'Embryo transfer in a riding horse',
      text: 'Our 2017 paper documented Korea’s first successful riding-horse embryo transfer, following the case from embryo collection to the birth of a foal.',
      paper: '8k81kl-MbHgC'
    },
    images: [
      {
        src: 'equine-embryo-transfer-foal.png', width: 886, height: 664,
        title: 'Foal born after embryo transfer',
        alt: 'A brown-and-white foal stands beside a dark mare in a stable.'
      }
    ],
    publicationThemes:[
      {id:'reproduction',title:'Reproduction & semen preservation',fallback:true},
      {id:'genetics',title:'Genetics & temperament',records:['7PzlFSSx8tAC','university-10','mVmsd5A6BfQC','YsMSGLbcyi4C']},
      {id:'health',title:'Health & exercise physiology',records:['UeHWp8X0CEIC','university-6','u5HHmVD_uO8C','hFOr9nPyWt4C','-f6ydRqryjwC','9yKSN-GCB0IC','3fE2CSJIrl8C','university-17','KlAtU1dfN6UC','hC7cP41nSMkC','TQgYirikUcIC']},
      {id:'management',title:'Behavior, production & industry',records:['kNdYIx-mwKoC','W7OEmFMy1HYC','ULOm3_A8WrAC','university-1','4DMP91E08xMC']}
    ],
  },
  {
    id: 'swine', name: 'Swine', number: '03',
    title: 'Swine reproduction and health',
    summary: 'My published work covers porcine embryo culture and compares immune responses after intradermal and intramuscular vaccination in pigs.',
    highlight: {
      title: 'Ongoing work on semen preservation',
      text: 'I evaluate sperm function during liquid storage and after freezing for use in swine breeding.'
    },
    images: [
      {
        src: 'needle-free-device.jpg', width: 1440, height: 1440,
        title: 'MiracleScope needle-free injector',
        alt: 'A blue handheld injection device from the vaccine delivery collaboration.'
      }
    ],
    publicationThemes:[
      {id:'embryo-culture',title:'Porcine embryo culture',records:['_Qo2XoVZTnwC']},
      {id:'vaccination',title:'Vaccination & immune responses',records:['qxL8FJ1GzNcC']}
    ],
  },
  {
    id: 'others', name: 'Others', number: '04',
    title: 'Laboratory methods and comparative biology',
    summary: 'My collaborations include studies of native chicken genetics, neonatal goat blood counts, cold response in earthworms, and factors that affect farm income.',
    highlight: {
      title: 'Comparing mRNA sequencing methods',
      text: 'We compared library preparation kits for the Illumina sequencing platform.',
      paper: 'Zph67rFs4hoC'
    },
    images: [
      {
        src: 'embryo-micromanipulation.jpg', width: 4080, height: 3072,
        title: 'Embryo micromanipulation',
        alt: 'An embryo held between two fine pipettes under a microscope.'
      },
      {
        src: 'sample-preparation.png', width: 844, height: 1125,
        title: 'Sample preparation under a stereomicroscope',
        alt: 'A researcher uses a fine tool to work on a sample in a dish under a stereomicroscope.'
      }
    ],
    publicationThemes:[
      {id:'methods',title:'Molecular methods',records:['Zph67rFs4hoC']},
      {id:'biology',title:'Comparative animal biology',records:['0EnyYjriUFMC','aqlVkmm33-oC','university-21']},
      {id:'agriculture',title:'Agricultural systems',records:['university-2']}
    ],
  }
];
