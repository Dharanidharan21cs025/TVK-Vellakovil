export interface WardInfo {
  wardNumber: number;
  villagesTa: string[];
  villagesEn: string[];
}

export interface PanchayatInfo {
  id: string;
  nameTa: string;
  nameEn: string;
  code: string;
  totalWards: number;
  wards: WardInfo[];
}

export const VELLAKOVIL_EAST_PANCHAYATS: PanchayatInfo[] = [
  {
    id: 'velampalayam',
    nameTa: 'வேலம்பாளையம் ஊராட்சி',
    nameEn: 'Velampalayam Panchayat',
    code: '644608',
    totalWards: 12,
    wards: [
      {
        wardNumber: 1,
        villagesTa: ['முருகம் பாளையம்', 'செல்வா நகர்', 'EB நகர்'],
        villagesEn: ['Murugam Palayam', 'Selva Nagar', 'EB Nagar'],
      },
      {
        wardNumber: 2,
        villagesTa: ['அத்தப்பம் பாளையம் புதூர்', 'ரங்கப்பாளையம் காடு', 'ராமநாதபுரம்', 'வாய்க்கால் மேட்டுப்புதூர்'],
        villagesEn: ['Athappam Palayam Pudur', 'Rangappalayam Kadu', 'Ramanathapuram', 'Vaikkal Mettuppudur'],
      },
      {
        wardNumber: 3,
        villagesTa: ['முத்துமங்கலம்', 'சாந்தலிங்கபுரம்', 'நம்பகவுண்டன் பாளையம்'],
        villagesEn: ['Muthumangalam', 'Santhalingapuram', 'Nambagoundan Palayam'],
      },
      {
        wardNumber: 4,
        villagesTa: ['வேலம்பாளையம்', 'கரையூர்'],
        villagesEn: ['Velampalayam', 'Karaiyur'],
      },
      {
        wardNumber: 5,
        villagesTa: ['வேலம்பாளையம்'],
        villagesEn: ['Velampalayam'],
      },
      {
        wardNumber: 6,
        villagesTa: ['பெரியகாங்கயம் பாளையம்', 'சின்ன காங்கயம் பாளையம்'],
        villagesEn: ['Periyakangayam Palayam', 'Chinna Kangayam Palayam'],
      },
      {
        wardNumber: 7,
        villagesTa: ['செல்வக்குமார கவுண்டன் வலசு', 'பூமாண்டான் வலசு'],
        villagesEn: ['Selvakumara Goundan Valasu', 'Poomandan Valasu'],
      },
      {
        wardNumber: 8,
        villagesTa: ['பெரியாத்திப் பாளையம்', 'வள்ளி அம்மாள் நகர்', 'சின்னாத்தி பாளையம்'],
        villagesEn: ['Periyathip Palayam', 'Valli Ammal Nagar', 'Chinnathi Palayam'],
      },
      {
        wardNumber: 9,
        villagesTa: ['கருந்தேவி கவுண்டன் புதூர்', 'வெள்ளியங்காட்டு வலசு'],
        villagesEn: ['Karunthevi Goundan Pudur', 'Velliyangattu Valasu'],
      },
      {
        wardNumber: 10,
        villagesTa: ['மங்களப் பட்டி', 'SMR காலணி'],
        villagesEn: ['Mangalappatti', 'SMR Colony'],
      },
      {
        wardNumber: 11,
        villagesTa: ['மூத்தாம்பாளையம்', 'ராமமூர்த்தி நகர்'],
        villagesEn: ['Mootham Palayam', 'Ramamoorthi Nagar'],
      },
      {
        wardNumber: 12,
        villagesTa: ['செல்லப்பம் பாளையம்', 'கந்தசாமி பாளையம்', 'கோவில் பாளையம்', 'பொன்னாபுரம்'],
        villagesEn: ['Sellappam Palayam', 'Kanthasamy Palayam', 'Kovil Palayam', 'Ponnapuram'],
      },
    ],
  },
  {
    id: 'velappanayakkanvalasu',
    nameTa: 'வேலப்பநாயக்கன் வலசு ஊராட்சி',
    nameEn: 'Velappanayakkanvalasu Panchayat',
    code: '0069',
    totalWards: 12,
    wards: [
      {
        wardNumber: 1,
        villagesTa: ['சக்தி பாளையம்', 'KV பழனிசாமி நகர்'],
        villagesEn: ['Sakthi Palayam', 'KV Palanisamy Nagar'],
      },
      {
        wardNumber: 2,
        villagesTa: ['குருக்கத்தி', 'கோட்டவலசு', 'KVP நகர்'],
        villagesEn: ['Kurukkathi', 'Kottavalasu', 'KVP Nagar'],
      },
      {
        wardNumber: 3,
        villagesTa: ['பெரிய தோட்டம்', 'சேனாபதிபாளையம் (மேற்கு)', 'சேனாபதிபாளையம் (கிழக்கு)', 'காந்திபுரம் (தெற்கு)', 'காந்திபுரம் (வடக்கு)'],
        villagesEn: ['Periya Thottam', 'Senapathipalayam West', 'Senapathipalayam East', 'Gandhipuram South', 'Gandhipuram North'],
      },
      {
        wardNumber: 4,
        villagesTa: ['கொங்கு நகர்', 'கருப்பன் வலசு', 'வேலாயுத கவுண்டன் புதூர்', 'சிபி நகர்', 'வேதவிநாயகர் நகர்', 'வாய்க்கால் மேட்டுப்புதூர்'],
        villagesEn: ['Kongu Nagar', 'Karuppan Valasu', 'Velayutha Gounden Pudur', 'CB Nagar', 'Vethavinayagar Nagar', 'Vaikkal Mettuppudur'],
      },
      {
        wardNumber: 5,
        villagesTa: ['கொங்கு நகர் (தெற்கு)', 'ராமலிங்கபுரம் (மேற்கு)', 'ஏக்கத்தான் வலசு', 'செடியன் காடு'],
        villagesEn: ['Kongu Nagar South', 'Ramalingapuram West', 'Ekkathan Valasu', 'Sediyan Kadu'],
      },
      {
        wardNumber: 6,
        villagesTa: ['சடையப்பா நகர்', 'தண்ணீர் பந்தல்', 'வேப்பங்காடு'],
        villagesEn: ['Sadaiyappa Nagar', 'Thanneer Panthal', 'Veppankadu'],
      },
      {
        wardNumber: 7,
        villagesTa: ['கள்ளமடை', 'புஷ்பகிரி நகர்', 'ஒத்தக்கடை சங்கரம்பள்ளம்'],
        villagesEn: ['Kallamadai', 'Pushpagiri Nagar', 'Othakkadai Sankarampallam'],
      },
      {
        wardNumber: 8,
        villagesTa: ['உத்தண்ட குமாரவலசு', 'கெங்கநாயக்கன் வலசு', 'இலுப்பை கிணறு'],
        villagesEn: ['Utthandakumaravalasu', 'Kenganayakkan Valasu', 'Iluppai Kinaru'],
      },
      {
        wardNumber: 9,
        villagesTa: ['வேலப்பநாயக்கன் வலசு', 'குருக்க பாளையம்', 'ராகுவையன் வலசு', 'பெரண்டகாடு', 'தஞ்சலி அம்மன் கோவில் பாளையம்'],
        villagesEn: ['Velappanayakkan Valasu', 'Kurukka Palayam', 'Raguvaiyan Valasu', 'Perandakadu', 'Thanjali Amman Kovil Palayam'],
      },
      {
        wardNumber: 10,
        villagesTa: ['பாப்பா வலசு', 'வெள்ளாத்தங்கரை புதூர்', 'காட்டுப்புதூர்'],
        villagesEn: ['Pappa Valasu', 'Vellathangarai Pudur', 'Kaattuppudur'],
      },
      {
        wardNumber: 11,
        villagesTa: ['முத்தநாயக்கன் வலசு', 'சுந்தராடி வலசு', 'முத்தநாயக்கன் வலசு (மேற்கு)'],
        villagesEn: ['Mutthanayakkan Valasu', 'Sundaradi Valasu', 'Mutthanayakkan Valasu West'],
      },
      {
        wardNumber: 12,
        villagesTa: ['மயில் ரங்கம்', 'மொட்டக்காளி வலசு'],
        villagesEn: ['Mayil Rangam', 'Mottakkali Valasu'],
      },
    ],
  },
];
