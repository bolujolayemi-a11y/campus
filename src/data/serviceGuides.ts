export interface ServiceGuide {
  overview: string
  commonRequests: {
    title: string
    description: string
  }[]
  beforeYouReachOut: string[]
  firstStep: {
    title: string
    description: string
  }
}

export const serviceGuides: Record<string, ServiceGuide> = {
  'nb-svc-registrar': {
    overview:
      'Get oriented around the records and enrollment tasks handled by the Registrar & Records team.',
    commonRequests: [
      {
        title: 'Request a transcript',
        description:
          'Find out what kind of transcript you need and where it should be sent.',
      },
      {
        title: 'Verify enrollment',
        description:
          'Get help with documentation that confirms your current enrollment.',
      },
      {
        title: 'Update course registration',
        description:
          'Ask about adding or dropping a course and the records that may be affected.',
      },
    ],
    beforeYouReachOut: [
      'Have your student ID available.',
      'Note the term and course, if your request is about registration.',
      'For a transcript, check the recipient and delivery details you need.',
    ],
    firstStep: {
      title: 'Gather the details for your request',
      description:
        'A student ID and the relevant term or recipient can help the records team point you in the right direction.',
    },
  },
  'nb-svc-library': {
    overview:
      'Find a starting point for library study spaces, book holds, and research support at River Hall Library.',
    commonRequests: [
      {
        title: 'Book a study room',
        description:
          'Ask about finding and reserving a space for individual or group study.',
      },
      {
        title: 'Get research help',
        description:
          'Connect with support for finding sources and getting started with research.',
      },
      {
        title: 'Place a book hold',
        description:
          'Get guidance on requesting a book or checking a hold.',
      },
    ],
    beforeYouReachOut: [
      'For a room, think about the date, time, group size, and space you need.',
      'For a book, note its title or author if you know it.',
      'For research support, bring your topic or assignment question.',
    ],
    firstStep: {
      title: 'Choose what you need from the library',
      description:
        'Room booking, research help, and book holds each need different details, so start with the request that best fits.',
    },
  },
  'nb-svc-career': {
    overview:
      'Explore internships, resume reviews, and employer events through Career Bridge.',
    commonRequests: [
      {
        title: 'Find an internship',
        description:
          'Ask about internship opportunities and ways to prepare for an application.',
      },
      {
        title: 'Get resume feedback',
        description:
          'Prepare for a resume review and identify the roles you are targeting.',
      },
      {
        title: 'Explore employer events',
        description:
          'Find out what kinds of employer events and career fairs may be available.',
      },
    ],
    beforeYouReachOut: [
      'Bring a current resume if you want feedback.',
      'Note the roles, industries, or skills you are interested in.',
      'Include any dates or deadlines you are working toward.',
    ],
    firstStep: {
      title: 'Think about your next career goal',
      description:
        'A target role, draft resume, or upcoming deadline can help Career Bridge tailor its guidance.',
    },
  },
  'nb-svc-wellness': {
    overview:
      'Learn about counseling appointments and wellness workshops offered through the Student Wellness Desk.',
    commonRequests: [
      {
        title: 'Ask about counseling',
        description:
          'Find out how to learn about appointment options and available support.',
      },
      {
        title: 'Explore wellness workshops',
        description:
          'Ask about workshops and activities focused on student wellbeing.',
      },
      {
        title: 'Find a place to start',
        description:
          'Share what kind of support you are looking for and ask about possible next steps.',
      },
    ],
    beforeYouReachOut: [
      'You can start by describing the kind of support you are looking for.',
      'If you have scheduling preferences, keep them handy.',
      'Share only the personal details you are comfortable discussing.',
    ],
    firstStep: {
      title: 'Choose a comfortable first step',
      description:
        'You can ask about appointment options or workshops without sharing more personal information than you want to.',
    },
  },
  'nb-svc-it': {
    overview:
      'Get oriented around password resets, learning platform access, and device support from Campus IT Help.',
    commonRequests: [
      {
        title: 'Reset a password',
        description:
          'Find out what to do if you cannot sign in to a campus account.',
      },
      {
        title: 'Troubleshoot learning platform access',
        description:
          'Describe the course platform or page you are having trouble reaching.',
      },
      {
        title: 'Get device support',
        description:
          'Ask about a laptop or other device that is affecting your campus work.',
      },
    ],
    beforeYouReachOut: [
      'Note the campus account or service you are trying to access.',
      'Write down the error message and when the issue started.',
      'Include your device type and browser or app if relevant.',
    ],
    firstStep: {
      title: 'Describe what is not working',
      description:
        'The service, device, and exact error message are useful details for IT troubleshooting.',
    },
  },
  'hb-svc-registrar': {
    overview:
      'Find guidance on program changes, certificates, and schedule adjustments through the Harbor Enrollment Office.',
    commonRequests: [
      {
        title: 'Ask about a program change',
        description:
          'Get oriented around changing a program or understanding the next steps.',
      },
      {
        title: 'Explore certificate options',
        description:
          'Ask about certificates and the information needed to plan for one.',
      },
      {
        title: 'Review a schedule adjustment',
        description:
          'Get help understanding options when your schedule needs to change.',
      },
    ],
    beforeYouReachOut: [
      'Have your student ID and current program details available.',
      'Note the term and the schedule or program change you are considering.',
      'Include any dates that affect your decision.',
    ],
    firstStep: {
      title: 'Write down the change you are considering',
      description:
        'A current program, target program, or schedule constraint gives the enrollment team a useful place to begin.',
    },
  },
  'hb-svc-lab': {
    overview:
      'Get started with badge activation and equipment checkout for Harbor Tech labs through Bay Lab Access.',
    commonRequests: [
      {
        title: 'Ask about lab badge access',
        description:
          'Find out how to get help when your badge is not working for a lab.',
      },
      {
        title: 'Ask about equipment checkout',
        description:
          'Get oriented around checking out equipment for your lab work.',
      },
      {
        title: 'Find the right lab contact',
        description:
          'Share the lab or equipment involved so you can be directed to the right support.',
      },
    ],
    beforeYouReachOut: [
      'Have your campus ID and the lab name available.',
      'For equipment, note the item and when you need it.',
      'Describe any badge or checkout issue you have run into.',
    ],
    firstStep: {
      title: 'Identify the lab and what you need',
      description:
        'The lab name, equipment, or badge issue helps Bay Lab Access guide you to the right information.',
    },
  },
  'hb-svc-connect': {
    overview:
      'Explore industry mentors, co-op placements, and skill clinics with Harbor Connect.',
    commonRequests: [
      {
        title: 'Connect with a mentor',
        description:
          'Ask about finding an industry mentor related to your interests.',
      },
      {
        title: 'Explore co-op placements',
        description:
          'Find out what to consider when looking for a co-op opportunity.',
      },
      {
        title: 'Build a skill',
        description:
          'Ask about skill clinics that can support your next career step.',
      },
    ],
    beforeYouReachOut: [
      'Note your program and the industries you are interested in.',
      'Think about the skills or experience you want to build.',
      'Bring a resume or project summary if you have one.',
    ],
    firstStep: {
      title: 'Name a goal or area of interest',
      description:
        'A target industry, skill, or co-op interest helps Harbor Connect suggest a useful direction.',
    },
  },
  'hb-svc-it': {
    overview:
      'Get help finding next steps for account unlocks, VPN access, and classroom AV through Harbor Tech Support.',
    commonRequests: [
      {
        title: 'Unlock an account',
        description:
          'Ask what to do when you cannot access your Harbor Tech account.',
      },
      {
        title: 'Troubleshoot VPN access',
        description:
          'Describe the VPN issue and the device you are using.',
      },
      {
        title: 'Report classroom AV trouble',
        description:
          'Get oriented around AV support for a classroom or presentation.',
      },
    ],
    beforeYouReachOut: [
      'Note the account or service you are trying to use.',
      'Write down any error message and when the issue started.',
      'For classroom AV, include the room and class time.',
    ],
    firstStep: {
      title: 'Describe the affected service or room',
      description:
        'The account, device, error, or classroom location helps support staff understand where to start.',
    },
  },
}
