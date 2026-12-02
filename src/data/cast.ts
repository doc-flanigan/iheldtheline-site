export type CastMember = {
  slug: string
  actor: string
  character: string
  role: string
  /** Meta description for /cast/[slug], 120–155 characters. */
  metaDescription: string
  bio: string
  img: string
  officialSourceUrl: string
  officialSourceLabel: string
}

export const CAST: CastMember[] = [
  {
    slug: 'mark-hamill',
    actor: 'Mark Hamill',
    character: 'Steve "Old Man" Colton',
    role: 'Veteran Flight Instructor / Mentor',
    metaDescription:
      "Mark Hamill plays Steve \"Old Man\" Colton in Squadron 42, a veteran UEE Navy pilot and mentor. Confirmed in CIG's official cast announcement.",
    bio: 'Steve "Old Man" Colton is a seasoned UEE Navy veteran who serves as a mentor figure to the player character. Hamill\'s performance was recorded using full motion-capture technology at CIG\'s studios. A behind-the-scenes video of his recording session was released by Cloud Imperium Games in November 2015.',
    img: '/images/cast/mark-hamill.jpg',
    officialSourceUrl: 'https://robertsspaceindustries.com/comm-link/SCW/20401-API',
    officialSourceLabel: 'RSI Comm-Link — Cast Announcement',
  },
  {
    slug: 'gary-oldman',
    actor: 'Gary Oldman',
    character: 'Admiral Ernst Bishop',
    role: 'Admiral, United Empire of Earth Navy',
    metaDescription:
      "Gary Oldman plays Admiral Ernst Bishop of the UEE Navy in Squadron 42. Confirmed in Cloud Imperium Games' official cast announcement, with sources.",
    bio: 'Admiral Ernst Bishop is a senior UEE Navy commander and a key authority figure in the Squadron 42 campaign. Gary Oldman\'s role was confirmed by Cloud Imperium Games alongside the other principal cast members. His performance was captured with full motion-capture technology.',
    img: '/images/cast/gary-oldman.jpg',
    officialSourceUrl: 'https://robertsspaceindustries.com/comm-link/SCW/20401-API',
    officialSourceLabel: 'RSI Comm-Link — Cast Announcement',
  },
  {
    slug: 'gillian-anderson',
    actor: 'Gillian Anderson',
    character: 'Captain Rachel MacLaren',
    role: 'Captain, UEE Naval Vessel',
    metaDescription:
      "Gillian Anderson plays Captain Rachel MacLaren in Squadron 42, captain of the Navy ship the player serves on. Confirmed in CIG's cast announcement.",
    bio: 'Captain Rachel MacLaren commands the naval vessel aboard which the player character serves during the Squadron 42 campaign. Gillian Anderson\'s casting was confirmed by CIG and her character was prominently featured in the CitizenCon 2018 cinematic trailer.',
    img: '/images/cast/gillian-anderson.jpg',
    officialSourceUrl: 'https://robertsspaceindustries.com/comm-link/SCW/20401-API',
    officialSourceLabel: 'RSI Comm-Link — Cast Announcement',
  },
  {
    slug: 'henry-cavill',
    actor: 'Henry Cavill',
    character: 'Commander Ryan Enright',
    role: 'Commander, UEE Navy',
    metaDescription:
      "Henry Cavill plays Commander Ryan Enright of the UEE Navy in Squadron 42. Confirmed in Cloud Imperium Games' official cast announcement, with sources.",
    bio: 'Commander Ryan Enright is a UEE Navy officer confirmed as part of the Squadron 42 principal cast. Henry Cavill\'s role was announced by Cloud Imperium Games alongside the other confirmed cast members.',
    img: '/images/cast/henry-cavill.jpg',
    officialSourceUrl: 'https://robertsspaceindustries.com/comm-link/SCW/20401-API',
    officialSourceLabel: 'RSI Comm-Link — Cast Announcement',
  },
  {
    slug: 'andy-serkis',
    actor: 'Andy Serkis',
    character: 'Vanduul character',
    role: 'Vanduul (alien faction)',
    metaDescription:
      "Andy Serkis plays a Vanduul in Squadron 42, the alien enemy, through motion capture. CIG has not named his character. Confirmed in the cast announcement.",
    bio: 'Andy Serkis portrays a character within the Vanduul — the hostile alien species that serves as the primary antagonist faction in Squadron 42. Serkis is performing the role using motion-capture technology, a discipline for which he is widely known in the industry.',
    img: '/images/cast/andy-serkis.jpg',
    officialSourceUrl: 'https://robertsspaceindustries.com/comm-link/SCW/20401-API',
    officialSourceLabel: 'RSI Comm-Link — Cast Announcement',
  },
  {
    slug: 'john-rhys-davies',
    actor: 'John Rhys-Davies',
    character: 'Role TBA',
    role: 'Confirmed cast — role not yet disclosed',
    metaDescription:
      "John Rhys-Davies is confirmed Squadron 42 cast in CIG's official cast announcement. CIG has not officially named his character yet. Sources inside.",
    bio: 'John Rhys-Davies has been confirmed as part of the Squadron 42 cast by Cloud Imperium Games. His specific character and role in the campaign have not yet been officially announced.',
    img: '/images/cast/john-rhys-davies.jpg',
    officialSourceUrl: 'https://robertsspaceindustries.com/comm-link/SCW/20401-API',
    officialSourceLabel: 'RSI Comm-Link — Cast Announcement',
  },
  {
    slug: 'liam-cunningham',
    actor: 'Liam Cunningham',
    character: 'Role TBA',
    role: 'Confirmed cast — role not yet disclosed',
    metaDescription:
      "Liam Cunningham is confirmed Squadron 42 cast on the official Squadron 42 site. CIG has not officially named his character yet. See the official source.",
    bio: 'Liam Cunningham is named among the award-winning ensemble cast on the official Squadron 42 site. His performance was recorded with motion-capture technology. CIG has not officially announced which character he plays.',
    img: '/images/cast/liam-cunningham.jpg',
    officialSourceUrl: 'https://robertsspaceindustries.com/squadron42',
    officialSourceLabel: 'RSI — Official Squadron 42 Site',
  },
  {
    slug: 'mark-strong',
    actor: 'Mark Strong',
    character: 'Role TBA',
    role: 'Confirmed cast — role not yet disclosed',
    metaDescription:
      "Mark Strong is confirmed Squadron 42 cast on the official Squadron 42 site. CIG has not officially named his character yet. See the official source.",
    bio: 'Mark Strong is named among the award-winning ensemble cast on the official Squadron 42 site. His performance was recorded with motion-capture technology. CIG has not officially announced which character he plays.',
    img: '/images/cast/mark-strong.jpg',
    officialSourceUrl: 'https://robertsspaceindustries.com/squadron42',
    officialSourceLabel: 'RSI — Official Squadron 42 Site',
  },
  {
    slug: 'sophie-wu',
    actor: 'Sophie Wu',
    character: 'Role TBA',
    role: 'Confirmed cast — role not yet disclosed',
    metaDescription:
      "Sophie Wu is confirmed Squadron 42 cast in CIG's CitizenCon 2954 press release. CIG has not officially named her character yet. See the official source.",
    bio: 'Sophie Wu is named in Cloud Imperium Games\' CitizenCon 2954 press release announcing the 2026 launch window, listed in the all-star cast alongside Mark Hamill, Gary Oldman, and Henry Cavill. CIG has not officially announced which character she plays.',
    img: '/images/cast/sophie-wu.jpg',
    officialSourceUrl: 'https://www.gamespress.com/en-US/Cloud-Imperium-Games-Reveals-Over-an-Hour-of-Star-Studded-Space-Advent',
    officialSourceLabel: 'CIG Press Release — CitizenCon 2954',
  },
  {
    slug: 'ben-mendelsohn',
    actor: 'Ben Mendelsohn',
    character: 'Role TBA',
    role: 'Confirmed cast — role not yet disclosed',
    metaDescription:
      "Ben Mendelsohn is confirmed Squadron 42 cast on the official Squadron 42 site. CIG has not officially named his character yet. See the official source.",
    bio: 'Ben Mendelsohn is named among the award-winning ensemble cast on the official Squadron 42 site. His performance was recorded with motion-capture technology. CIG has not officially announced which character he plays.',
    img: '/images/cast/ben-mendelsohn.jpg',
    officialSourceUrl: 'https://robertsspaceindustries.com/squadron42',
    officialSourceLabel: 'RSI — Official Squadron 42 Site',
  },
]
