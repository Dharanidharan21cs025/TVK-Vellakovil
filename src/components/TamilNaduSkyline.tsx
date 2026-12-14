'use client';

import React from 'react';

/**
 * Detailed panoramic vector illustration of iconic Tamil Nadu architectural monuments:
 * - Thanjavur Brihadisvara Temple (தஞ்சை பெரிய கோவில் விமானம்)
 * - Madurai Meenakshi Amman Temple Gopuram (மதுரை மீனாட்சி கோவில் கோபுரம்)
 * - Kanyakumari Thiruvalluvar Statue (கன்னியாகுமரி திருவள்ளுவர் சிலை)
 * - Chennai Valluvar Kottam Stone Chariot (வள்ளுவர் கோட்டம் திருத்தேர்)
 * - Mamallapuram Shore Temple (மாமல்லபுரம் கடற்கரை கோவில்)
 * - Kangeyam & Vellakovil rural palms & temple heritage (காங்கேயம் கிராமிய மரபு)
 */
export const TamilNaduSkyline: React.FC<{ className?: string }> = ({ className = '' }) => {
  return (
    <div className={`w-full overflow-hidden relative select-none pointer-events-none ${className}`}>
      <svg
        viewBox="0 0 1600 240"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-full h-auto min-h-[140px] max-h-[220px] object-cover"
        preserveAspectRatio="xMidYMax slice"
      >
        <defs>
          {/* Gradients matching the user's reference image warm terracotta & golden tones */}
          <linearGradient id="tnSkyGlow" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#FACC15" stopOpacity="0.12" />
            <stop offset="100%" stopColor="#450A0A" stopOpacity="0" />
          </linearGradient>

          <linearGradient id="monumentLayerBack" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#7F1D1D" stopOpacity="0.55" />
            <stop offset="100%" stopColor="#450A0A" stopOpacity="0.85" />
          </linearGradient>

          <linearGradient id="monumentLayerMid" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#B45309" stopOpacity="0.7" />
            <stop offset="100%" stopColor="#3B0707" stopOpacity="0.95" />
          </linearGradient>

          <linearGradient id="monumentLayerFront" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#991B1B" />
            <stop offset="60%" stopColor="#2B0606" />
            <stop offset="100%" stopColor="#1A0303" />
          </linearGradient>

          <linearGradient id="goldAccent" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#FACC15" stopOpacity="0.8" />
            <stop offset="50%" stopColor="#FDE047" stopOpacity="0.95" />
            <stop offset="100%" stopColor="#EAB308" stopOpacity="0.8" />
          </linearGradient>
        </defs>

        {/* Ambient Warm Golden Sky Atmosphere */}
        <rect width="1600" height="240" fill="url(#tnSkyGlow)" />

        {/* ========================================================
            BACKGROUND LAYER (Distant Gopurams, Coconut Groves, Hills)
           ======================================================== */}
        <g fill="url(#monumentLayerBack)">
          {/* Distant Hills / Western Ghats silhouette */}
          <path d="M0 200 Q 140 180 280 205 T 600 195 T 920 200 T 1300 190 T 1600 205 L 1600 240 L 0 240 Z" />

          {/* Distant Coconut Palms (Left) */}
          <path d="M40 205 C 42 165 52 145 65 130 M 65 130 C 50 120 40 122 30 130 M 65 130 C 55 110 45 112 40 118 M 65 130 C 65 105 70 105 72 115 M 65 130 C 78 110 88 112 95 120 M 65 130 C 85 125 95 130 98 138" stroke="#7F1D1D" strokeWidth="2.5" fill="none" opacity="0.6" />
          <path d="M78 210 C 80 175 88 155 100 142 M 100 142 C 85 132 75 135 68 142 M 100 142 C 92 125 82 128 78 132 M 100 142 C 102 120 108 120 110 128 M 100 142 C 112 122 122 125 128 132" stroke="#7F1D1D" strokeWidth="2.5" fill="none" opacity="0.6" />

          {/* Distant Thanjavur Gopuram silhouette (Far Left) */}
          <polygon points="170,210 175,140 195,70 205,70 225,140 230,210" />
          <circle cx="200" cy="65" r="5" />

          {/* Distant Madurai Gopuram silhouette (Center-Left) */}
          <polygon points="510,210 518,130 530,90 560,90 572,130 580,210" />
          <line x1="530" y1="88" x2="560" y2="88" stroke="#FDE047" strokeWidth="2" opacity="0.7" />

          {/* Distant Temple Towers (Far Right) */}
          <polygon points="1440,210 1448,150 1460,110 1485,110 1497,150 1505,210" />
          <polygon points="1520,210 1528,140 1538,95 1558,95 1568,140 1576,210" />
        </g>

        {/* ========================================================
            MIDGROUND LAYER (Detailed Iconic Tamil Nadu Architecture)
           ======================================================== */}
        <g fill="url(#monumentLayerMid)">
          {/* 1. MAMALLAPURAM SHORE TEMPLE (Positions: ~100 to 220) */}
          {/* Base Plinth */}
          <rect x="90" y="180" width="125" height="40" rx="3" />
          {/* Main Shikhara Pagoda Tower */}
          <polygon points="110,180 118,140 125,105 132,80 140,80 147,105 154,140 162,180" />
          {/* Tier levels */}
          <rect x="114" y="145" width="44" height="6" rx="1" fill="#FACC15" fillOpacity="0.4" />
          <rect x="122" y="112" width="28" height="5" rx="1" fill="#FACC15" fillOpacity="0.4" />
          {/* Kalasam Cap */}
          <circle cx="136" cy="74" r="5" fill="#FACC15" />
          <rect x="134.5" y="65" width="3" height="9" fill="#FACC15" />
          {/* Smaller Secondary Shrine */}
          <polygon points="166,180 172,150 177,125 183,125 188,150 194,180" />
          <circle cx="180" cy="120" r="3.5" fill="#FACC15" fillOpacity="0.7" />

          {/* 2. CHENNAI VALLUVAR KOTTAM STONE CHARIOT / THIRUTHER (Positions: ~250 to 390) */}
          {/* Chariot Platform Base */}
          <rect x="260" y="185" width="110" height="25" rx="3" />
          {/* Massive Stone Wheels */}
          <circle cx="280" cy="205" r="16" fill="#450A0A" stroke="#FACC15" strokeWidth="2.5" />
          <circle cx="280" cy="205" r="5" fill="#FACC15" />
          <circle cx="350" cy="205" r="16" fill="#450A0A" stroke="#FACC15" strokeWidth="2.5" />
          <circle cx="350" cy="205" r="5" fill="#FACC15" />
          {/* Chariot Pillars & Sannidhi */}
          <rect x="278" y="140" width="8" height="45" />
          <rect x="300" y="140" width="8" height="45" />
          <rect x="322" y="140" width="8" height="45" />
          <rect x="344" y="140" width="8" height="45" />
          {/* Chariot Tiered Vimanam Roof */}
          <polygon points="265,140 275,100 290,70 315,48 335,70 350,100 360,140" />
          <rect x="272" y="105" width="82" height="6" rx="1" fill="#FACC15" fillOpacity="0.5" />
          <rect x="286" y="76" width="54" height="5" rx="1" fill="#FACC15" fillOpacity="0.5" />
          {/* Gold Chariot Kalasam Peak */}
          <circle cx="315" cy="42" r="5.5" fill="#FACC15" />
          <polygon points="315,30 312,42 318,42" fill="#FDE047" />

          {/* 3. KANYAKUMARI THIRUVALLUVAR STATUE (Positions: ~430 to 520) */}
          {/* Massive Rock Island Plinth */}
          <polygon points="430,225 440,165 510,165 520,225" />
          <rect x="445" y="165" width="60" height="8" rx="2" fill="#FACC15" fillOpacity="0.4" />
          {/* Pedestal (38 ft representing Virtue) */}
          <rect x="455" y="140" width="40" height="25" rx="2" />
          {/* Thiruvalluvar Standing Figure (95 ft) */}
          {/* Feet & Robe Base */}
          <path d="M462 140 L 465 110 L 485 110 L 488 140 Z" />
          {/* Torso & Flowing Traditional Shawl */}
          <path d="M464 110 C 462 90 460 75 466 58 C 470 54 480 54 484 58 C 490 75 488 90 486 110 Z" />
          {/* Raised Right Hand with 3 Fingers (Aram, Porul, Inbam) */}
          <path d="M485 80 C 495 75 498 68 496 55 L 493 55 C 491 66 488 72 484 76 Z" fill="#FACC15" />
          {/* Left Hand Holding Palm Leaf Manuscript (Olai Chuvadi) */}
          <path d="M464 85 C 458 85 456 92 458 98 L 464 96 Z" fill="#FACC15" />
          <rect x="454" y="93" width="9" height="3" rx="1" fill="#FACC15" />
          {/* Head & Jada Beard / Kundalam */}
          <circle cx="475" cy="46" r="8" fill="#FDE047" />
          <path d="M472 38 C 475 32 478 32 481 38 Z" fill="#FDE047" />
          <path d="M473 48 C 475 54 478 54 480 48 Z" fill="#FACC15" />

          {/* 4. THANJAVUR BRIHADISVARA TEMPLE - BIG TEMPLE VIMANA (Positions: ~560 to 740) */}
          {/* Huge Granite Base */}
          <rect x="560" y="195" width="165" height="25" rx="2" />
          {/* Sanctum Sanctorum Lower Wall with Niche Pillars */}
          <rect x="580" y="165" width="125" height="30" />
          <rect x="595" y="170" width="8" height="25" fill="#450A0A" />
          <rect x="638" y="168" width="10" height="27" fill="#450A0A" />
          <rect x="680" y="170" width="8" height="25" fill="#450A0A" />
          {/* Stepped 13-Tier Pyramidal Vimanam */}
          <polygon points="585,165 595,145 605,125 615,105 625,85 633,65 640,45 645,28 650,28 655,45 662,65 670,85 680,105 690,125 700,145 710,165" />
          {/* Vimana Cornice Horizontal Rings */}
          <line x1="590" y1="150" x2="705" y2="150" stroke="#FACC15" strokeWidth="2.5" />
          <line x1="600" y1="130" x2="695" y2="130" stroke="#FACC15" strokeWidth="2.5" />
          <line x1="610" y1="110" x2="685" y2="110" stroke="#FACC15" strokeWidth="2" />
          <line x1="620" y1="90" x2="675" y2="90" stroke="#FACC15" strokeWidth="2" />
          <line x1="630" y1="70" x2="665" y2="70" stroke="#FACC15" strokeWidth="1.5" />
          <line x1="638" y1="50" x2="657" y2="50" stroke="#FACC15" strokeWidth="1.5" />
          {/* Monolithic 80-tonne Granite Kumbam Dome Cap */}
          <ellipse cx="647.5" cy="24" rx="14" ry="9" fill="#FACC15" />
          {/* Golden Stupi Kalasam Peak */}
          <circle cx="647.5" cy="13" r="4.5" fill="#FEF08A" />
          <line x1="647.5" y1="2" x2="647.5" y2="12" stroke="#FEF08A" strokeWidth="3" />

          {/* 5. MADURAI MEENAKSHI AMMAN TEMPLE RAJAGOPURAM (Positions: ~780 to 960) */}
          {/* Entrance Doorway Base (Gopura Vaasal) */}
          <rect x="800" y="180" width="135" height="40" rx="3" />
          <path d="M852 220 L 852 188 C 852 182 883 182 883 188 L 883 220 Z" fill="#200404" />
          {/* Multi-Tiered Pyramidal Gopuram */}
          <polygon points="805,180 812,155 819,130 826,108 833,88 840,70 847,52 853,38 882,38 888,52 895,70 902,88 909,108 916,130 923,155 930,180" />
          {/* Tier Projections */}
          <rect x="810" y="158" width="115" height="4" fill="#FACC15" fillOpacity="0.5" />
          <rect x="817" y="133" width="101" height="4" fill="#FACC15" fillOpacity="0.5" />
          <rect x="824" y="111" width="87" height="4" fill="#FACC15" fillOpacity="0.5" />
          <rect x="831" y="91" width="73" height="3" fill="#FACC15" fillOpacity="0.5" />
          <rect x="838" y="73" width="59" height="3" fill="#FACC15" fillOpacity="0.5" />
          <rect x="845" y="55" width="45" height="3" fill="#FACC15" fillOpacity="0.5" />
          {/* Barrel Vault Roof (Sala Shikhara) */}
          <rect x="850" y="32" width="35" height="7" rx="2" fill="#FACC15" />
          {/* Row of 7 Sacred Golden Kalasams */}
          <circle cx="853" cy="27" r="3" fill="#FEF08A" />
          <circle cx="858" cy="27" r="3" fill="#FEF08A" />
          <circle cx="863" cy="27" r="3" fill="#FEF08A" />
          <circle cx="867.5" cy="25" r="3.5" fill="#FEF08A" />
          <circle cx="872" cy="27" r="3" fill="#FEF08A" />
          <circle cx="877" cy="27" r="3" fill="#FEF08A" />
          <circle cx="882" cy="27" r="3" fill="#FEF08A" />

          {/* 6. MAYILARANGAM & KANGEYAM TEMPLE GOPURAM (Positions: ~1000 to 1160) */}
          <rect x="1020" y="180" width="110" height="40" rx="3" />
          <path d="M1063 220 L 1063 192 C 1063 186 1087 186 1087 192 L 1087 220 Z" fill="#200404" />
          {/* Stepped Gopuram */}
          <polygon points="1025,180 1032,150 1040,122 1048,96 1056,72 1063,50 1087,50 1094,72 1102,96 1110,122 1118,150 1125,180" />
          <rect x="1030" y="152" width="90" height="4" fill="#FACC15" fillOpacity="0.5" />
          <rect x="1038" y="124" width="74" height="4" fill="#FACC15" fillOpacity="0.5" />
          <rect x="1046" y="98" width="58" height="3" fill="#FACC15" fillOpacity="0.5" />
          <rect x="1054" y="74" width="42" height="3" fill="#FACC15" fillOpacity="0.5" />
          {/* Roof & 5 Kalasams */}
          <rect x="1060" y="44" width="30" height="7" rx="2" fill="#FACC15" />
          <circle cx="1064" cy="39" r="3" fill="#FEF08A" />
          <circle cx="1069.5" cy="39" r="3" fill="#FEF08A" />
          <circle cx="1075" cy="37" r="3.5" fill="#FEF08A" />
          <circle cx="1080.5" cy="39" r="3" fill="#FEF08A" />
          <circle cx="1086" cy="39" r="3" fill="#FEF08A" />

          {/* 7. KANGEYAM BULL SILHOUETTE & RURAL HERITAGE (Positions: ~1200 to 1340) */}
          {/* Kangeyam Bull - Hump, Pointed Horns, Powerful Body */}
          <g transform="translate(1210, 160)">
            {/* Bull Body */}
            <path d="M30 45 C 20 40 10 35 15 25 C 20 15 35 18 45 10 C 50 5 55 2 60 8 C 65 14 70 20 85 22 C 95 24 100 32 95 45 C 80 48 45 48 30 45 Z" fill="#7C2D12" />
            {/* Kangeyam Prominent Hump */}
            <path d="M42 16 C 45 6 58 4 60 14 Z" fill="#991B1B" />
            {/* Proud Head & Upright Sharp Horns */}
            <path d="M22 25 C 18 20 14 18 10 22 C 8 26 12 32 16 34 Z" fill="#7C2D12" />
            {/* Majestic Curved Horns pointing inwards */}
            <path d="M14 20 C 12 10 8 0 5 -5 C 7 -4 14 4 16 12 Z" fill="#FDE047" />
            <path d="M18 20 C 19 8 16 0 14 -5 C 17 -4 21 6 20 14 Z" fill="#FDE047" />
            {/* Legs */}
            <rect x="25" y="42" width="6" height="20" rx="2" fill="#7C2D12" />
            <rect x="36" y="42" width="5" height="19" rx="2" fill="#5B1414" />
            <rect x="80" y="42" width="6" height="20" rx="2" fill="#7C2D12" />
            <rect x="90" y="42" width="5" height="19" rx="2" fill="#5B1414" />
            {/* Tail */}
            <path d="M96 28 C 102 34 104 46 100 52" stroke="#7C2D12" strokeWidth="2.5" fill="none" />
          </g>

          {/* 8. TRADITIONAL KONGU PALM GROVE & WINDMILL SILHOUETTES (Positions: ~1360 to 1600) */}
          <g transform="translate(1360, 110)">
            {/* Palm Tree 1 */}
            <path d="M40 100 C 42 60 48 35 55 10" stroke="#7C2D12" strokeWidth="3" fill="none" />
            <path d="M55 10 C 35 2 20 5 10 15 M 55 10 C 40 -8 28 -5 20 2 M 55 10 C 55 -15 62 -15 65 -2 M 55 10 C 72 -8 84 -5 92 5 M 55 10 C 75 4 88 10 95 20 M 55 10 C 60 22 68 28 72 35" stroke="#F59E0B" strokeWidth="2.2" fill="none" />
            {/* Palm Tree 2 */}
            <path d="M85 100 C 88 65 92 40 98 18" stroke="#7C2D12" strokeWidth="2.8" fill="none" />
            <path d="M98 18 C 80 10 70 12 62 20 M 98 18 C 85 2 76 5 70 10 M 98 18 C 98 -5 105 -5 108 5 M 98 18 C 112 2 122 5 128 14 M 98 18 C 115 12 125 18 132 26" stroke="#F59E0B" strokeWidth="2" fill="none" />
            {/* Windmill (Renewable energy of Kongu region) */}
            <line x1="160" y1="100" x2="160" y2="40" stroke="#FDE047" strokeWidth="2" opacity="0.7" />
            <line x1="160" y1="40" x2="145" y2="25" stroke="#FDE047" strokeWidth="1.5" opacity="0.8" />
            <line x1="160" y1="40" x2="175" y2="28" stroke="#FDE047" strokeWidth="1.5" opacity="0.8" />
            <line x1="160" y1="40" x2="160" y2="58" stroke="#FDE047" strokeWidth="1.5" opacity="0.8" />
          </g>
        </g>

        {/* ========================================================
            FOREGROUND LAYER (Solid Base Silhouette with Gold Accent Line)
           ======================================================== */}
        <g fill="url(#monumentLayerFront)">
          {/* Base Ground Ribbon */}
          <path d="M 0 215 Q 400 210 800 215 T 1600 212 L 1600 240 L 0 240 Z" />
          {/* Temple Steps / Kangeyam Soil Texture */}
          <rect x="0" y="215" width="1600" height="2" fill="url(#goldAccent)" />
        </g>
      </svg>
    </div>
  );
};
