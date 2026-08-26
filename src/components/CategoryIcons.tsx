import React from 'react';

interface IconProps {
  className?: string;
}

// 🔧 Plombier
export function PlombierIcon({ className = 'w-6 h-6' }: IconProps) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z" />
    </svg>
  );
}

// ⚡ Électricien
export function ElectricienIcon({ className = 'w-6 h-6' }: IconProps) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" />
    </svg>
  );
}

// 🪚 Menuisier
export function MenuisierIcon({ className = 'w-6 h-6' }: IconProps) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M15 12l-8.5 8.5c-.83.83-2.17.83-3 0 0 0 0 0 0 0a2.12 2.12 0 0 1 0-3L12 9" />
      <path d="M17.64 15L22 10.64" />
      <path d="M20.91 11.7l-1.25-1.25c-.6-.6-.93-1.4-.93-2.25v-.86L16.01 4.6a5.56 5.56 0 0 0-3.94-1.64H9l.92.82A6.18 6.18 0 0 1 12 8.4v1.56l2 2h2.47l2.26 1.91" />
    </svg>
  );
}

// 🎨 Peintre
export function PeintreIcon({ className = 'w-6 h-6' }: IconProps) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M18.37 2.63 14 7l-1.59-1.59a2 2 0 0 0-2.82 0L8 7l9 9 1.59-1.59a2 2 0 0 0 0-2.82L17 10l4.37-4.37a2.12 2.12 0 1 0-3-3Z" />
      <path d="M9 8c-2 3-4 3.5-7 4l8 10c2-1 6-5 6-7" />
      <path d="M14.5 17.5 4.5 15" />
    </svg>
  );
}

// 🌿 Jardinier
export function JardinierIcon({ className = 'w-6 h-6' }: IconProps) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M11 20A7 7 0 0 1 9.8 6.9C15.5 4.9 17 3.5 19 1c1 2 2 4.5 2 8 0 5.5-4.5 10-10 10Z" />
      <path d="M2 21c0-3 1.85-5.36 5.08-6C9.5 14.52 12 13 13 12" />
    </svg>
  );
}

// ✂️ Coiffeur
export function CoiffeurIcon({ className = 'w-6 h-6' }: IconProps) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="6" cy="6" r="3" />
      <path d="M8.12 8.12 12 12" />
      <path d="M20 4 8.12 15.88" />
      <circle cx="6" cy="18" r="3" />
      <path d="M14.8 14.8 20 20" />
    </svg>
  );
}

// 🔩 Mécanicien
export function MechanicienIcon({ className = 'w-6 h-6' }: IconProps) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M12.22 2h-.44a2 2 0 0 0-2 2v.18a2 2 0 0 1-1 1.73l-.43.25a2 2 0 0 1-2 0l-.15-.08a2 2 0 0 0-2.73.73l-.22.38a2 2 0 0 0 .73 2.73l.15.1a2 2 0 0 1 1 1.72v.51a2 2 0 0 1-1 1.74l-.15.09a2 2 0 0 0-.73 2.73l.22.38a2 2 0 0 0 2.73.73l.15-.08a2 2 0 0 1 2 0l.43.25a2 2 0 0 1 1 1.73V20a2 2 0 0 0 2 2h.44a2 2 0 0 0 2-2v-.18a2 2 0 0 1 1-1.73l.43-.25a2 2 0 0 1 2 0l.15.08a2 2 0 0 0 2.73-.73l.22-.39a2 2 0 0 0-.73-2.73l-.15-.08a2 2 0 0 1-1-1.74v-.5a2 2 0 0 1 1-1.74l.15-.09a2 2 0 0 0 .73-2.73l-.22-.38a2 2 0 0 0-2.73-.73l-.15.08a2 2 0 0 1-2 0l-.43-.25a2 2 0 0 1-1-1.73V4a2 2 0 0 0-2-2z" />
      <circle cx="12" cy="12" r="3" />
    </svg>
  );
}

// 🍳 Cuisinier
export function CuisinierIcon({ className = 'w-6 h-6' }: IconProps) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M17 21a1 1 0 0 0 1-1v-5.35c0-.457.316-.844.727-1.041a4 4 0 0 0-2.134-7.589 5 5 0 0 0-9.186 0 4 4 0 0 0-2.134 7.588c.411.198.727.585.727 1.041V20a1 1 0 0 0 1 1Z" />
      <path d="M6 17h12" />
    </svg>
  );
}

// 🏍️ Coursier
export function CoursierIcon({ className = 'w-6 h-6' }: IconProps) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M5 17a3 3 0 1 0 6 0 3 3 0 0 0-6 0Z" />
      <path d="M13 17a3 3 0 1 0 6 0 3 3 0 0 0-6 0Z" />
      <path d="M15.5 7.5 18 4l2 2-3.5 3.5" />
      <path d="M6 7h5l3 3.5" />
      <path d="M2 11h4" />
      <path d="M5 8v3" />
    </svg>
  );
}

// 🛡️ Sécurité
export function SecuriteIcon({ className = 'w-6 h-6' }: IconProps) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z" />
      <path d="m9 12 2 2 4-4" />
    </svg>
  );
}

// 📷 Photographe
export function PhotographeIcon({ className = 'w-6 h-6' }: IconProps) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M14.5 4h-5L7 7H4a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-3l-2.5-3z" />
      <circle cx="12" cy="13" r="3" />
    </svg>
  );
}

// 🎬 Vidéaste
export function VideasteIcon({ className = 'w-6 h-6' }: IconProps) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <polygon points="23 7 16 12 23 17 23 7" />
      <rect x="1" y="5" width="15" height="14" rx="2" ry="2" />
    </svg>
  );
}

// 💻 Développeur Web
export function DeveloppeurIcon({ className = 'w-6 h-6' }: IconProps) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <polyline points="16 18 22 12 16 6" />
      <polyline points="8 6 2 12 8 18" />
    </svg>
  );
}

// 📊 Comptable
export function ComptableIcon({ className = 'w-6 h-6' }: IconProps) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <line x1="12" y1="1" x2="12" y2="23" />
      <path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6" />
    </svg>
  );
}

// 🏦 Microfinance / Banque
export function FinanceIcon({ className = 'w-6 h-6' }: IconProps) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M3 21h18" />
      <path d="M3 10h18" />
      <path d="M5 6l7-3 7 3" />
      <path d="M4 10v11" />
      <path d="M20 10v11" />
      <path d="M8 10v11" />
      <path d="M12 10v11" />
      <path d="M16 10v11" />
    </svg>
  );
}

// 🚗 Transport
export function TransportIcon({ className = 'w-6 h-6' }: IconProps) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M14 16H9m10 0h3v-3.15a1 1 0 0 0-.84-.99L16 11l-2.7-3.6a1 1 0 0 0-.8-.4H5.24a2 2 0 0 0-1.8 1.1l-.8 1.63A6 6 0 0 0 2 12.42V16h2" />
      <circle cx="6.5" cy="16.5" r="2.5" />
      <circle cx="16.5" cy="16.5" r="2.5" />
    </svg>
  );
}

// 🎂 Salle de fête
export function FeteIcon({ className = 'w-6 h-6' }: IconProps) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
      <circle cx="12" cy="7" r="4" />
    </svg>
  );
}

// 🔧 Services informatiques
export function InformatiqueIcon({ className = 'w-6 h-6' }: IconProps) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect x="2" y="3" width="20" height="14" rx="2" ry="2" />
      <line x1="8" y1="21" x2="16" y2="21" />
      <line x1="12" y1="17" x2="12" y2="21" />
    </svg>
  );
}

// 🔨 Dépanneur
export function DepanneurIcon({ className = 'w-6 h-6' }: IconProps) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z" />
    </svg>
  );
}

// 💅 Esthéticienne
export function EstheticienneIcon({ className = 'w-6 h-6' }: IconProps) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M7 21h10" />
      <rect x="2" y="3" width="20" height="14" rx="2" />
      <path d="M12 7v4" />
      <path d="M10 9h4" />
    </svg>
  );
}

// 💎 Prothésiste ongulaire
export function ProthNailIcon({ className = 'w-6 h-6' }: IconProps) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 2L2 7l10 5 10-5-10-5z" />
      <path d="M2 17l10 5 10-5" />
      <path d="M2 12l10 5 10-5" />
    </svg>
  );
}

// 💄 Maquilleuse
export function MaquilleuseIcon({ className = 'w-6 h-6' }: IconProps) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M2 22l1-1h3l9-9" />
      <path d="M3 21l9-9" />
      <circle cx="17.5" cy="6.5" r="3.5" />
    </svg>
  );
}

// 🔧 Vulcanisateur
export function VulcanisateurIcon({ className = 'w-6 h-6' }: IconProps) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="10" />
      <circle cx="12" cy="12" r="4" />
      <line x1="21.17" y1="8" x2="12" y2="8" />
      <line x1="3.95" y1="6.06" x2="8.54" y2="14" />
      <line x1="10.88" y1="21.94" x2="15.46" y2="14" />
    </svg>
  );
}

// 🏫 École
export function EcoleIcon({ className = 'w-6 h-6' }: IconProps) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z" />
      <path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z" />
    </svg>
  );
}

// 🎓 Université
export function UniversiteIcon({ className = 'w-6 h-6' }: IconProps) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M22 10v6M2 10l10-5 10 5-10 5z" />
      <path d="M6 12v5c0 1.1 2.7 3 6 3s6-1.9 6-3v-5" />
    </svg>
  );
}

// 🚔 Police
export function PoliceIcon({ className = 'w-6 h-6' }: IconProps) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
    </svg>
  );
}

// 🏥 Hôpital
export function HopitalIcon({ className = 'w-6 h-6' }: IconProps) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M3 21h18" />
      <path d="M5 21V7l7-4 7 4v14" />
      <path d="M9 9h.01" /><path d="M9 13h.01" /><path d="M9 17h.01" />
      <path d="M15 9h.01" /><path d="M15 13h.01" />
    </svg>
  );
}

// 🏥 Clinique
export function CliniqueIcon({ className = 'w-6 h-6' }: IconProps) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M3 21h18" />
      <path d="M5 21V7l7-4 7 4v14" />
      <path d="M9 10h6" />
      <path d="M12 7v6" />
    </svg>
  );
}

// 👥 Centre de jeunes
export function CentreJeuneIcon({ className = 'w-6 h-6' }: IconProps) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
      <circle cx="9" cy="7" r="4" />
      <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
      <path d="M16 3.13a4 4 0 0 1 0 7.75" />
    </svg>
  );
}

// 🏢 Entreprise privée
export function EntreprisePriveeIcon({ className = 'w-6 h-6' }: IconProps) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect x="2" y="7" width="20" height="14" rx="2" ry="2" />
      <path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16" />
    </svg>
  );
}

// 🏛️ Entreprise publique
export function EntreprisePubliqueIcon({ className = 'w-6 h-6' }: IconProps) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M3 21h18" />
      <path d="M5 21V7l7-4 7 4v14" />
      <path d="M9 21v-6h6v6" />
    </svg>
  );
}

// 🤝 ONG
export function OngIcon({ className = 'w-6 h-6' }: IconProps) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="10" />
      <line x1="2" y1="12" x2="22" y2="12" />
      <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
    </svg>
  );
}

// 💊 Cabinet de soin
export function CabinetSoinIcon({ className = 'w-6 h-6' }: IconProps) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M8 2v4" /><path d="M16 2v4" />
      <rect x="3" y="4" width="18" height="18" rx="2" />
      <path d="M3 10h18" />
      <path d="M12 14v4" />
      <path d="M10 16h4" />
    </svg>
  );
}

// ⚖️ Cabinet d'avocat
export function AvocatIcon({ className = 'w-6 h-6' }: IconProps) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="5" r="3" />
      <path d="M12 8v4" />
      <path d="M5 21l3.5-7L12 18l3.5-4L19 21" />
      <path d="M6.5 14L12 8l5.5 6" />
    </svg>
  );
}

// 🐾 Cabinet de vétérinaire
export function VeterinaireIcon({ className = 'w-6 h-6' }: IconProps) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M10 5.172C10 3.782 8.423 2.679 6.5 3c-2.823.47-4.113 6.006-4 7 .08.703 1.725 1.722 3.656 1 1.261-.472 1.96-1.45 2.344-2.5" />
      <path d="M14.267 5.172c0-1.39 1.577-2.493 3.5-2.172 2.823.47 4.113 6.006 4 7-.08.703-1.725 1.722-3.656 1-1.261-.472-1.855-1.45-2.239-2.5" />
      <path d="M8 14v.5" />
      <path d="M16 14v.5" />
      <path d="M11.25 16.25h1.5L12 17l-.75-.75Z" />
      <path d="M4.42 11.247A13.152 13.152 0 0 0 4 14.556C4 18.728 7.582 21 12 21s8-2.272 8-6.444c0-1.061-.162-2.2-.493-3.309m-9.243-6.082A8.801 8.801 0 0 1 12 5c.78 0 1.5.108 2.161.306" />
    </svg>
  );
}

// 🏪 Boutique / Commerce
export function CommerceIcon({ className = 'w-6 h-6' }: IconProps) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="m2 7 4.41-4.41A2 2 0 0 1 7.83 2h8.34a2 2 0 0 1 1.42.59L22 7" />
      <path d="M4 12v8a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-8" />
      <path d="M15 22v-4a2 2 0 0 0-2-2h-2a2 2 0 0 0-2 2v4" />
      <path d="M2 7h20" />
      <path d="M22 7v3a2 2 0 0 1-2 2a2.7 2.7 0 0 1-1.59-.63.7.7 0 0 0-.82 0A2.7 2.7 0 0 1 16 12a2.7 2.7 0 0 1-1.59-.63.7.7 0 0 0-.82 0A2.7 2.7 0 0 1 12 12a2.7 2.7 0 0 1-1.59-.63.7.7 0 0 0-.82 0A2.7 2.7 0 0 1 8 12a2.7 2.7 0 0 1-1.59-.63.7.7 0 0 0-.82 0A2.7 2.7 0 0 1 4 12a2 2 0 0 1-2-2V7" />
    </svg>
  );
}

// 🚕 Taxi / VTC
export function TaxiIcon({ className = 'w-6 h-6' }: IconProps) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M5 17h2m12 0h2M2 9h20M6 5h12l3 4H3l3-4z" />
      <circle cx="7.5" cy="17" r="2" />
      <circle cx="16.5" cy="17" r="2" />
    </svg>
  );
}

// 🏠 Appartement / Résidence
export function AppartementIcon({ className = 'w-6 h-6' }: IconProps) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M3 21h18" />
      <path d="M5 21V7l7-4 7 4v14" />
      <path d="M9 21v-6h6v6" />
    </svg>
  );
}

// 🍷 Cave à vin
export function CaveVinIcon({ className = 'w-6 h-6' }: IconProps) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M8 22h8" /><path d="M7 10h10" /><path d="M12 15v7" />
      <path d="M12 15a5 5 0 0 0 5-5c0-2-.5-4-2-8H9c-1.5 4-2 6-2 8a5 5 0 0 0 5 5z" />
    </svg>
  );
}

// 🍽️ Restaurant
export function RestaurantIcon({ className = 'w-6 h-6' }: IconProps) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M3 2v7c0 1.1.9 2 2 2h4a2 2 0 0 0 2-2V2" /><path d="M7 2v20" />
      <path d="M21 15V2v0a5 5 0 0 0-5 5v6c0 1.1.9 2 2 2h3zm0 0v7" />
    </svg>
  );
}

// 🍺 Bar
export function BarIcon({ className = 'w-6 h-6' }: IconProps) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M8 22h8" /><path d="M12 11v11" />
      <path d="M20 2H4l8 9z" />
    </svg>
  );
}

// 🪩 Boîte de nuit
export function BoiteNuitIcon({ className = 'w-6 h-6' }: IconProps) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="10" /><circle cx="12" cy="12" r="4" />
      <line x1="4.93" y1="4.93" x2="9.17" y2="9.17" /><line x1="14.83" y1="14.83" x2="19.07" y2="19.07" />
      <line x1="14.83" y1="9.17" x2="19.07" y2="4.93" /><line x1="4.93" y1="19.07" x2="9.17" y2="14.83" />
    </svg>
  );
}

// 🎨 Graphisme
export function GraphismeIcon({ className = 'w-6 h-6' }: IconProps) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <polygon points="12 2 2 7 12 12 22 7 12 2" /><polyline points="2 17 12 22 22 17" /><polyline points="2 12 12 17 22 12" />
    </svg>
  );
}

// 🍔 Fast Food
export function FastFoodIcon({ className = 'w-6 h-6' }: IconProps) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M3 11h18v2c0 1-1 2-2 2H5c-1 0-2-1-2-2v-2z" /><path d="M4 11V7a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v4" />
      <path d="M8 19v3" /><path d="M12 19v3" /><path d="M16 19v3" />
    </svg>
  );
}

// 💄 Cosméticienne
export function CosmeticienneIcon({ className = 'w-6 h-6' }: IconProps) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 2a3 3 0 0 0-3 3v1a3 3 0 0 0 6 0V5a3 3 0 0 0-3-3z" />
      <path d="M9 8h6" /><path d="M10 21h4" />
      <path d="M12 8v13" />
    </svg>
  );
}

// 🪟 Vitrier
export function VitrierIcon({ className = 'w-6 h-6' }: IconProps) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect x="3" y="3" width="18" height="18" rx="2" />
      <line x1="3" y1="12" x2="21" y2="12" /><line x1="12" y1="3" x2="12" y2="21" />
    </svg>
  );
}

// 🔐 Serrurier
export function SerrurierIcon({ className = 'w-6 h-6' }: IconProps) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M21 2l-2 2m-7.61 7.61a5.5 5.5 0 1 1-7.778 7.778 5.5 5.5 0 0 1 7.777-7.777zm0 0L15.5 7.5m0 0l3 3L22 7l-3-3m-3.5 3.5L19 4" />
    </svg>
  );
}

// 👗 Couturier
export function CouturierIcon({ className = 'w-6 h-6' }: IconProps) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M20.38 3.46 16 2 12 5 8 2 3.62 3.46a2 2 0 0 0-1.34 2.23l.58 3.47a1 1 0 0 0 .99.84H6v10c0 1.1.9 2 2 2h8a2 2 0 0 0 2-2V10h2.15a1 1 0 0 0 .99-.84l.58-3.47a2 2 0 0 0-1.34-2.23z" />
    </svg>
  );
}

// 🔩 Vendeur de pièces
export function PiecesIcon({ className = 'w-6 h-6' }: IconProps) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="3" /><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06A1.65 1.65 0 0 0 4.68 15a1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1-2-2 2 2 0 0 1 2-2h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06A1.65 1.65 0 0 0 9 4.68a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 2-2 2 2 0 0 1 2 2v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0 2 2 0 0 1 0 2.83l-.06.06A1.65 1.65 0 0 0 19.4 9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 2 2 2 2 0 0 1-2 2h-.09a1.65 1.65 0 0 0-1.51 1z" />
    </svg>
  );
}

// 🛒 Vendeur de divers
export function VendeurIcon({ className = 'w-6 h-6' }: IconProps) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="9" cy="21" r="1" /><circle cx="20" cy="21" r="1" />
      <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6" />
    </svg>
  );
}

// Generic fallback
export function GenericIcon({ className = 'w-6 h-6' }: IconProps) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect x="2" y="7" width="20" height="14" rx="2" ry="2" />
      <path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16" />
    </svg>
  );
}

// ===== CATEGORY MAP =====
export const CATEGORY_ICON_MAP: Record<string, React.FC<IconProps>> = {
  'Plombier': PlombierIcon,
  'Électricien': ElectricienIcon,
  'Menuisier': MenuisierIcon,
  'Peintre': PeintreIcon,
  'Jardinier': JardinierIcon,
  'Coiffeur': CoiffeurIcon,
  'Mécanicien': MechanicienIcon,
  'Cuisinier': CuisinierIcon,
  'Coursier': CoursierIcon,
  'Sécurité': SecuriteIcon,
  'Photographe': PhotographeIcon,
  'Vidéaste': VideasteIcon,
  'Développeur Web': DeveloppeurIcon,
  'Services Informatiques': InformatiqueIcon,
  'Cabinet Comptable': ComptableIcon,
  'Comptable': ComptableIcon,
  'Microfinance': FinanceIcon,
  'Banque': FinanceIcon,
  'Transport': TransportIcon,
  'Taxi': TaxiIcon,
  'Salle de fête': FeteIcon,
  'Dépanneur': DepanneurIcon,
  'Esthéticienne': EstheticienneIcon,
  'Prothésiste ongulaire': ProthNailIcon,
  'Maquilleuse': MaquilleuseIcon,
  'Vulcanisateur': VulcanisateurIcon,
  'École': EcoleIcon,
  'Université': UniversiteIcon,
  'Police': PoliceIcon,
  'Hôpital': HopitalIcon,
  'Clinique': CliniqueIcon,
  'Centre de jeunes': CentreJeuneIcon,
  'Entreprise privée': EntreprisePriveeIcon,
  'Entreprise publique': EntreprisePubliqueIcon,
  'ONG': OngIcon,
  'Cabinet de soin': CabinetSoinIcon,
  'Cabinet d\'avocat': AvocatIcon,
  'Cabinet de vétérinaire': VeterinaireIcon,
  'Commerce': CommerceIcon,
  'Appartement': AppartementIcon,
  'Résidence': AppartementIcon,
  'Cave à vin': CaveVinIcon,
  'Restaurant': RestaurantIcon,
  'Bar': BarIcon,
  'Boîte de nuit': BoiteNuitIcon,
  'Graphisme': GraphismeIcon,
  'Fast Food': FastFoodIcon,
  'Cosméticienne': CosmeticienneIcon,
  'Vitrier': VitrierIcon,
  'Serrurier': SerrurierIcon,
  'Couturier': CouturierIcon,
  'Couturière': CouturierIcon,
  'Vendeur de pièces': PiecesIcon,
  'Vendeur de divers': VendeurIcon,
};

export const CATEGORY_COLORS: Record<string, string> = {
  Plombier: 'bg-blue-500',
  Électricien: 'bg-yellow-500',
  Menuisier: 'bg-amber-600',
  Peintre: 'bg-pink-500',
  Jardinier: 'bg-green-500',
  Coiffeur: 'bg-purple-500',
  Mécanicien: 'bg-slate-500',
  Cuisinier: 'bg-red-500',
  Coursier: 'bg-cyan-500',
  Sécurité: 'bg-indigo-500',
  Photographe: 'bg-rose-500',
  Vidéaste: 'bg-fuchsia-500',
  'Développeur Web': 'bg-teal-500',
  'Services Informatiques': 'bg-sky-500',
  'Cabinet Comptable': 'bg-emerald-600',
  Comptable: 'bg-emerald-600',
  Microfinance: 'bg-lime-500',
  Banque: 'bg-indigo-600',
  Transport: 'bg-orange-500',
  Taxi: 'bg-yellow-600',
  'Salle de fête': 'bg-violet-500',
  Dépanneur: 'bg-gray-500',
  Esthéticienne: 'bg-pink-400',
  'Prothésiste ongulaire': 'bg-rose-400',
  Maquilleuse: 'bg-fuchsia-400',
  Vulcanisateur: 'bg-stone-500',
  École: 'bg-blue-600',
  Université: 'bg-blue-700',
  Police: 'bg-blue-800',
  Hôpital: 'bg-red-600',
  Clinique: 'bg-red-500',
  'Centre de jeunes': 'bg-teal-500',
  'Entreprise privée': 'bg-slate-600',
  'Entreprise publique': 'bg-slate-700',
  ONG: 'bg-green-600',
  'Cabinet de soin': 'bg-emerald-500',
  "Cabinet d'avocat": 'bg-amber-700',
  'Cabinet de vétérinaire': 'bg-orange-600',
  Commerce: 'bg-emerald-500',
  Appartement: 'bg-indigo-400',
  Résidence: 'bg-indigo-500',
  'Cave à vin': 'bg-purple-700',
  Restaurant: 'bg-red-500',
  Bar: 'bg-amber-600',
  'Boîte de nuit': 'bg-purple-500',
  Graphisme: 'bg-cyan-600',
  'Fast Food': 'bg-orange-500',
  Cosméticienne: 'bg-pink-300',
  Vitrier: 'bg-sky-400',
  Serrurier: 'bg-stone-600',
  Couturier: 'bg-rose-500',
  Couturière: 'bg-rose-500',
  'Vendeur de pièces': 'bg-yellow-600',
  'Vendeur de divers': 'bg-teal-500',
};

export const CATEGORY_COLORS_LIGHT: Record<string, string> = {
  Plombier: 'bg-blue-100 text-blue-600',
  Électricien: 'bg-yellow-100 text-yellow-600',
  Menuisier: 'bg-amber-100 text-amber-600',
  Peintre: 'bg-pink-100 text-pink-600',
  Jardinier: 'bg-green-100 text-green-600',
  Coiffeur: 'bg-purple-100 text-purple-600',
  Mécanicien: 'bg-slate-100 text-slate-600',
  Cuisinier: 'bg-red-100 text-red-600',
  Coursier: 'bg-cyan-100 text-cyan-600',
  Sécurité: 'bg-indigo-100 text-indigo-600',
  Photographe: 'bg-rose-100 text-rose-600',
  Vidéaste: 'bg-fuchsia-100 text-fuchsia-600',
  'Développeur Web': 'bg-teal-100 text-teal-600',
  'Services Informatiques': 'bg-sky-100 text-sky-600',
  'Cabinet Comptable': 'bg-emerald-100 text-emerald-600',
  Comptable: 'bg-emerald-100 text-emerald-600',
  Microfinance: 'bg-lime-100 text-lime-600',
  Banque: 'bg-indigo-100 text-indigo-700',
  Transport: 'bg-orange-100 text-orange-600',
  Taxi: 'bg-yellow-100 text-yellow-700',
  'Salle de fête': 'bg-violet-100 text-violet-600',
  Dépanneur: 'bg-gray-100 text-gray-600',
  Esthéticienne: 'bg-pink-100 text-pink-500',
  'Prothésiste ongulaire': 'bg-rose-100 text-rose-500',
  Maquilleuse: 'bg-fuchsia-100 text-fuchsia-500',
  Vulcanisateur: 'bg-stone-100 text-stone-600',
  École: 'bg-blue-100 text-blue-700',
  Université: 'bg-blue-100 text-blue-800',
  Police: 'bg-blue-100 text-blue-900',
  Hôpital: 'bg-red-100 text-red-700',
  Clinique: 'bg-red-100 text-red-600',
  'Centre de jeunes': 'bg-teal-100 text-teal-600',
  'Entreprise privée': 'bg-slate-100 text-slate-700',
  'Entreprise publique': 'bg-slate-100 text-slate-800',
  ONG: 'bg-green-100 text-green-700',
  'Cabinet de soin': 'bg-emerald-100 text-emerald-600',
  "Cabinet d'avocat": 'bg-amber-100 text-amber-700',
  'Cabinet de vétérinaire': 'bg-orange-100 text-orange-700',
  Commerce: 'bg-emerald-100 text-emerald-600',
  Appartement: 'bg-indigo-100 text-indigo-500',
  Résidence: 'bg-indigo-100 text-indigo-600',
  'Cave à vin': 'bg-purple-100 text-purple-700',
  Restaurant: 'bg-red-100 text-red-600',
  Bar: 'bg-amber-100 text-amber-700',
  'Boîte de nuit': 'bg-purple-100 text-purple-600',
  Graphisme: 'bg-cyan-100 text-cyan-700',
  'Fast Food': 'bg-orange-100 text-orange-600',
  Cosméticienne: 'bg-pink-100 text-pink-400',
  Vitrier: 'bg-sky-100 text-sky-500',
  Serrurier: 'bg-stone-100 text-stone-700',
  Couturier: 'bg-rose-100 text-rose-600',
  Couturière: 'bg-rose-100 text-rose-600',
  'Vendeur de pièces': 'bg-yellow-100 text-yellow-700',
  'Vendeur de divers': 'bg-teal-100 text-teal-600',
};
