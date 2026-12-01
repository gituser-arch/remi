import React from 'react';
import { motion } from 'framer-motion';

interface ChapterIllustrationProps {
  motif: 'bloom' | 'constellation' | 'horizon';
}

export const ChapterIllustration: React.FC<ChapterIllustrationProps> = ({
  motif,
}) => {
  if (motif === 'bloom') {
    return (
      <svg
        viewBox="0 0 180 140"
        fill="none"
        className="h-28 w-36 text-[#B56E7B] sm:h-32 sm:w-40"
        aria-hidden="true"
      >
        <defs>
          <radialGradient id="bloomGlow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#F5CDD5" stopOpacity="0.8" />
            <stop offset="100%" stopColor="#FDF9F6" stopOpacity="0" />
          </radialGradient>
        </defs>
        <circle cx="90" cy="64" r="52" fill="url(#bloomGlow)" />
        <motion.path
          d="M90 124 C90 95 92 75 90 54"
          stroke="currentColor"
          strokeWidth="1.4"
          strokeLinecap="round"
          initial={{ pathLength: 0 }}
          whileInView={{ pathLength: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1.1, ease: 'easeOut' }}
        />
        <motion.path
          d="M90 96 C70 90 62 78 66 68 C76 70 86 80 90 96Z"
          stroke="currentColor"
          strokeWidth="1.2"
          fill="#F7E3E5"
          fillOpacity="0.65"
          initial={{ scale: 0.7, opacity: 0 }}
          whileInView={{ scale: 1, opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.25 }}
        />
        <motion.path
          d="M90 88 C110 82 118 70 114 60 C104 62 94 72 90 88Z"
          stroke="currentColor"
          strokeWidth="1.2"
          fill="#F7E3E5"
          fillOpacity="0.65"
          initial={{ scale: 0.7, opacity: 0 }}
          whileInView={{ scale: 1, opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.35 }}
        />
        <motion.path
          d="M90 28 C104 38 108 52 90 62 C72 52 76 38 90 28Z"
          stroke="#9E4E60"
          strokeWidth="1.3"
          fill="#F2CCD3"
          fillOpacity="0.7"
          initial={{ scale: 0.8, opacity: 0 }}
          whileInView={{ scale: 1, opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.9, delay: 0.45 }}
        />
        <motion.path
          d="M72 44 C78 34 88 38 90 58 C78 58 68 52 72 44Z"
          stroke="#9E4E60"
          strokeWidth="1.2"
          fill="#FAECEF"
          fillOpacity="0.8"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.55 }}
        />
        <motion.path
          d="M108 44 C102 34 92 38 90 58 C102 58 112 52 108 44Z"
          stroke="#9E4E60"
          strokeWidth="1.2"
          fill="#FAECEF"
          fillOpacity="0.8"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.6 }}
        />
      </svg>
    );
  }

  if (motif === 'constellation') {
    return (
      <svg
        viewBox="0 0 180 140"
        fill="none"
        className="h-28 w-36 text-[#B56E7B] sm:h-32 sm:w-40"
        aria-hidden="true"
      >
        <defs>
          <radialGradient id="starGlow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#E9CFB6" stopOpacity="0.75" />
            <stop offset="100%" stopColor="#FDF9F6" stopOpacity="0" />
          </radialGradient>
        </defs>
        <circle cx="90" cy="70" r="54" fill="url(#starGlow)" />
        <motion.path
          d="M38 86 L68 52 L96 68 L124 38 L144 64"
          stroke="#C89F72"
          strokeWidth="1.2"
          strokeDasharray="3 3"
          initial={{ pathLength: 0 }}
          whileInView={{ pathLength: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1.3, ease: 'easeOut' }}
        />
        <circle cx="38" cy="86" r="3.5" fill="#C88492" />
        <circle cx="68" cy="52" r="4.5" fill="#B56E7B" />
        <circle cx="96" cy="68" r="3.5" fill="#C89F72" />
        <circle cx="124" cy="38" r="5" fill="#9E4E60" />
        <circle cx="144" cy="64" r="3" fill="#C88492" />
        <path
          d="M90 100 C90 100 76 90 76 81 C76 76 80 73 84 73 C87 73 89 75 90 77 C91 75 93 73 96 73 C100 73 104 76 104 81 C104 90 90 100 90 100Z"
          stroke="#A65D6D"
          strokeWidth="1.2"
          fill="#F4DCE0"
          fillOpacity="0.75"
        />
      </svg>
    );
  }

  return (
    <svg
      viewBox="0 0 180 140"
      fill="none"
      className="h-28 w-36 text-[#B56E7B] sm:h-32 sm:w-40"
      aria-hidden="true"
    >
      <defs>
        <radialGradient id="sunGlow" cx="50%" cy="62%" r="48%">
          <stop offset="0%" stopColor="#F5D3C4" stopOpacity="0.9" />
          <stop offset="100%" stopColor="#FDF9F6" stopOpacity="0" />
        </radialGradient>
      </defs>
      <circle cx="90" cy="76" r="52" fill="url(#sunGlow)" />
      <motion.path
        d="M32 92 Q90 82 148 92"
        stroke="currentColor"
        strokeWidth="1.3"
        strokeLinecap="round"
        initial={{ pathLength: 0 }}
        whileInView={{ pathLength: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 1 }}
      />
      <motion.path
        d="M46 104 Q90 96 134 104"
        stroke="#C89F72"
        strokeWidth="1.1"
        strokeLinecap="round"
        initial={{ pathLength: 0 }}
        whileInView={{ pathLength: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 1, delay: 0.2 }}
      />
      <motion.path
        d="M64 86 A26 26 0 0 1 116 86"
        stroke="#A65D6D"
        strokeWidth="1.4"
        fill="#FCE9DE"
        fillOpacity="0.6"
        initial={{ opacity: 0, y: 8 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.9, delay: 0.25 }}
      />
      <path
        d="M90 42 L90 50 M62 52 L67 58 M118 52 L113 58"
        stroke="#C89F72"
        strokeWidth="1.3"
        strokeLinecap="round"
      />
    </svg>
  );
};
