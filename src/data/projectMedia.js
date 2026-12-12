const prohoriLogo = '/logo/prohori_AI.png';
const truthlensLogo = '/logo/TruthLens.png';
const fundingGroup = '/Prohori%20AI/prohori1.jpg';
const fundingPair = '/Prohori%20AI/prohori2.jpg';

export const projectLogos = {
  prohori: {
    src: prohoriLogo,
    width: 518, height: 665, alt: 'Prohori AI logo',
  },
  truthlens: { src: truthlensLogo, width: 226, height: 52, alt: 'TruthLens logo' },
};

// Owner-supplied photographs. Public copies mask payment identifiers/signatures.
// No event date, organiser or individual funding attribution is inferred.
export const prohoriFunding = {
  title: 'Prohori AI team seed funding',
  note: 'Owner-supplied photographs documenting the team’s BDT 30,000 seed funding. Payment details and signatures are masked for privacy.',
  images: [
    {
      src: fundingGroup,
      preview: fundingGroup, width: 590, height: 443, fit: 'contain', loading: 'lazy',
      alt: 'Six people holding a presentation cheque labelled Prohori AI and BDT 30,000',
      caption: 'Group photograph documenting Prohori AI’s team seed funding. Payment details masked for privacy.',
    },
    {
      src: fundingPair,
      width: 443, height: 590, fit: 'contain', loading: 'lazy',
      alt: 'Two people holding a presentation cheque labelled Prohori AI and BDT 30,000',
      caption: 'A second photograph with the Prohori AI presentation cheque. Payment details masked for privacy.',
    },
  ],
};
