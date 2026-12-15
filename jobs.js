/*
  BRING UP RECRUITMENT - SITE SETTINGS AND LIVE ROLES

  To add a role: copy one block from { to }, paste it into the list, change the details,
  and set live: true. To close a role, set live: false or delete its block.
  Each role needs its own id (lower case, hyphens, no spaces). Its page is job.html?id=<id>
*/

window.SITE = {
  email: "sheridan@bringuprecruitment.com",
  phone: "01223 404004", // leave empty to hide the call buttons
  location: "Norwich, United Kingdom",
  linkedin: "https://www.linkedin.com/in/sheridanhalls/" // paste your LinkedIn profile link here to show it on the site
};

window.JOBS = [
  {
    id: "senior-embedded-software-engineer-cambridge",
    live: false,
    example: true,
    ref: "BU-0001",
    title: "Senior Embedded Software Engineer",
    location: "Cambridge, hybrid",
    type: "Permanent",
    salary: "£65,000 to £80,000 plus benefits",
    discipline: "Embedded software",
    summary: "Write firmware for a fast-growing connected-devices company, owning drivers and low-power features from first silicon to production.",
    about: [
      "My client designs low-power wireless sensors used in buildings across Europe. The engineering team is small, hands-on and close to the hardware.",
      "You'll join as a senior engineer on the firmware team, taking ownership of new board bring-up, peripheral drivers and power optimisation."
    ],
    responsibilities: [
      "Bring up new hardware and write drivers for sensors, radios and power management",
      "Develop and maintain firmware in C on ARM Cortex-M under an RTOS",
      "Work with hardware engineers on debugging, using scopes and logic analysers",
      "Review code and help shape the team's testing and release process"
    ],
    requirements: [
      "Several years writing embedded C for microcontrollers",
      "Experience with an RTOS such as FreeRTOS or Zephyr",
      "Comfortable reading schematics and debugging at board level",
      "Right to work in the UK"
    ],
    nice: [
      "Bluetooth Low Energy or other wireless protocols",
      "Rust or modern C++ on embedded targets",
      "Low-power design experience"
    ]
  }
];
