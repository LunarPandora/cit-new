/* CIT navigation content. Labels, order and summaries are fixed by CIT and are
   copied from cit-nav-lab/data/navigation.ts. This file holds content only, no
   presentation. Every destination is a placeholder: nothing navigates. */
window.CIT = {
  sections: [
    { id: "academics", label: "Academics", summary: "Programs, calendar and the people who teach.",
      links: ["Explore Study Programs", "Other Programs", "Academic Calendar", "Faculty & Mentors"] },
    { id: "admissions", label: "Admissions", summary: "Steps, costs and a first visit.",
      links: ["How to Apply", "Tuition & Scholarships", "Referral Program", "Schedule a Visit", "Admissions FAQ", "Apply Now"] },
    { id: "life", label: "Life at Calvin", summary: "Life on campus, in community and beyond it.",
      links: ["Spiritual Life", "Dormitory Life", "Student Life", "Student Care", "Career & Calling", "Campus Spaces"] },
    { id: "about", label: "About", summary: "Who we are and what we hold to.",
      links: ["Calvin in Brief", "Vision & Mission", "Calvin Research Center", "More Than Education", "Statement of Faith",
        "Reformed Liberal Arts Curriculum (RLAC)", "Partnerships", "Future of Calvin"] },
    { id: "news", label: "News & Events", summary: "What is happening on campus.",
      links: ["News", "Events", "Student Achievements", "Gallery"] },
    { id: "more", label: "More to Explore", summary: "Programs that start somewhere else.",
      links: ["Wonder Space", "The U Project", "Your Next Chapter", "Challenge Accepted!"] }
  ],
  utility: [
    { id: "parents", label: "Parents", links: ["What Parents Need to Know", "Parent Stories", "Tuition & Scholarships", "Schedule a Visit", "Parent FAQ"] },
    { id: "alumni", label: "Alumni", links: ["Alumni Stories", "Honor Graduates", "Alumni Events"] },
    { id: "offices", label: "Offices", links: ["Rectorate", "LPMI", "LPPM", "PPKPT"] },
    { id: "helpful", label: "Helpful Links", links: ["Library", "Academic Calendar", "Vocations at Calvin", "Contact Us"] }
  ],
  /* Real, checked facts from calvin.ac.id and apply.calvin.ac.id. */
  facts: {
    motto: "God’s People for God’s Glory",
    hero: "Pursuing academic excellence without compromising faith.",
    address: ["Menara Calvin Lt. 8, RMCI", "Jl. Industri Blok B14 Kav. 1", "Kemayoran, Jakarta Pusat", "DKI Jakarta 10610, Indonesia"],
    phone: "0812-1272-1250",
    email: "admissions@calvin.ac.id",
    verse: "For the earth will be filled with the knowledge of the glory of the LORD as the waters cover the sea.",
    verseRef: "Habakkuk 2:14"
  }
};
