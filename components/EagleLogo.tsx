export default function EagleLogo({ size = 40, className = "" }: { size?: number; className?: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 200 220" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
      <path d="M100 6 L194 42 L194 122 Q194 182 100 214 Q6 182 6 122 L6 42 Z" fill="#0A0A0F" stroke="#C8102E" strokeWidth="3.5"/>
      <path d="M100 6 L100 135" stroke="#8B0000" strokeWidth="1.2" opacity="0.5"/>
      <circle cx="100" cy="68" r="19" fill="#C8102E"/>
      <circle cx="108" cy="62" r="5.5" fill="#050508"/>
      <circle cx="110" cy="60" r="2" fill="#FF1A3C"/>
      <path d="M118 71 L133 77 L118 81 Z" fill="#FF1A3C"/>
      <path d="M100 87 L113 112 L100 152 L87 112 Z" fill="#C8102E"/>
      <path d="M92 96 Q58 84 18 56 Q28 80 48 92 Q26 100 14 120 Q36 108 62 113 Q72 130 82 144 L88 118 Z" fill="#C8102E"/>
      <path d="M92 96 Q58 84 18 56 Q28 80 48 92 L62 98 Q38 104 22 116 Q44 106 66 111 Z" fill="#8B0000" opacity="0.55"/>
      <line x1="20" y1="58" x2="50" y2="96" stroke="#6B0000" strokeWidth="2.5" strokeLinecap="round"/>
      <line x1="32" y1="60" x2="59" y2="96" stroke="#6B0000" strokeWidth="2" strokeLinecap="round"/>
      <line x1="44" y1="63" x2="67" y2="97" stroke="#6B0000" strokeWidth="1.5" strokeLinecap="round"/>
      <path d="M108 96 Q142 84 182 56 Q172 80 152 92 Q174 100 186 120 Q164 108 138 113 Q128 130 118 144 L112 118 Z" fill="#C8102E"/>
      <path d="M108 96 Q142 84 182 56 Q172 80 152 92 L138 98 Q162 104 178 116 Q156 106 134 111 Z" fill="#8B0000" opacity="0.55"/>
      <line x1="180" y1="58" x2="150" y2="96" stroke="#6B0000" strokeWidth="2.5" strokeLinecap="round"/>
      <line x1="168" y1="60" x2="141" y2="96" stroke="#6B0000" strokeWidth="2" strokeLinecap="round"/>
      <line x1="156" y1="63" x2="133" y2="97" stroke="#6B0000" strokeWidth="1.5" strokeLinecap="round"/>
      <path d="M87 144 L76 174 L89 163 L94 178 L100 157 L106 178 L111 163 L124 174 L113 144 Z" fill="#C8102E"/>
      <path d="M89 150 L80 170 L90 162 L95 173 L100 157 L105 173 L110 162 L120 170 L111 150 Z" fill="#8B0000" opacity="0.5"/>
      <path d="M80 170 L68 188 M80 170 L74 190 M80 170 L83 191 M80 170 L90 184" stroke="#C8102E" strokeWidth="3" strokeLinecap="round"/>
      <path d="M120 170 L132 188 M120 170 L126 190 M120 170 L117 191 M120 170 L110 184" stroke="#C8102E" strokeWidth="3" strokeLinecap="round"/>
      <circle cx="60" cy="190" r="2.5" fill="#C8102E" opacity="0.45"/>
      <circle cx="140" cy="190" r="2.5" fill="#C8102E" opacity="0.45"/>
      <circle cx="80" cy="200" r="1.8" fill="#C8102E" opacity="0.3"/>
      <circle cx="120" cy="200" r="1.8" fill="#C8102E" opacity="0.3"/>
    </svg>
  );
}
