/**
 * Central configuration file for the K&D Moments University Graduation Digital Invitation.
 *
 * Update the values below to customise the invitation for any university or
 * higher education institute without editing any component files.
 *
 * Note: This is a common graduation invitation shared with all graduating
 * students. Do not include individual student names, index numbers, or
 * registration numbers.
 */

const invitationData = {
  brandName: 'K&D Moments',

  // University identity
  universityName: 'University of Heritage & Excellence',
  universitySubtitle: 'Office of the Vice-Chancellor & Senate',
  // Place your transparent PNG/SVG logo at public/assets/university-logo.png
  universityLogo: '/assets/university-logo.png',

  // Front page cinematic text
  intro: {
    eyebrow: 'Celebrating Achievement',
    mainHeading: 'A Journey of Dedication',
    supportingHeading: 'A Moment of Celebration',
    scriptAccent: 'You’re Invited',
    ctaLabel: 'Open Your Invitation',
    skipLabel: 'Skip Intro',
  },

  // Inside page headings
  headings: {
    mainTitle: 'INVITATION',
    scriptTitle: 'Invitation',
    subtitle: 'University Convocation Ceremony',
    cohortLabel: 'Class of 2027 • General Convocation',
  },

  // Common formal invitation copy
  messageParagraphs: [
    'With immense pride and great pleasure, we cordially invite you to celebrate a remarkable milestone of academic achievement at the University Convocation Ceremony.',
    'This special occasion honours the dedication, perseverance, and accomplishments of our graduating students.',
    'We warmly welcome graduates and their families to join us in celebrating this memorable achievement and the beginning of a new journey.',
  ],

  // Key ceremony information (ISO string powers the live countdown automatically)
  eventDateISO: '2027-06-26T09:30:00+05:30',
  graduationDate: 'Saturday, 26 June 2027',
  reportingTime: '08:00 AM',
  ceremonyTime: '09:30 AM',
  hallName: 'Grand Senate Convocation Hall',
  venue: 'Main Campus, Academic Avenue, Colombo',
  dressCode: 'Full Academic Regalia & Formal Attire',

  // Google Maps destination link
  mapUrl: 'https://maps.google.com/?q=University+Convocation+Hall',
  mapButtonLabel: 'View Venue Location',

  // Accompanying parents / guardians policy (common invitation — no individual names)
  parentPolicy: {
    heading: 'Your Family Is Part of Your Achievement',
    description:
      'Each graduating student is warmly welcome to bring TWO accompanying parents or guardians to share this special occasion.',
    passes: [
      { number: '01', label: 'Parent / Guardian Pass' },
      { number: '02', label: 'Parent / Guardian Pass' },
    ],
    limitNote: 'Maximum of TWO accompanying guests per graduate.',
    footerNote:
      'Guests are kindly requested to be seated in the Convocation Hall at least 30 minutes prior to the commencement of the ceremony.',
  },

  // Academic dress code instructions (configurable per institution)
  academicDress: {
    heading: 'Academic Dress Code',
    subtitle: 'Please adhere to the official convocation attire guidelines below.',
    items: [
      {
        id: 'gown',
        title: 'Academic Gown',
        detail:
          'Official black academic gown issued by the university, worn neatly fastened over formal attire throughout the ceremony.',
      },
      {
        id: 'hood',
        title: 'Hood & Mortarboard',
        detail:
          'Faculty-coloured academic hood properly draped over the shoulders. Mortarboard tassel is worn on the right before conferment.',
      },
      {
        id: 'footwear',
        title: 'Formal Footwear & Attire',
        detail:
          'Traditional national dress or formal business attire underneath the gown, paired with formal dark closed footwear.',
      },
      {
        id: 'collection',
        title: 'Gown Collection & Arrival',
        detail:
          'Academic regalia may be collected prior to the rehearsal or at the Gowning Pavilion starting from 07:15 AM on ceremony day.',
      },
    ],
  },

  // Collapsible Order of Proceedings
  eventProgramme: [
    {
      time: '08:00 AM',
      title: 'Arrival & Registration of Graduates',
      description: 'Check-in at the Cloister Foyer and robing inspection.',
    },
    {
      time: '08:45 AM',
      title: 'Seating of Parents, Guardians & Invited Guests',
      description: 'All guests are kindly ushered to their designated gallery seating.',
    },
    {
      time: '09:15 AM',
      title: 'Academic Procession',
      description: 'Entry of the Chancellor, Vice-Chancellor, Deans, and Academic Senate.',
    },
    {
      time: '09:30 AM',
      title: 'Opening of Convocation & National Anthem',
      description: 'Formal declaration of the session open and traditional lighting of the lamp.',
    },
    {
      time: '09:45 AM',
      title: 'Chancellor’s Address & Valedictory Remarks',
      description: 'Welcome remarks celebrating the academic journey of the graduating class.',
    },
    {
      time: '10:15 AM',
      title: 'Conferment of Degrees & Awards',
      description: 'Formal presentation of degrees, diplomas, and academic distinctions.',
    },
    {
      time: '12:00 PM',
      title: 'Closing of Convocation & Recessional',
      description: 'Concluding anthem followed by the exit of the Academic Procession.',
    },
    {
      time: '12:30 PM',
      title: 'Photography & Refreshments',
      description: 'Commemorative photographs on the Quadrangle Lawn with families.',
    },
  ],

  // Countdown labels
  countdown: {
    heading: 'Counting Down to the Ceremony',
    completedTitle: 'A Day to Remember Forever',
    completedMessage:
      'The University Convocation Ceremony has concluded. Congratulations to the graduating class and their proud families.',
  },

  // Closing blessing and sign-off
  closing: {
    primary: 'We look forward to celebrating this special achievement with you.',
    secondary: 'Your dedication has brought you here. Your future begins from here.',
    regards: 'With warm regards,',
    signOff: 'University Convocation Organising Committee',
  },

  // Share metadata
  share: {
    title: 'University Convocation Ceremony Invitation',
    text: 'You are warmly invited to the University Convocation Ceremony. View the official digital invitation, ceremony schedule, venue details, and parent/guardian pass information.',
  },
};

export default invitationData;
