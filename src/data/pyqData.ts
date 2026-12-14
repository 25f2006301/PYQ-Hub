// Auto-compiled from the 16 IITM BS Diploma PYQ term sheets (Sep 2021 – Sep 2026).
// OPPE columns are intentionally excluded.

export type CourseTrack = "Data Science" | "Programming";
export type TermSeason = "Jan" | "May" | "Sep";
export type ExamSlotKey = "q1" | "q2" | "q3" | "fn" | "an";
export type PaperStatus = "available" | "no_exam" | "to_be_added" | "not_applicable";

export interface PaperEntry {
  status: PaperStatus;
  label: string;
  url?: string;
}

export interface CourseInfo {
  code: string;
  name: string;
  shortName: string;
  track: CourseTrack;
}

export interface TermInfo {
  id: string;
  label: string;
  year: number;
  term: TermSeason;
  termCode: "T1" | "T2" | "T3";
  sortOrder: number;
  hasQuiz3: boolean;
  isUpcoming: boolean;
}

export interface PyqRecord {
  id: string;
  termId: string;
  year: number;
  term: TermSeason;
  courseCode: string;
  papers: {
    q1: PaperEntry;
    q2: PaperEntry;
    q3?: PaperEntry;
    fn: PaperEntry;
    an: PaperEntry;
  };
}

export const EXAM_SLOT_LABELS: Record<ExamSlotKey, { short: string; full: string }> = {
  q1: { short: "Quiz 1", full: "Quiz 1" },
  q2: { short: "Quiz 2", full: "Quiz 2" },
  q3: { short: "Quiz 3", full: "Quiz 3 (Sep 2021)" },
  fn: { short: "ET FN", full: "End-Term Forenoon (FN)" },
  an: { short: "ET AN", full: "End-Term Afternoon (AN)" },
};

export const COURSES: CourseInfo[] = [
  {
    "code": "CS2004",
    "name": "Machine Learning Foundations",
    "shortName": "MLF",
    "track": "Data Science"
  },
  {
    "code": "CS2007",
    "name": "Machine Learning Techniques",
    "shortName": "MLT",
    "track": "Data Science"
  },
  {
    "code": "CS2008",
    "name": "Machine Learning Practice",
    "shortName": "MLP",
    "track": "Data Science"
  },
  {
    "code": "MS2001",
    "name": "Business Data Management",
    "shortName": "BDM",
    "track": "Data Science"
  },
  {
    "code": "MS2002",
    "name": "Business Analytics",
    "shortName": "BA",
    "track": "Data Science"
  },
  {
    "code": "SE2002",
    "name": "Tools in Data Science",
    "shortName": "TDS",
    "track": "Data Science"
  },
  {
    "code": "DA2001",
    "name": "Introduction to Deep Learning and Generative AI",
    "shortName": "DL & GenAI",
    "track": "Data Science"
  },
  {
    "code": "CS2001",
    "name": "Database Management Systems",
    "shortName": "DBMS",
    "track": "Programming"
  },
  {
    "code": "CS2002",
    "name": "Programming, Data Structures and Algorithms using Python",
    "shortName": "PDSA",
    "track": "Programming"
  },
  {
    "code": "CS2003",
    "name": "Modern Application Development I",
    "shortName": "MAD I",
    "track": "Programming"
  },
  {
    "code": "CS2005",
    "name": "Programming Concepts using Java",
    "shortName": "Java",
    "track": "Programming"
  },
  {
    "code": "CS2006",
    "name": "Modern Application Development II",
    "shortName": "MAD II",
    "track": "Programming"
  },
  {
    "code": "SE2001",
    "name": "System Commands",
    "shortName": "SC",
    "track": "Programming"
  }
];

export const COURSE_MAP: Record<string, CourseInfo> = Object.fromEntries(
  COURSES.map((course) => [course.code, course])
);

export const TERMS: TermInfo[] = [
  {
    "id": "2026-Sep",
    "label": "Sep 2026",
    "year": 2026,
    "term": "Sep",
    "termCode": "T3",
    "sortOrder": 20263,
    "hasQuiz3": false,
    "isUpcoming": true
  },
  {
    "id": "2026-May",
    "label": "May 2026",
    "year": 2026,
    "term": "May",
    "termCode": "T2",
    "sortOrder": 20262,
    "hasQuiz3": false,
    "isUpcoming": false
  },
  {
    "id": "2026-Jan",
    "label": "Jan 2026",
    "year": 2026,
    "term": "Jan",
    "termCode": "T1",
    "sortOrder": 20261,
    "hasQuiz3": false,
    "isUpcoming": false
  },
  {
    "id": "2025-Sep",
    "label": "Sep 2025",
    "year": 2025,
    "term": "Sep",
    "termCode": "T3",
    "sortOrder": 20253,
    "hasQuiz3": false,
    "isUpcoming": false
  },
  {
    "id": "2025-May",
    "label": "May 2025",
    "year": 2025,
    "term": "May",
    "termCode": "T2",
    "sortOrder": 20252,
    "hasQuiz3": false,
    "isUpcoming": false
  },
  {
    "id": "2025-Jan",
    "label": "Jan 2025",
    "year": 2025,
    "term": "Jan",
    "termCode": "T1",
    "sortOrder": 20251,
    "hasQuiz3": false,
    "isUpcoming": false
  },
  {
    "id": "2024-Sep",
    "label": "Sep 2024",
    "year": 2024,
    "term": "Sep",
    "termCode": "T3",
    "sortOrder": 20243,
    "hasQuiz3": false,
    "isUpcoming": false
  },
  {
    "id": "2024-May",
    "label": "May 2024",
    "year": 2024,
    "term": "May",
    "termCode": "T2",
    "sortOrder": 20242,
    "hasQuiz3": false,
    "isUpcoming": false
  },
  {
    "id": "2024-Jan",
    "label": "Jan 2024",
    "year": 2024,
    "term": "Jan",
    "termCode": "T1",
    "sortOrder": 20241,
    "hasQuiz3": false,
    "isUpcoming": false
  },
  {
    "id": "2023-Sep",
    "label": "Sep 2023",
    "year": 2023,
    "term": "Sep",
    "termCode": "T3",
    "sortOrder": 20233,
    "hasQuiz3": false,
    "isUpcoming": false
  },
  {
    "id": "2023-May",
    "label": "May 2023",
    "year": 2023,
    "term": "May",
    "termCode": "T2",
    "sortOrder": 20232,
    "hasQuiz3": false,
    "isUpcoming": false
  },
  {
    "id": "2023-Jan",
    "label": "Jan 2023",
    "year": 2023,
    "term": "Jan",
    "termCode": "T1",
    "sortOrder": 20231,
    "hasQuiz3": false,
    "isUpcoming": false
  },
  {
    "id": "2022-Sep",
    "label": "Sep 2022",
    "year": 2022,
    "term": "Sep",
    "termCode": "T3",
    "sortOrder": 20223,
    "hasQuiz3": false,
    "isUpcoming": false
  },
  {
    "id": "2022-May",
    "label": "May 2022",
    "year": 2022,
    "term": "May",
    "termCode": "T2",
    "sortOrder": 20222,
    "hasQuiz3": false,
    "isUpcoming": false
  },
  {
    "id": "2022-Jan",
    "label": "Jan 2022",
    "year": 2022,
    "term": "Jan",
    "termCode": "T1",
    "sortOrder": 20221,
    "hasQuiz3": false,
    "isUpcoming": false
  },
  {
    "id": "2021-Sep",
    "label": "Sep 2021",
    "year": 2021,
    "term": "Sep",
    "termCode": "T3",
    "sortOrder": 20213,
    "hasQuiz3": true,
    "isUpcoming": false
  }
];

export const TERM_MAP: Record<string, TermInfo> = Object.fromEntries(
  TERMS.map((term) => [term.id, term])
);

export const YEARS: number[] = Array.from(new Set(TERMS.map((t) => t.year))).sort((a, b) => b - a);

export const PYQ_RECORDS: PyqRecord[] = [
  {
    "id": "2026-Sep__CS2004",
    "termId": "2026-Sep",
    "year": 2026,
    "term": "Sep",
    "courseCode": "CS2004",
    "papers": {
      "q1": {
        "status": "available",
        "label": "MLF.pdf",
        "url": "https://drive.google.com/file/d/1k02mKWJsViSTQVAJ2OBsV4lbOopT2p3m/view?usp=sharing"
      },
      "q2": {
        "status": "available",
        "label": "MLF.pdf",
        "url": "https://drive.google.com/file/d/1ll38JpZGvNFEIhuyMJDliSvF6ejJK_p5/view?usp=drive_link"
      },
      "fn": {
        "status": "to_be_added",
        "label": "To be added"
      },
      "an": {
        "status": "to_be_added",
        "label": "To be added"
      }
    }
  },
  {
    "id": "2026-Sep__CS2007",
    "termId": "2026-Sep",
    "year": 2026,
    "term": "Sep",
    "courseCode": "CS2007",
    "papers": {
      "q1": {
        "status": "available",
        "label": "MLT.pdf",
        "url": "https://drive.google.com/file/d/1NCgD-suieEyQybbiLa4vtFnc1D7Pl1Hw/view?usp=sharing"
      },
      "q2": {
        "status": "available",
        "label": "MLT.pdf",
        "url": "https://drive.google.com/file/d/1a6pPAbZ-jSr73ClK38wmkZINGpllLHsy/view?usp=drive_link"
      },
      "fn": {
        "status": "to_be_added",
        "label": "To be added"
      },
      "an": {
        "status": "to_be_added",
        "label": "To be added"
      }
    }
  },
  {
    "id": "2026-Sep__CS2008",
    "termId": "2026-Sep",
    "year": 2026,
    "term": "Sep",
    "courseCode": "CS2008",
    "papers": {
      "q1": {
        "status": "no_exam",
        "label": "No Quiz 1"
      },
      "q2": {
        "status": "no_exam",
        "label": "No Quiz 2"
      },
      "fn": {
        "status": "to_be_added",
        "label": "To be added"
      },
      "an": {
        "status": "to_be_added",
        "label": "To be added"
      }
    }
  },
  {
    "id": "2026-Sep__MS2001",
    "termId": "2026-Sep",
    "year": 2026,
    "term": "Sep",
    "courseCode": "MS2001",
    "papers": {
      "q1": {
        "status": "available",
        "label": "BDM.pdf",
        "url": "https://drive.google.com/file/d/1Fsqa2o0l4KhpFhr19XlSDQS6zrLvg8_i/view?usp=sharing"
      },
      "q2": {
        "status": "available",
        "label": "BDM.pdf",
        "url": "https://drive.google.com/file/d/1pY8PkAzMiUFy9TOi10zljXp_uVwmsXnc/view?usp=drive_link"
      },
      "fn": {
        "status": "to_be_added",
        "label": "To be added"
      },
      "an": {
        "status": "to_be_added",
        "label": "To be added"
      }
    }
  },
  {
    "id": "2026-Sep__MS2002",
    "termId": "2026-Sep",
    "year": 2026,
    "term": "Sep",
    "courseCode": "MS2002",
    "papers": {
      "q1": {
        "status": "to_be_added",
        "label": "To be added"
      },
      "q2": {
        "status": "to_be_added",
        "label": "To be added"
      },
      "fn": {
        "status": "to_be_added",
        "label": "To be added"
      },
      "an": {
        "status": "to_be_added",
        "label": "To be added"
      }
    }
  },
  {
    "id": "2026-Sep__SE2002",
    "termId": "2026-Sep",
    "year": 2026,
    "term": "Sep",
    "courseCode": "SE2002",
    "papers": {
      "q1": {
        "status": "no_exam",
        "label": "No Quiz 1"
      },
      "q2": {
        "status": "no_exam",
        "label": "No Quiz 2"
      },
      "fn": {
        "status": "to_be_added",
        "label": "To be added"
      },
      "an": {
        "status": "to_be_added",
        "label": "To be added"
      }
    }
  },
  {
    "id": "2026-Sep__DA2001",
    "termId": "2026-Sep",
    "year": 2026,
    "term": "Sep",
    "courseCode": "DA2001",
    "papers": {
      "q1": {
        "status": "available",
        "label": "DLGenAI.pdf",
        "url": "https://drive.google.com/file/d/12BLHfqnNu6oOovQ3Ax7y-cr6sjRh4rqk/view?usp=sharing"
      },
      "q2": {
        "status": "to_be_added",
        "label": "To be added"
      },
      "fn": {
        "status": "to_be_added",
        "label": "To be added"
      },
      "an": {
        "status": "to_be_added",
        "label": "To be added"
      }
    }
  },
  {
    "id": "2026-Sep__CS2001",
    "termId": "2026-Sep",
    "year": 2026,
    "term": "Sep",
    "courseCode": "CS2001",
    "papers": {
      "q1": {
        "status": "available",
        "label": "DBMS.pdf",
        "url": "https://drive.google.com/file/d/1wZbTAdkZOM9DunPtG0XcW94-sLGF-inb/view?usp=sharing"
      },
      "q2": {
        "status": "available",
        "label": "DBMS.pdf",
        "url": "https://drive.google.com/file/d/1Intq5cYdVHBdkTSmnuSAGDPfYn2zL5md/view?usp=drive_link"
      },
      "fn": {
        "status": "to_be_added",
        "label": "To be added"
      },
      "an": {
        "status": "to_be_added",
        "label": "To be added"
      }
    }
  },
  {
    "id": "2026-Sep__CS2002",
    "termId": "2026-Sep",
    "year": 2026,
    "term": "Sep",
    "courseCode": "CS2002",
    "papers": {
      "q1": {
        "status": "available",
        "label": "PDSA.pdf",
        "url": "https://drive.google.com/file/d/1s43xAspgxbImJXRep5b6oxLOMNQp-Jy5/view?usp=sharing"
      },
      "q2": {
        "status": "available",
        "label": "PDSA.pdf",
        "url": "https://drive.google.com/file/d/1cO3ToywIbhSqrcVE4egM5_vF56z_Eivd/view?usp=sharing"
      },
      "fn": {
        "status": "to_be_added",
        "label": "To be added"
      },
      "an": {
        "status": "to_be_added",
        "label": "To be added"
      }
    }
  },
  {
    "id": "2026-Sep__CS2003",
    "termId": "2026-Sep",
    "year": 2026,
    "term": "Sep",
    "courseCode": "CS2003",
    "papers": {
      "q1": {
        "status": "available",
        "label": "Appdev1.pdf",
        "url": "https://drive.google.com/file/d/1WnDKrbJtLBu-DLqwfqpHOI3YHRvEYFOp/view?usp=sharing"
      },
      "q2": {
        "status": "available",
        "label": "AppDev1.pdf",
        "url": "https://drive.google.com/file/d/1VQClvCeqbsP-O3r3qfRe-NWBKKkvpd4F/view?usp=drive_link"
      },
      "fn": {
        "status": "to_be_added",
        "label": "To be added"
      },
      "an": {
        "status": "to_be_added",
        "label": "To be added"
      }
    }
  },
  {
    "id": "2026-Sep__CS2005",
    "termId": "2026-Sep",
    "year": 2026,
    "term": "Sep",
    "courseCode": "CS2005",
    "papers": {
      "q1": {
        "status": "available",
        "label": "Java.pdf",
        "url": "https://drive.google.com/file/d/1w6CXGYttCEiJtAjytUB-L_dtNZ1Z76FI/view?usp=sharing"
      },
      "q2": {
        "status": "available",
        "label": "Java.pdf",
        "url": "https://drive.google.com/file/d/1IDl7__brkH8UiT0mRqbPpsY-_fcdvhc-/view?usp=drive_link"
      },
      "fn": {
        "status": "to_be_added",
        "label": "To be added"
      },
      "an": {
        "status": "to_be_added",
        "label": "To be added"
      }
    }
  },
  {
    "id": "2026-Sep__CS2006",
    "termId": "2026-Sep",
    "year": 2026,
    "term": "Sep",
    "courseCode": "CS2006",
    "papers": {
      "q1": {
        "status": "available",
        "label": "Appdev2.pdf",
        "url": "https://drive.google.com/file/d/1QdDkYKCsiAyj9fPAUevsq15iw4jRUSWI/view?usp=sharing"
      },
      "q2": {
        "status": "to_be_added",
        "label": "To be added"
      },
      "fn": {
        "status": "to_be_added",
        "label": "To be added"
      },
      "an": {
        "status": "to_be_added",
        "label": "To be added"
      }
    }
  },
  {
    "id": "2026-Sep__SE2001",
    "termId": "2026-Sep",
    "year": 2026,
    "term": "Sep",
    "courseCode": "SE2001",
    "papers": {
      "q1": {
        "status": "available",
        "label": "System Commands.pdf",
        "url": "https://drive.google.com/file/d/1JJJyE8WrtmNJPlIeNBP5KfJu0u69qCWx/view?usp=sharing"
      },
      "q2": {
        "status": "no_exam",
        "label": "No Quiz 2"
      },
      "fn": {
        "status": "to_be_added",
        "label": "To be added"
      },
      "an": {
        "status": "to_be_added",
        "label": "To be added"
      }
    }
  },
  {
    "id": "2026-May__CS2004",
    "termId": "2026-May",
    "year": 2026,
    "term": "May",
    "courseCode": "CS2004",
    "papers": {
      "q1": {
        "status": "available",
        "label": "cs2004_2026T2_Q1_NA.pdf",
        "url": "https://drive.google.com/file/d/1SmqAvaOvi_ALwA7shDodQV3hx1PoZMzq/view?usp=drivesdk"
      },
      "q2": {
        "status": "available",
        "label": "cs2004_2026T2_Q2_NA.pdf",
        "url": "https://drive.google.com/file/d/1N_LaqAO2NdChcnUlu8mQUlYQDkTL9Cds/view?usp=drivesdk"
      },
      "fn": {
        "status": "available",
        "label": "cs2004_2026T2_ET_FN.pdf",
        "url": "https://drive.google.com/file/d/10tfnQTMW_Er7YIuln7aCVL3r86B6Df-m/view?usp=drivesdk"
      },
      "an": {
        "status": "available",
        "label": "cs2004_2026T2_ET_AN.pdf",
        "url": "https://drive.google.com/file/d/1-svFsPUcFHyxM1jn350hkpuOGOiOM0Lm/view?usp=drivesdk"
      }
    }
  },
  {
    "id": "2026-May__CS2007",
    "termId": "2026-May",
    "year": 2026,
    "term": "May",
    "courseCode": "CS2007",
    "papers": {
      "q1": {
        "status": "available",
        "label": "cs2007_2026T2_Q1_NA.pdf",
        "url": "https://drive.google.com/file/d/1tHT-ITtJTHFHkNNbxSGuHijG0qwUGlO9/view?usp=drivesdk"
      },
      "q2": {
        "status": "available",
        "label": "cs2007_2026T2_Q2_NA.pdf",
        "url": "https://drive.google.com/file/d/1TQGPjbfmbF4k0Tk4p5g5sou_Trc5eN4V/view?usp=drivesdk"
      },
      "fn": {
        "status": "available",
        "label": "cs2007_2026T2_ET_FN.pdf",
        "url": "https://drive.google.com/file/d/1gr0EGuwWqsqkBws_zfO4LNVooRP0sHvj/view?usp=drivesdk"
      },
      "an": {
        "status": "available",
        "label": "cs2007_2026T2_ET_AN.pdf",
        "url": "https://drive.google.com/file/d/1lYW-k9OSMeXqCuBN31lQPrz-LMZBvWQO/view?usp=drivesdk"
      }
    }
  },
  {
    "id": "2026-May__CS2008",
    "termId": "2026-May",
    "year": 2026,
    "term": "May",
    "courseCode": "CS2008",
    "papers": {
      "q1": {
        "status": "no_exam",
        "label": "No Quiz 1"
      },
      "q2": {
        "status": "no_exam",
        "label": "No Quiz 2"
      },
      "fn": {
        "status": "available",
        "label": "cs2008_2026T2_ET_FN.pdf",
        "url": "https://drive.google.com/file/d/1Ypn3mGIAZbrduxGhmyJQAuWCPyDZjMhY/view?usp=drivesdk"
      },
      "an": {
        "status": "available",
        "label": "cs2008_2026T2_ET_AN.pdf",
        "url": "https://drive.google.com/file/d/1nDD5_EGk2RGOemcb7HGCxt-s5chK-lV1/view?usp=drivesdk"
      }
    }
  },
  {
    "id": "2026-May__MS2001",
    "termId": "2026-May",
    "year": 2026,
    "term": "May",
    "courseCode": "MS2001",
    "papers": {
      "q1": {
        "status": "available",
        "label": "ms2001_2026T2_Q1_NA.pdf",
        "url": "https://drive.google.com/file/d/1AoeejsS-9MpiEo-vkeNFahZ-jMBGhqlH/view?usp=drivesdk"
      },
      "q2": {
        "status": "available",
        "label": "ms2001_2026T2_Q2_NA.pdf",
        "url": "https://drive.google.com/file/d/146tEOPeJUjBHghYPF7rU61o3cr7nzblj/view?usp=drivesdk"
      },
      "fn": {
        "status": "available",
        "label": "ms2001_2026T2_ET_FN.pdf",
        "url": "https://drive.google.com/file/d/1rN77HKM7tyfsXFdiiKeQCt-jkA9yqQh7/view?usp=drivesdk"
      },
      "an": {
        "status": "available",
        "label": "ms2001_2026T2_ET_AN.pdf",
        "url": "https://drive.google.com/file/d/1g32OOgfF1eNDG4gT3AhVVobtfqHNWdlX/view?usp=drivesdk"
      }
    }
  },
  {
    "id": "2026-May__MS2002",
    "termId": "2026-May",
    "year": 2026,
    "term": "May",
    "courseCode": "MS2002",
    "papers": {
      "q1": {
        "status": "available",
        "label": "ms2002_2026T2_Q1_NA.pdf",
        "url": "https://drive.google.com/file/d/1-9yrBTKiKk7RgW_hSVFN2D7LrXtbUu3n/view?usp=drivesdk"
      },
      "q2": {
        "status": "available",
        "label": "ms2002_2026T2_Q2_NA.pdf",
        "url": "https://drive.google.com/file/d/119-A3r7uulf8i0NNDf7g6tCsKIeai_u3/view?usp=drivesdk"
      },
      "fn": {
        "status": "available",
        "label": "ms2002_2026T2_ET_FN.pdf",
        "url": "https://drive.google.com/file/d/1w9xandVQDdm_9AQ3c64HM0UGYaPvoUQ5/view?usp=drivesdk"
      },
      "an": {
        "status": "available",
        "label": "ms2002_2026T2_ET_AN.pdf",
        "url": "https://drive.google.com/file/d/1YpyEGl2HrCV8w9Wk8PArrJK6RnKREbO4/view?usp=drivesdk"
      }
    }
  },
  {
    "id": "2026-May__SE2002",
    "termId": "2026-May",
    "year": 2026,
    "term": "May",
    "courseCode": "SE2002",
    "papers": {
      "q1": {
        "status": "no_exam",
        "label": "No Quiz 1"
      },
      "q2": {
        "status": "no_exam",
        "label": "No Quiz 2"
      },
      "fn": {
        "status": "available",
        "label": "se2002_2026T2_ET_FN.pdf",
        "url": "https://drive.google.com/file/d/1hlQUjBAPmLtcALY-r9ovVayhoUtaZ-7W/view?usp=drivesdk"
      },
      "an": {
        "status": "no_exam",
        "label": "No AN Session"
      }
    }
  },
  {
    "id": "2026-May__DA2001",
    "termId": "2026-May",
    "year": 2026,
    "term": "May",
    "courseCode": "DA2001",
    "papers": {
      "q1": {
        "status": "available",
        "label": "da2001_2026T2_Q1_NA.pdf",
        "url": "https://drive.google.com/file/d/1y4xCz16sDDoaUkVqkD4TTjvtRXNYno9u/view?usp=drivesdk"
      },
      "q2": {
        "status": "available",
        "label": "da2001_2026T2_Q2_NA.pdf",
        "url": "https://drive.google.com/file/d/1DD5ZjFj17KS16Ak0QJiq5MJkMk-nLBJb/view?usp=drivesdk"
      },
      "fn": {
        "status": "available",
        "label": "da2001_2026T2_ET_FN.pdf",
        "url": "https://drive.google.com/file/d/1FmfqG_bhH3KsB-O7qfTJLeBEV1pcgoLv/view?usp=drivesdk"
      },
      "an": {
        "status": "available",
        "label": "da2001_2026T2_ET_AN.pdf",
        "url": "https://drive.google.com/file/d/1OU-fJkXeR_0vtONSlBLw5DGWSHyRYgWj/view?usp=drivesdk"
      }
    }
  },
  {
    "id": "2026-May__CS2001",
    "termId": "2026-May",
    "year": 2026,
    "term": "May",
    "courseCode": "CS2001",
    "papers": {
      "q1": {
        "status": "available",
        "label": "cs2001_2026T2_Q1_NA.pdf",
        "url": "https://drive.google.com/file/d/1yPvjcqdNc-zieDh9cp_f1hOHjzjx0VbP/view?usp=drivesdk"
      },
      "q2": {
        "status": "available",
        "label": "cs2001_2026T2_Q2_NA.pdf",
        "url": "https://drive.google.com/file/d/16MddFW16Srcgqk9_r7rozWwJxHJw5jWb/view?usp=drivesdk"
      },
      "fn": {
        "status": "available",
        "label": "cs2001_2026T2_ET_FN.pdf",
        "url": "https://drive.google.com/file/d/1zjtOJs15zSvg1Ju8TQRGsAKQtisPIOLM/view?usp=drivesdk"
      },
      "an": {
        "status": "available",
        "label": "cs2001_2026T2_ET_AN.pdf",
        "url": "https://drive.google.com/file/d/1MDod8MYQGFE3nvyAmWibN89Em0DqOU2w/view?usp=drivesdk"
      }
    }
  },
  {
    "id": "2026-May__CS2002",
    "termId": "2026-May",
    "year": 2026,
    "term": "May",
    "courseCode": "CS2002",
    "papers": {
      "q1": {
        "status": "available",
        "label": "cs2002_2026T2_Q1_NA.pdf",
        "url": "https://drive.google.com/file/d/1eM95yo0jKhB87BzesGAuFt5erOCoTkj2/view?usp=drivesdk"
      },
      "q2": {
        "status": "available",
        "label": "cs2002_2026T2_Q2_NA.pdf",
        "url": "https://drive.google.com/file/d/1sW-wZkq1-UgjuOWsiHQz0Vt6wZZDh3pD/view?usp=drivesdk"
      },
      "fn": {
        "status": "available",
        "label": "cs2002_2026T2_ET_FN.pdf",
        "url": "https://drive.google.com/file/d/1TKdXUryomODt20K9GEGADQ4_T0bxyN0c/view?usp=drivesdk"
      },
      "an": {
        "status": "available",
        "label": "cs2002_2026T2_ET_AN.pdf",
        "url": "https://drive.google.com/file/d/1sj4J-CTH6QTmu23dY03RUcARmr8RfQSw/view?usp=drivesdk"
      }
    }
  },
  {
    "id": "2026-May__CS2003",
    "termId": "2026-May",
    "year": 2026,
    "term": "May",
    "courseCode": "CS2003",
    "papers": {
      "q1": {
        "status": "available",
        "label": "cs2003_2026T2_Q1_NA.pdf",
        "url": "https://drive.google.com/file/d/1D-PFcgodVvcxT3ECa-vIdZMqfcg0gcFM/view?usp=drivesdk"
      },
      "q2": {
        "status": "available",
        "label": "cs2003_2026T2_Q2_NA.pdf",
        "url": "https://drive.google.com/file/d/1orEuTHBjWvmfxdh6caDCL-jCT3gMSIy9/view?usp=drivesdk"
      },
      "fn": {
        "status": "available",
        "label": "cs2003_2026T2_ET_FN.pdf",
        "url": "https://drive.google.com/file/d/1m1YrbN28jiMCZfev9o6yfXq3SnrY3Fv8/view?usp=drivesdk"
      },
      "an": {
        "status": "no_exam",
        "label": "No AN Session"
      }
    }
  },
  {
    "id": "2026-May__CS2005",
    "termId": "2026-May",
    "year": 2026,
    "term": "May",
    "courseCode": "CS2005",
    "papers": {
      "q1": {
        "status": "available",
        "label": "cs2005_2026T2_Q1_NA.pdf",
        "url": "https://drive.google.com/file/d/1871eLpJyARLuVjwMzQWCBG3xXrRpPG_C/view?usp=drivesdk"
      },
      "q2": {
        "status": "available",
        "label": "cs2005_2026T2_Q2_NA.pdf",
        "url": "https://drive.google.com/file/d/14ODFeDeAT8oWqCTMwNJP8vMXQi3a1C1A/view?usp=drivesdk"
      },
      "fn": {
        "status": "available",
        "label": "cs2005_2026T2_ET_FN.pdf",
        "url": "https://drive.google.com/file/d/17wiNBmL-WOW60qOSM3a3VTaVmCqibiYn/view?usp=drivesdk"
      },
      "an": {
        "status": "available",
        "label": "cs2005_2026T2_ET_AN.pdf",
        "url": "https://drive.google.com/file/d/1qq72w_Mu-YwknaaOOMQUoU4grVPt2OZb/view?usp=drivesdk"
      }
    }
  },
  {
    "id": "2026-May__CS2006",
    "termId": "2026-May",
    "year": 2026,
    "term": "May",
    "courseCode": "CS2006",
    "papers": {
      "q1": {
        "status": "available",
        "label": "cs2006_2026T2_Q1_NA.pdf",
        "url": "https://drive.google.com/file/d/1tUyoPX0nCtXQnOUKnEh4wJ2-PsGtNOxW/view?usp=drivesdk"
      },
      "q2": {
        "status": "available",
        "label": "cs2006_2026T2_Q2_NA.pdf",
        "url": "https://drive.google.com/file/d/1WssbakW7iJtagWysGTFWl8ZPWh2vrKC3/view?usp=drivesdk"
      },
      "fn": {
        "status": "available",
        "label": "cs2006_2026T2_ET_FN.pdf",
        "url": "https://drive.google.com/file/d/1-8OfeotxshiOF6Xmff2Shb5B0zS_Al09/view?usp=drivesdk"
      },
      "an": {
        "status": "available",
        "label": "cs2006_2026T2_ET_AN.pdf",
        "url": "https://drive.google.com/file/d/1WHeQLu6FyQRpIxERzEWwIYPt1Uddhmul/view?usp=drivesdk"
      }
    }
  },
  {
    "id": "2026-May__SE2001",
    "termId": "2026-May",
    "year": 2026,
    "term": "May",
    "courseCode": "SE2001",
    "papers": {
      "q1": {
        "status": "available",
        "label": "se2001_2026T2_Q1_NA.pdf",
        "url": "https://drive.google.com/file/d/1y2lVmTm8aZ9sT8oGNsDEt4kajs3ofYcW/view?usp=drivesdk"
      },
      "q2": {
        "status": "no_exam",
        "label": "No Quiz 2"
      },
      "fn": {
        "status": "available",
        "label": "se2001_2026T2_ET_FN.pdf",
        "url": "https://drive.google.com/file/d/1InvQGo4MO8oGDy7rdaAXaAWvZnb55PjP/view?usp=drivesdk"
      },
      "an": {
        "status": "available",
        "label": "se2001_2026T2_ET_AN.pdf",
        "url": "https://drive.google.com/file/d/1n14rZXGezlXTJzXfAFxRxRN67kzURpjD/view?usp=drivesdk"
      }
    }
  },
  {
    "id": "2026-Jan__CS2004",
    "termId": "2026-Jan",
    "year": 2026,
    "term": "Jan",
    "courseCode": "CS2004",
    "papers": {
      "q1": {
        "status": "available",
        "label": "cs2004_2026T1_Q1_NA.pdf",
        "url": "https://drive.google.com/file/d/19QsoSA0Ys9CS7c9iNYwRdDmjp49Uit2q/view?usp=drivesdk"
      },
      "q2": {
        "status": "available",
        "label": "cs2004_2026T1_Q2_NA.pdf",
        "url": "https://drive.google.com/file/d/1zDkGEbvWHfzBTAOqefpIA636l2-Av1BU/view?usp=drivesdk"
      },
      "fn": {
        "status": "available",
        "label": "cs2004_2026T1_ET_FN.pdf",
        "url": "https://drive.google.com/file/d/18b7WEHcshYhT0WUvG78RF8fCN0yKujup/view?usp=drivesdk"
      },
      "an": {
        "status": "available",
        "label": "cs2004_2026T1_ET_AN.pdf",
        "url": "https://drive.google.com/file/d/1754pS6qdWUG59nsq6pAv2n0YF_j_5Viu/view?usp=drivesdk"
      }
    }
  },
  {
    "id": "2026-Jan__CS2007",
    "termId": "2026-Jan",
    "year": 2026,
    "term": "Jan",
    "courseCode": "CS2007",
    "papers": {
      "q1": {
        "status": "available",
        "label": "cs2007_2026T1_Q1_NA.pdf",
        "url": "https://drive.google.com/file/d/1aHReXdEivZRMeghcMhFGi5vcwgMeQGYF/view?usp=drivesdk"
      },
      "q2": {
        "status": "available",
        "label": "cs2007_2026T1_Q2_NA.pdf",
        "url": "https://drive.google.com/file/d/1O9XfqSiygNUmD0n5qkqn_tVERmhHpUQN/view?usp=drivesdk"
      },
      "fn": {
        "status": "available",
        "label": "cs2007_2026T1_ET_FN.pdf",
        "url": "https://drive.google.com/file/d/15nefdhOx-t7PQ85dKZFr2YVOG13k4Qb9/view?usp=drivesdk"
      },
      "an": {
        "status": "available",
        "label": "cs2007_2026T1_ET_AN.pdf",
        "url": "https://drive.google.com/file/d/1FJTBXyz0as2yagE5wsCbs5W83hzOUl3E/view?usp=drivesdk"
      }
    }
  },
  {
    "id": "2026-Jan__CS2008",
    "termId": "2026-Jan",
    "year": 2026,
    "term": "Jan",
    "courseCode": "CS2008",
    "papers": {
      "q1": {
        "status": "no_exam",
        "label": "No Quiz 1"
      },
      "q2": {
        "status": "no_exam",
        "label": "No Quiz 2"
      },
      "fn": {
        "status": "available",
        "label": "cs2008_2026T1_ET_FN.pdf",
        "url": "https://drive.google.com/file/d/1TDv2PXke-BLvZOM6Zg6vHCWJAAnwqp8a/view?usp=drivesdk"
      },
      "an": {
        "status": "available",
        "label": "cs2008_2026T1_ET_AN.pdf",
        "url": "https://drive.google.com/file/d/1Vu8FQtcFNtEGWW6LY4fjK7eZn_fz8_7T/view?usp=drivesdk"
      }
    }
  },
  {
    "id": "2026-Jan__MS2001",
    "termId": "2026-Jan",
    "year": 2026,
    "term": "Jan",
    "courseCode": "MS2001",
    "papers": {
      "q1": {
        "status": "available",
        "label": "ms2001_2026T1_Q1_NA.pdf",
        "url": "https://drive.google.com/file/d/1lzKC_eCje1a7MQnLnUhNu43WPM3KCz8e/view?usp=drivesdk"
      },
      "q2": {
        "status": "available",
        "label": "ms2001_2026T1_Q2_NA.pdf",
        "url": "https://drive.google.com/file/d/1wstKiD0Ng-cGe_wn7T306rxBfqKxWBFV/view?usp=drivesdk"
      },
      "fn": {
        "status": "available",
        "label": "ms2001_2026T1_ET_FN.pdf",
        "url": "https://drive.google.com/file/d/1Qdj5WZz1-UOHkiKUwsN03pp4gPsGxbcw/view?usp=drivesdk"
      },
      "an": {
        "status": "no_exam",
        "label": "No AN Session"
      }
    }
  },
  {
    "id": "2026-Jan__MS2002",
    "termId": "2026-Jan",
    "year": 2026,
    "term": "Jan",
    "courseCode": "MS2002",
    "papers": {
      "q1": {
        "status": "available",
        "label": "ms2002_2026T1_Q1_NA.pdf",
        "url": "https://drive.google.com/file/d/1seiW7kS4PbxKw4hnzplaHGp8JLZVwaLB/view?usp=drivesdk"
      },
      "q2": {
        "status": "available",
        "label": "ms2002_2026T1_Q2_NA.pdf",
        "url": "https://drive.google.com/file/d/1TGbPZ1oYcI5JYP-iPD1DJhsvxnUOV-fd/view?usp=drivesdk"
      },
      "fn": {
        "status": "available",
        "label": "ms2002_2026T1_ET_FN.pdf",
        "url": "https://drive.google.com/file/d/1iI5LeEhrW35aWCrKwVHM1adNnAsYm6Kb/view?usp=drivesdk"
      },
      "an": {
        "status": "no_exam",
        "label": "No AN Session"
      }
    }
  },
  {
    "id": "2026-Jan__SE2002",
    "termId": "2026-Jan",
    "year": 2026,
    "term": "Jan",
    "courseCode": "SE2002",
    "papers": {
      "q1": {
        "status": "no_exam",
        "label": "No Quiz 1"
      },
      "q2": {
        "status": "no_exam",
        "label": "No Quiz 2"
      },
      "fn": {
        "status": "available",
        "label": "se2002_2026T1_ET_FN.pdf",
        "url": "https://drive.google.com/file/d/1A1RvZIPdhlX9HiPVmviBj5ct9htLPgsY/view?usp=drivesdk"
      },
      "an": {
        "status": "available",
        "label": "se2002_2026T1_ET_AN.pdf",
        "url": "https://drive.google.com/file/d/1aFVWqw3dXuynu5ZEz-AU_ZQyj0yn_hF1/view?usp=drivesdk"
      }
    }
  },
  {
    "id": "2026-Jan__DA2001",
    "termId": "2026-Jan",
    "year": 2026,
    "term": "Jan",
    "courseCode": "DA2001",
    "papers": {
      "q1": {
        "status": "available",
        "label": "da2001_2026T1_Q1_NA.pdf",
        "url": "https://drive.google.com/file/d/1WQ2a1NryMIamAKQjb1PxbY8ogukwjqH1/view?usp=drivesdk"
      },
      "q2": {
        "status": "available",
        "label": "da2001_2026T1_Q2_NA.pdf",
        "url": "https://drive.google.com/file/d/1Mk5XM1DuL42k6pZu44uOKfokFKfT9_xj/view?usp=drivesdk"
      },
      "fn": {
        "status": "no_exam",
        "label": "No FN Session"
      },
      "an": {
        "status": "available",
        "label": "da2001_2026T1_ET_AN.pdf",
        "url": "https://drive.google.com/file/d/1-X-ibXrEoNsRHWCYDcMzm0nYq0xdpnfQ/view?usp=drivesdk"
      }
    }
  },
  {
    "id": "2026-Jan__CS2001",
    "termId": "2026-Jan",
    "year": 2026,
    "term": "Jan",
    "courseCode": "CS2001",
    "papers": {
      "q1": {
        "status": "available",
        "label": "cs2001_2026T1_Q1_NA.pdf",
        "url": "https://drive.google.com/file/d/1H6zv4FVryVQLPZVCw2OJfD0sJkREubQu/view?usp=drivesdk"
      },
      "q2": {
        "status": "available",
        "label": "cs2001_2026T1_Q2_NA.pdf",
        "url": "https://drive.google.com/file/d/1-U0oIws12RQZVcTHQRGaepK163qQpXky/view?usp=drivesdk"
      },
      "fn": {
        "status": "available",
        "label": "cs2001_2026T1_ET_FN.pdf",
        "url": "https://drive.google.com/file/d/1jUEJj0Uh6mZDrfQyYoGQ1tTvS9Zcfwk-/view?usp=drivesdk"
      },
      "an": {
        "status": "available",
        "label": "cs2001_2026T1_ET_AN.pdf",
        "url": "https://drive.google.com/file/d/1_td8MbqP1RBdgTVFYjnloD6elqd7Ri7Q/view?usp=drivesdk"
      }
    }
  },
  {
    "id": "2026-Jan__CS2002",
    "termId": "2026-Jan",
    "year": 2026,
    "term": "Jan",
    "courseCode": "CS2002",
    "papers": {
      "q1": {
        "status": "available",
        "label": "cs2002_2026T1_Q1_NA.pdf",
        "url": "https://drive.google.com/file/d/1v6mj1YzdcBMh66BSPrIgajhhvLCR2UX-/view?usp=drivesdk"
      },
      "q2": {
        "status": "available",
        "label": "cs2002_2026T1_Q2_NA.pdf",
        "url": "https://drive.google.com/file/d/1hOAuR2DCwzE95OA-2Jmsvafc7A_7hrAp/view?usp=drivesdk"
      },
      "fn": {
        "status": "available",
        "label": "cs2002_2026T1_ET_FN.pdf",
        "url": "https://drive.google.com/file/d/1Vgd1a71xDpXTVBMwwRjnZ1EZ2ZzRdzua/view?usp=drivesdk"
      },
      "an": {
        "status": "available",
        "label": "cs2002_2026T1_ET_AN.pdf",
        "url": "https://drive.google.com/file/d/1_0dRpFogXeTz66i2HcbsWazR588ywtFW/view?usp=drivesdk"
      }
    }
  },
  {
    "id": "2026-Jan__CS2003",
    "termId": "2026-Jan",
    "year": 2026,
    "term": "Jan",
    "courseCode": "CS2003",
    "papers": {
      "q1": {
        "status": "available",
        "label": "cs2003_2026T1_Q1_NA.pdf",
        "url": "https://drive.google.com/file/d/1Aqk67qw9-PeyCVshZULkv4udFyoCnwf6/view?usp=drivesdk"
      },
      "q2": {
        "status": "available",
        "label": "cs2003_2026T1_Q2_NA.pdf",
        "url": "https://drive.google.com/file/d/1N1iT9Hw3LNNgUJvYsyuIAHyV1jNoOVyD/view?usp=drivesdk"
      },
      "fn": {
        "status": "available",
        "label": "cs2003_2026T1_ET_FN.pdf",
        "url": "https://drive.google.com/file/d/1OKlp6gL1Ss8nriA80R-Cfyv4qBEH84G5/view?usp=drivesdk"
      },
      "an": {
        "status": "no_exam",
        "label": "No AN Session"
      }
    }
  },
  {
    "id": "2026-Jan__CS2005",
    "termId": "2026-Jan",
    "year": 2026,
    "term": "Jan",
    "courseCode": "CS2005",
    "papers": {
      "q1": {
        "status": "available",
        "label": "cs2005_2026T1_Q1_NA.pdf",
        "url": "https://drive.google.com/file/d/1P5q-Rbc6yzur6CNGmiSeBRvZh_llm0um/view?usp=drivesdk"
      },
      "q2": {
        "status": "available",
        "label": "cs2005_2026T1_Q2_NA.pdf",
        "url": "https://drive.google.com/file/d/1On7RcxO1yKvvUynvcP-JROeCnFg_-HkD/view?usp=drivesdk"
      },
      "fn": {
        "status": "available",
        "label": "cs2005_2026T1_ET_FN.pdf",
        "url": "https://drive.google.com/file/d/1vCUH2u_aXmDx6_HXiL0b0j6x2AbJrIzh/view?usp=drivesdk"
      },
      "an": {
        "status": "available",
        "label": "cs2005_2026T1_ET_AN.pdf",
        "url": "https://drive.google.com/file/d/1zmt9s1eCZRJjkMmln09XP8D5YgexRKTd/view?usp=drivesdk"
      }
    }
  },
  {
    "id": "2026-Jan__CS2006",
    "termId": "2026-Jan",
    "year": 2026,
    "term": "Jan",
    "courseCode": "CS2006",
    "papers": {
      "q1": {
        "status": "available",
        "label": "cs2006_2026T1_Q1_NA.pdf",
        "url": "https://drive.google.com/file/d/1NNsselLUjnSY-xeg6Vc4u_lcqmwkZWQC/view?usp=drivesdk"
      },
      "q2": {
        "status": "available",
        "label": "cs2006_2026T1_Q2_NA.pdf",
        "url": "https://drive.google.com/file/d/1C0NMxytSL33lhkub8ZPYNXQAZZYNsIxA/view?usp=drivesdk"
      },
      "fn": {
        "status": "available",
        "label": "cs2006_2026T1_ET_FN.pdf",
        "url": "https://drive.google.com/file/d/113q9_yBgGurFWIyZobi9nhCfsJwqvvlp/view?usp=drivesdk"
      },
      "an": {
        "status": "available",
        "label": "cs2006_2026T1_ET_AN.pdf",
        "url": "https://drive.google.com/file/d/1fLq1MDK0cxupT5b4EztBzBYioU4cITK1/view?usp=drivesdk"
      }
    }
  },
  {
    "id": "2026-Jan__SE2001",
    "termId": "2026-Jan",
    "year": 2026,
    "term": "Jan",
    "courseCode": "SE2001",
    "papers": {
      "q1": {
        "status": "available",
        "label": "se2001_2026T1_Q1_NA.pdf",
        "url": "https://drive.google.com/file/d/1fjzM5637F3cUNY6o0MfG5SjZq0c6vEE9/view?usp=drivesdk"
      },
      "q2": {
        "status": "no_exam",
        "label": "No Quiz 2"
      },
      "fn": {
        "status": "available",
        "label": "se2001_2026T1_ET_FN.pdf",
        "url": "https://drive.google.com/file/d/1C8lwTcxp4dn2QOZgWMTFle8kOHrh-8m6/view?usp=drivesdk"
      },
      "an": {
        "status": "available",
        "label": "se2001_2026T1_ET_AN.pdf",
        "url": "https://drive.google.com/file/d/1xDLPx8M4SwG7CT_sDTdyb8LVTvuMNZSM/view?usp=drivesdk"
      }
    }
  },
  {
    "id": "2025-Sep__CS2004",
    "termId": "2025-Sep",
    "year": 2025,
    "term": "Sep",
    "courseCode": "CS2004",
    "papers": {
      "q1": {
        "status": "available",
        "label": "cs2004_2025T3_Q1_AN.pdf",
        "url": "https://drive.google.com/file/d/1EV1UBfgGEOFBIHAhu6nr7cqnK66olk_j/view?usp=drivesdk"
      },
      "q2": {
        "status": "available",
        "label": "cs2004_2025T3_Q2_NA.pdf",
        "url": "https://drive.google.com/file/d/1GC8StWhZ7mN-r5TtihV_uHDfnwDkLnci/view?usp=drivesdk"
      },
      "fn": {
        "status": "available",
        "label": "cs2004_2025T3_ET_FN.pdf",
        "url": "https://drive.google.com/file/d/1oZCNB1le7vMO3jXGHV9WoxSLE5fSSi09/view?usp=drivesdk"
      },
      "an": {
        "status": "available",
        "label": "cs2004_2025T3_ET_AN.pdf",
        "url": "https://drive.google.com/file/d/1kR10zIWUBz4ywlWybtUxYKzvWjNFrJmf/view?usp=drivesdk"
      }
    }
  },
  {
    "id": "2025-Sep__CS2007",
    "termId": "2025-Sep",
    "year": 2025,
    "term": "Sep",
    "courseCode": "CS2007",
    "papers": {
      "q1": {
        "status": "available",
        "label": "cs2007_2025T3_Q1_AN.pdf",
        "url": "https://drive.google.com/file/d/1XrZLLyDHZf6QixXvJgKeMkpxOvOZzUFw/view?usp=drivesdk"
      },
      "q2": {
        "status": "available",
        "label": "cs2007_2025T3_Q2_NA.pdf",
        "url": "https://drive.google.com/file/d/1CtmiJqrjxQB4gIxuLE9HZfAY2I_OVa17/view?usp=drivesdk"
      },
      "fn": {
        "status": "available",
        "label": "cs2007_2025T3_ET_FN.pdf",
        "url": "https://drive.google.com/file/d/1oZCNB1le7vMO3jXGHV9WoxSLE5fSSi09/view?usp=drivesdk"
      },
      "an": {
        "status": "available",
        "label": "cs2007_2025T3_ET_AN.pdf",
        "url": "https://drive.google.com/file/d/1kR10zIWUBz4ywlWybtUxYKzvWjNFrJmf/view?usp=drivesdk"
      }
    }
  },
  {
    "id": "2025-Sep__CS2008",
    "termId": "2025-Sep",
    "year": 2025,
    "term": "Sep",
    "courseCode": "CS2008",
    "papers": {
      "q1": {
        "status": "no_exam",
        "label": "No Quiz 1"
      },
      "q2": {
        "status": "no_exam",
        "label": "No Quiz 2"
      },
      "fn": {
        "status": "available",
        "label": "cs2008_2025T3_ET_FN.pdf",
        "url": "https://drive.google.com/file/d/1Y3JzAU0Bf-HeoocOREjKosbYWKTNBivp/view?usp=drivesdk"
      },
      "an": {
        "status": "available",
        "label": "cs2008_2025T3_ET_AN.pdf",
        "url": "https://drive.google.com/file/d/1FjZtq-La26NNMCxfvQoMQ9AuR5RpP-Ik/view?usp=drivesdk"
      }
    }
  },
  {
    "id": "2025-Sep__MS2001",
    "termId": "2025-Sep",
    "year": 2025,
    "term": "Sep",
    "courseCode": "MS2001",
    "papers": {
      "q1": {
        "status": "no_exam",
        "label": "No Quiz 1"
      },
      "q2": {
        "status": "available",
        "label": "ms2001_2025T3_Q2_NA.pdf",
        "url": "https://drive.google.com/file/d/1wt5FsPFGUajj835Ptyv80NMJQB2XLO7X/view?usp=drivesdk"
      },
      "fn": {
        "status": "available",
        "label": "ms2001_2025T3_ET_FN.pdf",
        "url": "https://drive.google.com/file/d/1khuYbXhWkDRGSGS85rOG2UziaRvkjxaH/view?usp=drivesdk"
      },
      "an": {
        "status": "available",
        "label": "ms2001_2025T3_ET_AN.pdf",
        "url": "https://drive.google.com/file/d/14tbg_RXIRT12pbT5NcwClvrcyn3PyNKL/view?usp=drivesdk"
      }
    }
  },
  {
    "id": "2025-Sep__MS2002",
    "termId": "2025-Sep",
    "year": 2025,
    "term": "Sep",
    "courseCode": "MS2002",
    "papers": {
      "q1": {
        "status": "available",
        "label": "ms2002_2025T3_Q1_AN.pdf",
        "url": "https://drive.google.com/file/d/126S-zJLL6B1atbT4Ml0ff7cqEA9HVcVr/view?usp=drivesdk"
      },
      "q2": {
        "status": "available",
        "label": "ms2002_2025T3_Q2_NA.pdf",
        "url": "https://drive.google.com/file/d/1lDuFPB7PoW5n40IdRq3xlP4a1jVpkyRj/view?usp=drivesdk"
      },
      "fn": {
        "status": "available",
        "label": "ms2002_2025T3_ET_FN.pdf",
        "url": "https://drive.google.com/file/d/1WfrvIy7vltDuz101azO4fsas-NR6035N/view?usp=drivesdk"
      },
      "an": {
        "status": "available",
        "label": "ms2002_2025T3_ET_AN.pdf",
        "url": "https://drive.google.com/file/d/1jKn8CbIzChU1usCBvpuvfJR5tBK_B3Sx/view?usp=drivesdk"
      }
    }
  },
  {
    "id": "2025-Sep__SE2002",
    "termId": "2025-Sep",
    "year": 2025,
    "term": "Sep",
    "courseCode": "SE2002",
    "papers": {
      "q1": {
        "status": "no_exam",
        "label": "No Quiz 1"
      },
      "q2": {
        "status": "no_exam",
        "label": "No Quiz 2"
      },
      "fn": {
        "status": "available",
        "label": "se2002_2025T3_ET_FN.pdf",
        "url": "https://drive.google.com/file/d/1vPwH-U7yFeGMmf5hWxosQPnVLyNyvPWQ/view?usp=drivesdk"
      },
      "an": {
        "status": "available",
        "label": "se2002_2025T3_ET_AN.pdf",
        "url": "https://drive.google.com/file/d/1beSe63eyOKXnM8Wp4pzSRTamDFZVu74P/view?usp=drivesdk"
      }
    }
  },
  {
    "id": "2025-Sep__DA2001",
    "termId": "2025-Sep",
    "year": 2025,
    "term": "Sep",
    "courseCode": "DA2001",
    "papers": {
      "q1": {
        "status": "available",
        "label": "da2001_2025T3_Q1_AN.pdf",
        "url": "https://drive.google.com/file/d/1w0YK7p5ppqP_GPA6sQX62f4QUiCvYwBV/view?usp=drivesdk"
      },
      "q2": {
        "status": "available",
        "label": "da2001_2025T3_Q2_NA.pdf",
        "url": "https://drive.google.com/file/d/1przOX-7orx3cb05n14Y4DAsuURRXEXC1/view?usp=drivesdk"
      },
      "fn": {
        "status": "available",
        "label": "da2001_2025T3_ET_FN.pdf",
        "url": "https://drive.google.com/file/d/1dD8Pb62kQIES1H5fjYpVzM1BCAv3NIyE/view?usp=drivesdk"
      },
      "an": {
        "status": "no_exam",
        "label": "No AN Session"
      }
    }
  },
  {
    "id": "2025-Sep__CS2001",
    "termId": "2025-Sep",
    "year": 2025,
    "term": "Sep",
    "courseCode": "CS2001",
    "papers": {
      "q1": {
        "status": "available",
        "label": "cs2001_2025T3_Q1_AN.pdf",
        "url": "https://drive.google.com/file/d/1c4t8CMwwlwU1zhfTtod-vq-HbybUKRCo/view?usp=drivesdk"
      },
      "q2": {
        "status": "available",
        "label": "cs2001_2025T3_Q2_NA.pdf",
        "url": "https://drive.google.com/file/d/1Z3G6mUPVeRn5im484ZKF5rC1Y0cXcLRT/view?usp=drivesdk"
      },
      "fn": {
        "status": "available",
        "label": "cs2001_2025T3_ET_FN.pdf",
        "url": "https://drive.google.com/file/d/1vXCVpT_7S2K1xKh9Jcm8v6sPbgNgv3tC/view?usp=drivesdk"
      },
      "an": {
        "status": "available",
        "label": "cs2001_2025T3_ET_AN.pdf",
        "url": "https://drive.google.com/file/d/1KVQoeY3rR1VagN2GR09k6U41UHtEswl8/view?usp=drivesdk"
      }
    }
  },
  {
    "id": "2025-Sep__CS2002",
    "termId": "2025-Sep",
    "year": 2025,
    "term": "Sep",
    "courseCode": "CS2002",
    "papers": {
      "q1": {
        "status": "available",
        "label": "cs2002_2025T3_Q1_AN.pdf",
        "url": "https://drive.google.com/file/d/1yYNAX9wqjTCnMxatV_kscpSXNOAobD95/view?usp=drivesdk"
      },
      "q2": {
        "status": "available",
        "label": "cs2002_2025T3_Q2_NA.pdf",
        "url": "https://drive.google.com/file/d/1zp65e7Dq-ux9sUdAR8Bx3-_7A4Wo3Ok8/view?usp=drivesdk"
      },
      "fn": {
        "status": "available",
        "label": "cs2002_2025T3_ET_FN.pdf",
        "url": "https://drive.google.com/file/d/11fcaoZZwE7TC374NJJXqfFo9lix9FjWb/view?usp=drivesdk"
      },
      "an": {
        "status": "available",
        "label": "cs2002_2025T3_ET_AN.pdf",
        "url": "https://drive.google.com/file/d/1eO5vuTI5F2Yfo24al9VUIjd3qpYpMmOI/view?usp=drivesdk"
      }
    }
  },
  {
    "id": "2025-Sep__CS2003",
    "termId": "2025-Sep",
    "year": 2025,
    "term": "Sep",
    "courseCode": "CS2003",
    "papers": {
      "q1": {
        "status": "available",
        "label": "cs2003_2025T3_Q1_AN.pdf",
        "url": "https://drive.google.com/file/d/1I6Dyfua62Gei9SWzhIUgRPrrUJSLPF-K/view?usp=drivesdk"
      },
      "q2": {
        "status": "available",
        "label": "cs2003_2025T3_Q2_NA.pdf",
        "url": "https://drive.google.com/file/d/1EbFytHi2REA7YV_D-IBCvZ0P6wZeSFSl/view?usp=drivesdk"
      },
      "fn": {
        "status": "no_exam",
        "label": "No FN Session"
      },
      "an": {
        "status": "available",
        "label": "cs2003_2025T3_ET_AN.pdf",
        "url": "https://drive.google.com/file/d/1mXXOLvJWeYkXzluNrBn0pkFFfajhOIvT/view?usp=drivesdk"
      }
    }
  },
  {
    "id": "2025-Sep__CS2005",
    "termId": "2025-Sep",
    "year": 2025,
    "term": "Sep",
    "courseCode": "CS2005",
    "papers": {
      "q1": {
        "status": "available",
        "label": "cs2005_2025T3_Q1_AN.pdf",
        "url": "https://drive.google.com/file/d/1wNXCXKeK1y-5cSdhzod3eahs1FLc-w_w/view?usp=drivesdk"
      },
      "q2": {
        "status": "available",
        "label": "cs2005_2025T3_Q2_NA.pdf",
        "url": "https://drive.google.com/file/d/1uAlBVDg1wRhYgHoChWyIUaUQMuMiS5yU/view?usp=drivesdk"
      },
      "fn": {
        "status": "no_exam",
        "label": "No FN Session"
      },
      "an": {
        "status": "available",
        "label": "cs2005_2025T3_ET_AN.pdf",
        "url": "https://drive.google.com/file/d/1TcKuLRT2xl-SI-wxFzltUscuO8_lNmRB/view?usp=drivesdk"
      }
    }
  },
  {
    "id": "2025-Sep__CS2006",
    "termId": "2025-Sep",
    "year": 2025,
    "term": "Sep",
    "courseCode": "CS2006",
    "papers": {
      "q1": {
        "status": "available",
        "label": "cs2006_2025T3_Q1_AN.pdf",
        "url": "https://drive.google.com/file/d/1VFLAe-Hs1rASLaOxxTIaomNaB0A0_D0V/view?usp=drivesdk"
      },
      "q2": {
        "status": "available",
        "label": "cs2006_2025T3_Q2_NA.pdf",
        "url": "https://drive.google.com/file/d/1GPF-x3REhUq3YssSPfB-MKI5i4e2oJa0/view?usp=drivesdk"
      },
      "fn": {
        "status": "no_exam",
        "label": "No FN Session"
      },
      "an": {
        "status": "available",
        "label": "cs2006_2025T3_ET_AN.pdf",
        "url": "https://drive.google.com/file/d/1TAZEPj3eSN976l9zVgb3fVwWHkfKfr0v/view?usp=drivesdk"
      }
    }
  },
  {
    "id": "2025-Sep__SE2001",
    "termId": "2025-Sep",
    "year": 2025,
    "term": "Sep",
    "courseCode": "SE2001",
    "papers": {
      "q1": {
        "status": "available",
        "label": "se2001_2025T3_Q1_AN.pdf",
        "url": "https://drive.google.com/file/d/1P3wrwKl4dVg6ZXBuK1FFwNTYIQmmuE7R/view?usp=drivesdk"
      },
      "q2": {
        "status": "no_exam",
        "label": "No Quiz 2"
      },
      "fn": {
        "status": "available",
        "label": "se2001_2025T3_ET_FN.pdf",
        "url": "https://drive.google.com/file/d/1DQL3xBPmUsykIAoKaGleDF7tJYHb2GrT/view?usp=drivesdk"
      },
      "an": {
        "status": "available",
        "label": "se2001_2025T3_ET_AN.pdf",
        "url": "https://drive.google.com/file/d/1eoUZ17XZtcGNZ5U3k-NyeB99Ofe0a61X/view?usp=drivesdk"
      }
    }
  },
  {
    "id": "2025-May__CS2004",
    "termId": "2025-May",
    "year": 2025,
    "term": "May",
    "courseCode": "CS2004",
    "papers": {
      "q1": {
        "status": "available",
        "label": "cs2004_2025T2_Q1_AN.pdf",
        "url": "https://drive.google.com/file/d/1ZDWmgV0JdfImq1I2B70FyZxyn4D8aQUg/view?usp=drivesdk"
      },
      "q2": {
        "status": "available",
        "label": "cs2004_2025T2_Q2_AN.pdf",
        "url": "https://drive.google.com/file/d/1rUPRM2jTMXKjYwILXhayhkEs5_hQNK-A/view?usp=drivesdk"
      },
      "fn": {
        "status": "available",
        "label": "cs2004_2025T2_ET_FN.pdf",
        "url": "https://drive.google.com/file/d/1pgjpAqh5hYbXZkeFM5AD3BcCHXIX78P6/view?usp=drivesdk"
      },
      "an": {
        "status": "available",
        "label": "cs2004_2025T2_ET_AN.pdf",
        "url": "https://drive.google.com/file/d/1A0K3IGR83HfTIugq4PYWwFatQLdxi--Q/view?usp=drivesdk"
      }
    }
  },
  {
    "id": "2025-May__CS2007",
    "termId": "2025-May",
    "year": 2025,
    "term": "May",
    "courseCode": "CS2007",
    "papers": {
      "q1": {
        "status": "available",
        "label": "cs2007_2025T2_Q1_AN.pdf",
        "url": "https://drive.google.com/file/d/1NmOp0F1EvQDJdWepOnXOCPtkb20oaBHS/view?usp=drivesdk"
      },
      "q2": {
        "status": "available",
        "label": "cs2007_2025T2_Q2_AN.pdf",
        "url": "https://drive.google.com/file/d/1-Azv26D9r2Wh2hqdLkiw6Hs9TeZIy446/view?usp=drivesdk"
      },
      "fn": {
        "status": "available",
        "label": "cs2007_2025T2_ET_FN.pdf",
        "url": "https://drive.google.com/file/d/1DBscL0Gk-hBZ-ObUYa6of5SPcYl6eT7H/view?usp=drivesdk"
      },
      "an": {
        "status": "available",
        "label": "cs2007_2025T2_ET_AN.pdf",
        "url": "https://drive.google.com/file/d/1jYBG2vun3zmgVKr7UjKpHbMcJ6bdqour/view?usp=drivesdk"
      }
    }
  },
  {
    "id": "2025-May__CS2008",
    "termId": "2025-May",
    "year": 2025,
    "term": "May",
    "courseCode": "CS2008",
    "papers": {
      "q1": {
        "status": "no_exam",
        "label": "No Quiz 1"
      },
      "q2": {
        "status": "no_exam",
        "label": "No Quiz 2"
      },
      "fn": {
        "status": "available",
        "label": "cs2008_2025T2_ET_FN.pdf",
        "url": "https://drive.google.com/file/d/19dNfZijEbCkw8V_2-iVGCIyHN1sPAxmd/view?usp=drivesdk"
      },
      "an": {
        "status": "available",
        "label": "cs2008_2025T2_ET_AN.pdf",
        "url": "https://drive.google.com/file/d/1C15DndHF5jrIjLUqPIFTe9vsmOG33IYo/view?usp=drivesdk"
      }
    }
  },
  {
    "id": "2025-May__MS2001",
    "termId": "2025-May",
    "year": 2025,
    "term": "May",
    "courseCode": "MS2001",
    "papers": {
      "q1": {
        "status": "no_exam",
        "label": "No Quiz 1"
      },
      "q2": {
        "status": "available",
        "label": "ms2001_2025T2_Q2_AN.pdf",
        "url": "https://drive.google.com/file/d/1yZpeB5wxycPoGgoMr9EpWDuQo2JlGpyO/view?usp=drivesdk"
      },
      "fn": {
        "status": "available",
        "label": "ms2001_2025T2_ET_FN.pdf",
        "url": "https://drive.google.com/file/d/15AZXcIR9fAv-tywOuCmMlfc_j5CKpdhE/view?usp=drivesdk"
      },
      "an": {
        "status": "available",
        "label": "ms2001_2025T2_ET_AN.pdf",
        "url": "https://drive.google.com/file/d/1YhkAhVBeH7YGKZ1qsXoWXy0HDD68N2xe/view?usp=drivesdk"
      }
    }
  },
  {
    "id": "2025-May__MS2002",
    "termId": "2025-May",
    "year": 2025,
    "term": "May",
    "courseCode": "MS2002",
    "papers": {
      "q1": {
        "status": "available",
        "label": "ms2002_2025T2_Q1_AN.pdf",
        "url": "https://drive.google.com/file/d/1O3gG1-32eC7IoTMWmALDvEWqo6CzlLRt/view?usp=drivesdk"
      },
      "q2": {
        "status": "available",
        "label": "ms2002_2025T2_Q2_AN.pdf",
        "url": "https://drive.google.com/file/d/1TW7IE3SiNxrO9ytebHyJHmv2DILPrDS9/view?usp=drivesdk"
      },
      "fn": {
        "status": "available",
        "label": "ms2002_2025T2_ET_FN.pdf",
        "url": "https://drive.google.com/file/d/1b2Lh_VUoDKpcYz9bfcIW3CMI-SPlgMFq/view?usp=drivesdk"
      },
      "an": {
        "status": "available",
        "label": "ms2002_2025T2_ET_AN.pdf",
        "url": "https://drive.google.com/file/d/1RfZmCqVWJsxEcz66sxop2rnXJ2ym0-69/view?usp=drivesdk"
      }
    }
  },
  {
    "id": "2025-May__SE2002",
    "termId": "2025-May",
    "year": 2025,
    "term": "May",
    "courseCode": "SE2002",
    "papers": {
      "q1": {
        "status": "no_exam",
        "label": "No Quiz 1"
      },
      "q2": {
        "status": "no_exam",
        "label": "No Quiz 2"
      },
      "fn": {
        "status": "available",
        "label": "se2002_2025T2_ET_FN.pdf",
        "url": "https://drive.google.com/file/d/1lG3wOQIx7lEK7PJ4Gp5q3_JY8TAlYHkk/view?usp=drivesdk"
      },
      "an": {
        "status": "available",
        "label": "se2002_2025T2_ET_AN.pdf",
        "url": "https://drive.google.com/file/d/1fepO8GyQitoNltER2wpJvRHaa_-bKzeQ/view?usp=drivesdk"
      }
    }
  },
  {
    "id": "2025-May__DA2001",
    "termId": "2025-May",
    "year": 2025,
    "term": "May",
    "courseCode": "DA2001",
    "papers": {
      "q1": {
        "status": "not_applicable",
        "label": "Not offered"
      },
      "q2": {
        "status": "not_applicable",
        "label": "Not offered"
      },
      "fn": {
        "status": "not_applicable",
        "label": "Not offered"
      },
      "an": {
        "status": "not_applicable",
        "label": "Not offered"
      }
    }
  },
  {
    "id": "2025-May__CS2001",
    "termId": "2025-May",
    "year": 2025,
    "term": "May",
    "courseCode": "CS2001",
    "papers": {
      "q1": {
        "status": "available",
        "label": "cs2001_2025T2_Q1_AN.pdf",
        "url": "https://drive.google.com/file/d/18Dyj2pQHZMohsdMJouv0FV69tHJrXuOS/view?usp=drivesdk"
      },
      "q2": {
        "status": "available",
        "label": "cs2001_2025T2_Q2_AN.pdf",
        "url": "https://drive.google.com/file/d/1lgnmHRtOhA3iYlyr9a4Lxnf5cwWubPU0/view?usp=drivesdk"
      },
      "fn": {
        "status": "available",
        "label": "cs2001_2025T2_ET_FN.pdf",
        "url": "https://drive.google.com/file/d/1FfxO4-3DWW-n9AdGdMBJq4vqwVxKKGqt/view?usp=drivesdk"
      },
      "an": {
        "status": "no_exam",
        "label": "No AN Session"
      }
    }
  },
  {
    "id": "2025-May__CS2002",
    "termId": "2025-May",
    "year": 2025,
    "term": "May",
    "courseCode": "CS2002",
    "papers": {
      "q1": {
        "status": "available",
        "label": "cs2002_2025T2_Q1_AN.pdf",
        "url": "https://drive.google.com/file/d/1L5z3kGabEpik1a57fxYbVgS4jeYGJLEp/view?usp=drivesdk"
      },
      "q2": {
        "status": "available",
        "label": "cs2002_2025T2_Q2_AN.pdf",
        "url": "https://drive.google.com/file/d/1Q0WDG0FY7IseXbODukXBR2NXaTIu0eox/view?usp=drivesdk"
      },
      "fn": {
        "status": "available",
        "label": "cs2002_2025T2_ET_FN.pdf",
        "url": "https://drive.google.com/file/d/1cqkggURMA2YWTP7hGzw62BPK67KJew2d/view?usp=drivesdk"
      },
      "an": {
        "status": "available",
        "label": "cs2002_2025T2_ET_AN.pdf",
        "url": "https://drive.google.com/file/d/1IAvpj5FFitAuImHLxEDW2a_ciwXWLDrW/view?usp=drivesdk"
      }
    }
  },
  {
    "id": "2025-May__CS2003",
    "termId": "2025-May",
    "year": 2025,
    "term": "May",
    "courseCode": "CS2003",
    "papers": {
      "q1": {
        "status": "available",
        "label": "cs2003_2025T2_Q1_AN.pdf",
        "url": "https://drive.google.com/file/d/12BBjG1-daOhXPfVX6wVchOXyL9soMIQs/view?usp=drivesdk"
      },
      "q2": {
        "status": "available",
        "label": "cs2003_2025T2_Q2_AN.pdf",
        "url": "https://drive.google.com/file/d/1f2rAmoYkOJmRDfp_bToG_aGgaBx2IXNu/view?usp=drivesdk"
      },
      "fn": {
        "status": "available",
        "label": "cs2003_2025T2_ET_FN.pdf",
        "url": "https://drive.google.com/file/d/1ySBpySHA6mSAEI9-BF7BzsJFHQ-fW-ks/view?usp=drivesdk"
      },
      "an": {
        "status": "available",
        "label": "cs2003_2025T2_ET_AN.pdf",
        "url": "https://drive.google.com/file/d/14quiXioIyYnmvknR1nPH5zNovtsfZE-9/view?usp=drivesdk"
      }
    }
  },
  {
    "id": "2025-May__CS2005",
    "termId": "2025-May",
    "year": 2025,
    "term": "May",
    "courseCode": "CS2005",
    "papers": {
      "q1": {
        "status": "available",
        "label": "cs2005_2025T2_Q1_AN.pdf",
        "url": "https://drive.google.com/file/d/1691WYRYCYLc9heZ5iXGKbByvsdqcRRal/view?usp=drivesdk"
      },
      "q2": {
        "status": "available",
        "label": "cs2005_2025T2_Q2_AN.pdf",
        "url": "https://drive.google.com/file/d/1MB0nDXz1-hOJaEtse1v6z0iBwSbyRjNf/view?usp=drivesdk"
      },
      "fn": {
        "status": "available",
        "label": "cs2005_2025T2_ET_FN.pdf",
        "url": "https://drive.google.com/file/d/1EWysEPyVaTWJBcMeOFi2QfetO1cdz7J7/view?usp=drivesdk"
      },
      "an": {
        "status": "available",
        "label": "cs2005_2025T2_ET_AN.pdf",
        "url": "https://drive.google.com/file/d/1tyAZehm2hxI6ZoN8tRjRxTw3QmQN7v7o/view?usp=drivesdk"
      }
    }
  },
  {
    "id": "2025-May__CS2006",
    "termId": "2025-May",
    "year": 2025,
    "term": "May",
    "courseCode": "CS2006",
    "papers": {
      "q1": {
        "status": "available",
        "label": "cs2006_2025T2_Q1_AN.pdf",
        "url": "https://drive.google.com/file/d/1tR9uQsItUZj_IEh922g7Y25oDZt3dV75/view?usp=drivesdk"
      },
      "q2": {
        "status": "available",
        "label": "cs2006_2025T2_Q2_AN.pdf",
        "url": "https://drive.google.com/file/d/1yURj9MTQ9TPi2r4UKzonRAq1j8E9vfej/view?usp=drivesdk"
      },
      "fn": {
        "status": "available",
        "label": "cs2006_2025T2_ET_FN.pdf",
        "url": "https://drive.google.com/file/d/1fQXydSmOhLdIhgegyqJcJzxuwGnFePOC/view?usp=drivesdk"
      },
      "an": {
        "status": "available",
        "label": "cs2006_2025T2_ET_AN.pdf",
        "url": "https://drive.google.com/file/d/1eBkUYX8Ve-sveBzf28EdgYyQ1QeJWlmi/view?usp=drivesdk"
      }
    }
  },
  {
    "id": "2025-May__SE2001",
    "termId": "2025-May",
    "year": 2025,
    "term": "May",
    "courseCode": "SE2001",
    "papers": {
      "q1": {
        "status": "available",
        "label": "se2001_2025T2_Q1_AN.pdf",
        "url": "https://drive.google.com/file/d/1IZrkBhhBMFmAzS2RhqjLTGKb7RhE5UwM/view?usp=drivesdk"
      },
      "q2": {
        "status": "no_exam",
        "label": "No Quiz 2"
      },
      "fn": {
        "status": "available",
        "label": "se2001_2025T2_ET_FN.pdf",
        "url": "https://drive.google.com/file/d/1mFMn2xhJpP_TniFC5S6Cy4EOy4LO8ldE/view?usp=drivesdk"
      },
      "an": {
        "status": "available",
        "label": "se2001_2025T2_ET_AN.pdf",
        "url": "https://drive.google.com/file/d/1hjyQ5CZbDdZDH6_5jeGOHBJmgHMLqhYn/view?usp=drivesdk"
      }
    }
  },
  {
    "id": "2025-Jan__CS2004",
    "termId": "2025-Jan",
    "year": 2025,
    "term": "Jan",
    "courseCode": "CS2004",
    "papers": {
      "q1": {
        "status": "available",
        "label": "cs2004_2025T1_Q1_AN.pdf",
        "url": "https://drive.google.com/file/d/1m2yJDdU4HqdRGU7G-q94bNSKe_IIcCdO/view?usp=drivesdk"
      },
      "q2": {
        "status": "available",
        "label": "cs2004_2025T1_Q2_AN.pdf",
        "url": "https://drive.google.com/file/d/16Zx4Z9WKJX_2IFcmC14X_0a9dGJ1N19L/view?usp=drivesdk"
      },
      "fn": {
        "status": "available",
        "label": "cs2004_2025T1_ET_FN.pdf",
        "url": "https://drive.google.com/file/d/1Bavjf-2VoAW3FlH7cueJafz9AfrkH2N1/view?usp=drivesdk"
      },
      "an": {
        "status": "available",
        "label": "cs2004_2025T1_ET_AN.pdf",
        "url": "https://drive.google.com/file/d/1IhwkLKZeq0vIwVuQrGQoTU-97klmqq89/view?usp=drivesdk"
      }
    }
  },
  {
    "id": "2025-Jan__CS2007",
    "termId": "2025-Jan",
    "year": 2025,
    "term": "Jan",
    "courseCode": "CS2007",
    "papers": {
      "q1": {
        "status": "available",
        "label": "cs2007_2025T1_Q1_AN.pdf",
        "url": "https://drive.google.com/file/d/1ZHGp0RCvYY7P3nuC_Oe4TdFODzaidnGT/view?usp=drivesdk"
      },
      "q2": {
        "status": "available",
        "label": "cs2007_2025T1_Q2_AN.pdf",
        "url": "https://drive.google.com/file/d/1E90C1LHSOcefDVCbpnF7HfxKLzNu9Ek4/view?usp=drivesdk"
      },
      "fn": {
        "status": "available",
        "label": "cs2007_2025T1_ET_FN.pdf",
        "url": "https://drive.google.com/file/d/1IrxEaojSQ4SdTpVixJqksF8pTk1I3YIx/view?usp=drivesdk"
      },
      "an": {
        "status": "available",
        "label": "cs2007_2025T1_ET_AN.pdf",
        "url": "https://drive.google.com/file/d/1kMBw1VEcT8QG5kHz2Yy02Ky3TS966sVJ/view?usp=drivesdk"
      }
    }
  },
  {
    "id": "2025-Jan__CS2008",
    "termId": "2025-Jan",
    "year": 2025,
    "term": "Jan",
    "courseCode": "CS2008",
    "papers": {
      "q1": {
        "status": "available",
        "label": "cs2008_2025T1_Q1_AN.pdf",
        "url": "https://drive.google.com/file/d/152sc0M5szhOGlNP-v4VpVsy_PNVwz4m9/view?usp=drivesdk"
      },
      "q2": {
        "status": "no_exam",
        "label": "No Quiz 2"
      },
      "fn": {
        "status": "available",
        "label": "cs2008_2025T1_ET_FN.pdf",
        "url": "https://drive.google.com/file/d/1CX7Koq6VfOcJ4e5cnd4a4O7LNBTUzui5/view?usp=drivesdk"
      },
      "an": {
        "status": "available",
        "label": "cs2008_2025T1_ET_AN.pdf",
        "url": "https://drive.google.com/file/d/1k1DxxsuLYR_zEyREbLSsnsoTou9PyV6q/view?usp=drivesdk"
      }
    }
  },
  {
    "id": "2025-Jan__MS2001",
    "termId": "2025-Jan",
    "year": 2025,
    "term": "Jan",
    "courseCode": "MS2001",
    "papers": {
      "q1": {
        "status": "no_exam",
        "label": "No Quiz 1"
      },
      "q2": {
        "status": "available",
        "label": "ms2001_2025T1_Q2_AN.pdf",
        "url": "https://drive.google.com/file/d/11UvXz5wBAOXcfeXRVYBnK17VVW8ihQFW/view?usp=drivesdk"
      },
      "fn": {
        "status": "available",
        "label": "ms2001_2025T1_ET_FN.pdf",
        "url": "https://drive.google.com/file/d/1t89ypgkwLO2cPbzIkVhXfwdbsyZW84rn/view?usp=drivesdk"
      },
      "an": {
        "status": "no_exam",
        "label": "No AN Session"
      }
    }
  },
  {
    "id": "2025-Jan__MS2002",
    "termId": "2025-Jan",
    "year": 2025,
    "term": "Jan",
    "courseCode": "MS2002",
    "papers": {
      "q1": {
        "status": "available",
        "label": "ms2002_2025T1_Q1_AN.pdf",
        "url": "https://drive.google.com/file/d/1V_x5X4vQRAl2R1xek5PyNJ-oJQJMQmJG/view?usp=drivesdk"
      },
      "q2": {
        "status": "available",
        "label": "ms2002_2025T1_Q2_AN.pdf",
        "url": "https://drive.google.com/file/d/1jNWw9tw4E7yXTlx3NQjxk6WEDPZuFWbl/view?usp=drivesdk"
      },
      "fn": {
        "status": "available",
        "label": "ms2002_2025T1_ET_FN.pdf",
        "url": "https://drive.google.com/file/d/16P0e8A5eokhztHxIKMBTXcU_QIoUA55y/view?usp=drivesdk"
      },
      "an": {
        "status": "available",
        "label": "ms2002_2025T1_ET_AN.pdf",
        "url": "https://drive.google.com/file/d/1Z8dSKzzdJa-WXDzTsIk9gnMP3RIhy5_H/view?usp=drivesdk"
      }
    }
  },
  {
    "id": "2025-Jan__SE2002",
    "termId": "2025-Jan",
    "year": 2025,
    "term": "Jan",
    "courseCode": "SE2002",
    "papers": {
      "q1": {
        "status": "no_exam",
        "label": "No Quiz 1"
      },
      "q2": {
        "status": "no_exam",
        "label": "No Quiz 2"
      },
      "fn": {
        "status": "available",
        "label": "se2002_2025T1_ET_FN.pdf",
        "url": "https://drive.google.com/file/d/1wiCR8puKUBUxu7JyhzMRSBK67IxXrwuE/view?usp=drivesdk"
      },
      "an": {
        "status": "available",
        "label": "se2002_2025T1_ET_AN.pdf",
        "url": "https://drive.google.com/file/d/1-LLUw9KcJ2QXaQXrTJDe4kJNnjpHB2cx/view?usp=drivesdk"
      }
    }
  },
  {
    "id": "2025-Jan__DA2001",
    "termId": "2025-Jan",
    "year": 2025,
    "term": "Jan",
    "courseCode": "DA2001",
    "papers": {
      "q1": {
        "status": "not_applicable",
        "label": "Not offered"
      },
      "q2": {
        "status": "not_applicable",
        "label": "Not offered"
      },
      "fn": {
        "status": "not_applicable",
        "label": "Not offered"
      },
      "an": {
        "status": "not_applicable",
        "label": "Not offered"
      }
    }
  },
  {
    "id": "2025-Jan__CS2001",
    "termId": "2025-Jan",
    "year": 2025,
    "term": "Jan",
    "courseCode": "CS2001",
    "papers": {
      "q1": {
        "status": "available",
        "label": "cs2001_2025T1_Q1_AN.pdf",
        "url": "https://drive.google.com/file/d/1X1xqkVJMKHAypSak0TbkxLzSEijufUQ_/view?usp=drivesdk"
      },
      "q2": {
        "status": "available",
        "label": "cs2001_2025T1_Q2_AN.pdf",
        "url": "https://drive.google.com/file/d/1EoA8TxyVRxKMq3lA3r2i3I7VTRccnf1A/view?usp=drivesdk"
      },
      "fn": {
        "status": "available",
        "label": "cs2001_2025T1_ET_FN.pdf",
        "url": "https://drive.google.com/file/d/1gh4Oj2ujowblKyfQsSmVIIRt-W6LQmOG/view?usp=drivesdk"
      },
      "an": {
        "status": "available",
        "label": "cs2001_2025T1_ET_AN.pdf",
        "url": "https://drive.google.com/file/d/1z4TerRu7K65FMODlOEeFO3bNQAKxyshw/view?usp=drivesdk"
      }
    }
  },
  {
    "id": "2025-Jan__CS2002",
    "termId": "2025-Jan",
    "year": 2025,
    "term": "Jan",
    "courseCode": "CS2002",
    "papers": {
      "q1": {
        "status": "available",
        "label": "cs2002_2025T1_Q1_AN.pdf",
        "url": "https://drive.google.com/file/d/1PjLOigz2Wx9IGXN6RTXxye0TDBzSbcCG/view?usp=drivesdk"
      },
      "q2": {
        "status": "available",
        "label": "cs2002_2025T1_Q2_AN.pdf",
        "url": "https://drive.google.com/file/d/16aeKBcDNjlL2KsheFadY0gF8SSgnnPiT/view?usp=drivesdk"
      },
      "fn": {
        "status": "available",
        "label": "cs2002_2025T1_ET_FN.pdf",
        "url": "https://drive.google.com/file/d/1DIYUUhzAJBsXxvfI_G0pU3-8cpZ6tqyG/view?usp=drivesdk"
      },
      "an": {
        "status": "available",
        "label": "cs2002_2025T1_ET_AN.pdf",
        "url": "https://drive.google.com/file/d/1uhNAZhPrqiT1nzlqfQzxeeITNtAAWFHs/view?usp=drivesdk"
      }
    }
  },
  {
    "id": "2025-Jan__CS2003",
    "termId": "2025-Jan",
    "year": 2025,
    "term": "Jan",
    "courseCode": "CS2003",
    "papers": {
      "q1": {
        "status": "available",
        "label": "cs2003_2025T1_Q1_AN.pdf",
        "url": "https://drive.google.com/file/d/1GLaGQLy7sEoXVu0l3NNvPjh9WwE_MJG-/view?usp=drivesdk"
      },
      "q2": {
        "status": "available",
        "label": "cs2003_2025T1_Q2_AN.pdf",
        "url": "https://drive.google.com/file/d/1z6sBG_09PBaq6gtX3kFEafyoBY7Wxs1i/view?usp=drivesdk"
      },
      "fn": {
        "status": "available",
        "label": "cs2003_2025T1_ET_FN.pdf",
        "url": "https://drive.google.com/file/d/18XDppj2j_xLFffxrrfksRiPMP5RW9xd7/view?usp=drivesdk"
      },
      "an": {
        "status": "available",
        "label": "cs2003_2025T1_ET_AN.pdf",
        "url": "https://drive.google.com/file/d/1XqBTPtAjhhh4a5qgbNWkHaZ7rOD4-KSS/view?usp=drivesdk"
      }
    }
  },
  {
    "id": "2025-Jan__CS2005",
    "termId": "2025-Jan",
    "year": 2025,
    "term": "Jan",
    "courseCode": "CS2005",
    "papers": {
      "q1": {
        "status": "available",
        "label": "cs2005_2025T1_Q1_AN.pdf",
        "url": "https://drive.google.com/file/d/1fU-iycFW0LP5nPgYreC5w3yVEhztqCLQ/view?usp=drivesdk"
      },
      "q2": {
        "status": "available",
        "label": "cs2005_2025T1_Q2_AN.pdf",
        "url": "https://drive.google.com/file/d/1f94fSOx_78lJ0Ml2cuDRSaFf0gwgJU3u/view?usp=drivesdk"
      },
      "fn": {
        "status": "available",
        "label": "cs2005_2025T1_ET_FN.pdf",
        "url": "https://drive.google.com/file/d/1Pw24vfgDk2ELbX7RaHmn6hAOzjQcG41p/view?usp=drivesdk"
      },
      "an": {
        "status": "available",
        "label": "cs2005_2025T1_ET_AN.pdf",
        "url": "https://drive.google.com/file/d/16yjhR9RVbZnsqQLbfAw7sp0VUHQi5OGg/view?usp=drivesdk"
      }
    }
  },
  {
    "id": "2025-Jan__CS2006",
    "termId": "2025-Jan",
    "year": 2025,
    "term": "Jan",
    "courseCode": "CS2006",
    "papers": {
      "q1": {
        "status": "available",
        "label": "cs2006_2025T1_Q1_AN.pdf",
        "url": "https://drive.google.com/file/d/1-StDycs-MCJr7sLBi2D0KmOPm_7xN5W3/view?usp=drivesdk"
      },
      "q2": {
        "status": "available",
        "label": "cs2006_2025T1_Q2_AN.pdf",
        "url": "https://drive.google.com/file/d/1rM_MY33goc1Zfbiez18-ub66H1V2Lki0/view?usp=drivesdk"
      },
      "fn": {
        "status": "available",
        "label": "cs2006_2025T1_ET_FN.pdf",
        "url": "https://drive.google.com/file/d/1lzNZ8I5lOhMV5CC0cyR2-K1uAdFvtouD/view?usp=drivesdk"
      },
      "an": {
        "status": "available",
        "label": "cs2006_2025T1_ET_AN.pdf",
        "url": "https://drive.google.com/file/d/1pRYLR_y20K7vtnbxG1aQrepyVcIrQgql/view?usp=drivesdk"
      }
    }
  },
  {
    "id": "2025-Jan__SE2001",
    "termId": "2025-Jan",
    "year": 2025,
    "term": "Jan",
    "courseCode": "SE2001",
    "papers": {
      "q1": {
        "status": "available",
        "label": "se2001_2025T1_Q1_AN.pdf",
        "url": "https://drive.google.com/file/d/1aMFu41nd0Gtvr1pnU8EIqCFueFR-GaGt/view?usp=drivesdk"
      },
      "q2": {
        "status": "no_exam",
        "label": "No Quiz 2"
      },
      "fn": {
        "status": "available",
        "label": "se2001_2025T1_ET_FN.pdf",
        "url": "https://drive.google.com/file/d/17npXi1MH804MJLacfP-R9gfABEKwOpP2/view?usp=drivesdk"
      },
      "an": {
        "status": "no_exam",
        "label": "No AN Session"
      }
    }
  },
  {
    "id": "2024-Sep__CS2004",
    "termId": "2024-Sep",
    "year": 2024,
    "term": "Sep",
    "courseCode": "CS2004",
    "papers": {
      "q1": {
        "status": "available",
        "label": "cs2004_2024T3_Q1_AN.pdf",
        "url": "https://drive.google.com/file/d/1ZiJGRwBqhxUf6I-OMLtH9SQkOrc9SsWu/view?usp=drivesdk"
      },
      "q2": {
        "status": "available",
        "label": "cs2004_2024T3_Q2_AN.pdf",
        "url": "https://drive.google.com/file/d/1iUzuCmrlLrl3ht-jRe4glN8RC2Q8LSGh/view?usp=drivesdk"
      },
      "fn": {
        "status": "available",
        "label": "cs2004_2024T3_ET_FN.pdf",
        "url": "https://drive.google.com/file/d/1i1Z5NCgMTxxQ54ysm6vKFbgkF3_ArCij/view?usp=drivesdk"
      },
      "an": {
        "status": "available",
        "label": "cs2004_2024T3_ET_AN.pdf",
        "url": "https://drive.google.com/file/d/1fGrtCvNqkKFCcB4JnlJLd2SBG5RHe5vM/view?usp=drivesdk"
      }
    }
  },
  {
    "id": "2024-Sep__CS2007",
    "termId": "2024-Sep",
    "year": 2024,
    "term": "Sep",
    "courseCode": "CS2007",
    "papers": {
      "q1": {
        "status": "available",
        "label": "cs2007_2024T3_Q1_AN.pdf",
        "url": "https://drive.google.com/file/d/1S_AVbZ13jqkYbi3sHWFhTAbqYaccXP4l/view?usp=drivesdk"
      },
      "q2": {
        "status": "available",
        "label": "cs2007_2024T3_Q2_AN.pdf",
        "url": "https://drive.google.com/file/d/1uKKlxdcVzCxXOAuCGl2QlieQzEU1iluI/view?usp=drivesdk"
      },
      "fn": {
        "status": "available",
        "label": "cs2007_2024T3_ET_FN.pdf",
        "url": "https://drive.google.com/file/d/1kSpuY1yV9fMTq91X448Rqpif3UW1xm0J/view?usp=drivesdk"
      },
      "an": {
        "status": "available",
        "label": "cs2007_2024T3_ET_AN.pdf",
        "url": "https://drive.google.com/file/d/1lHYxUm-arbpGO2jKI0tJdXyE_A27wbwr/view?usp=drivesdk"
      }
    }
  },
  {
    "id": "2024-Sep__CS2008",
    "termId": "2024-Sep",
    "year": 2024,
    "term": "Sep",
    "courseCode": "CS2008",
    "papers": {
      "q1": {
        "status": "available",
        "label": "cs2008_2024T3_Q1_AN.pdf",
        "url": "https://drive.google.com/file/d/18g9VfKJZdyhc2hBM4YUs0i3yIE9tgJwq/view?usp=drivesdk"
      },
      "q2": {
        "status": "available",
        "label": "cs2008_2024T3_Q2_AN.pdf",
        "url": "https://drive.google.com/file/d/1czmhrlb6Lm07JIcf9t2E5D8hHquDgxj0/view?usp=drivesdk"
      },
      "fn": {
        "status": "no_exam",
        "label": "No FN Session"
      },
      "an": {
        "status": "available",
        "label": "cs2008_2024T3_ET_AN.pdf",
        "url": "https://drive.google.com/file/d/1uMbBB_NydMgmkcYoYLfUz6oO_Sdz4jdW/view?usp=drivesdk"
      }
    }
  },
  {
    "id": "2024-Sep__MS2001",
    "termId": "2024-Sep",
    "year": 2024,
    "term": "Sep",
    "courseCode": "MS2001",
    "papers": {
      "q1": {
        "status": "no_exam",
        "label": "No Quiz 1"
      },
      "q2": {
        "status": "no_exam",
        "label": "No Quiz 2"
      },
      "fn": {
        "status": "no_exam",
        "label": "No FN Session"
      },
      "an": {
        "status": "available",
        "label": "ms2001_2024T3_ET_AN.pdf",
        "url": "https://drive.google.com/file/d/1MpQP5QHEJnPK9xfsglnvjd68umJ0uDlj/view?usp=drivesdk"
      }
    }
  },
  {
    "id": "2024-Sep__MS2002",
    "termId": "2024-Sep",
    "year": 2024,
    "term": "Sep",
    "courseCode": "MS2002",
    "papers": {
      "q1": {
        "status": "available",
        "label": "ms2002_2024T3_Q1_AN.pdf",
        "url": "https://drive.google.com/file/d/1nUQP1XNCa4Q0dn-k8xRIrK6gv0LUVZdP/view?usp=drivesdk"
      },
      "q2": {
        "status": "available",
        "label": "ms2002_2024T3_Q2_AN.pdf",
        "url": "https://drive.google.com/file/d/1nB2-29q6i9ILPYC3kcrFqBoHXUU5hy_h/view?usp=drivesdk"
      },
      "fn": {
        "status": "no_exam",
        "label": "No FN Session"
      },
      "an": {
        "status": "available",
        "label": "ms2002_2024T3_ET_AN.pdf",
        "url": "https://drive.google.com/file/d/1VxqE99whbcpHIV9BubB_mTJwb5JPouW-/view?usp=drivesdk"
      }
    }
  },
  {
    "id": "2024-Sep__SE2002",
    "termId": "2024-Sep",
    "year": 2024,
    "term": "Sep",
    "courseCode": "SE2002",
    "papers": {
      "q1": {
        "status": "no_exam",
        "label": "No Quiz 1"
      },
      "q2": {
        "status": "no_exam",
        "label": "No Quiz 2"
      },
      "fn": {
        "status": "available",
        "label": "se2002_2024T3_ET_FN.pdf",
        "url": "https://drive.google.com/file/d/1IwxeaUw_l8C0-aiql7hCp_yDpHg7fVX6/view?usp=drivesdk"
      },
      "an": {
        "status": "no_exam",
        "label": "No AN Session"
      }
    }
  },
  {
    "id": "2024-Sep__DA2001",
    "termId": "2024-Sep",
    "year": 2024,
    "term": "Sep",
    "courseCode": "DA2001",
    "papers": {
      "q1": {
        "status": "not_applicable",
        "label": "Not offered"
      },
      "q2": {
        "status": "not_applicable",
        "label": "Not offered"
      },
      "fn": {
        "status": "not_applicable",
        "label": "Not offered"
      },
      "an": {
        "status": "not_applicable",
        "label": "Not offered"
      }
    }
  },
  {
    "id": "2024-Sep__CS2001",
    "termId": "2024-Sep",
    "year": 2024,
    "term": "Sep",
    "courseCode": "CS2001",
    "papers": {
      "q1": {
        "status": "available",
        "label": "cs2001_2024T3_Q1_AN.pdf",
        "url": "https://drive.google.com/file/d/1_MQVbF68yVZBBbNk38dHryvp-BmY1Mzk/view?usp=drivesdk"
      },
      "q2": {
        "status": "available",
        "label": "cs2001_2024T3_Q2_AN.pdf",
        "url": "https://drive.google.com/file/d/1TZ2q3NQuMiVID6cDoSmsScgHbOL6ftX7/view?usp=drivesdk"
      },
      "fn": {
        "status": "available",
        "label": "cs2001_2024T3_ET_FN.pdf",
        "url": "https://drive.google.com/file/d/1j28AGhi8nF28IOxnEzBPg1EUoxMGiA87/view?usp=drivesdk"
      },
      "an": {
        "status": "available",
        "label": "cs2001_2024T3_ET_AN.pdf",
        "url": "https://drive.google.com/file/d/1kIbTttD_Xxgq29C6n87th37UWSgyv1aS/view?usp=drivesdk"
      }
    }
  },
  {
    "id": "2024-Sep__CS2002",
    "termId": "2024-Sep",
    "year": 2024,
    "term": "Sep",
    "courseCode": "CS2002",
    "papers": {
      "q1": {
        "status": "available",
        "label": "cs2002_2024T3_Q1_AN.pdf",
        "url": "https://drive.google.com/file/d/1bunpVQ6Pl9Kh1fPU5LS5Sqsc6dF0g-LA/view?usp=drivesdk"
      },
      "q2": {
        "status": "available",
        "label": "cs2002_2024T3_Q2_AN.pdf",
        "url": "https://drive.google.com/file/d/1gXK7ZbPB-HB2Ss-KVEIXfRiXyRk-qBNe/view?usp=drivesdk"
      },
      "fn": {
        "status": "available",
        "label": "cs2002_2024T3_ET_FN.pdf",
        "url": "https://drive.google.com/file/d/1I_pqEQgtOeTt44_cYRkJLwffI0aFVQR1/view?usp=drivesdk"
      },
      "an": {
        "status": "available",
        "label": "cs2002_2024T3_ET_AN.pdf",
        "url": "https://drive.google.com/file/d/1H4a6gCIrKrgOpCg90AAX_NWatJ9YsKO4/view?usp=drivesdk"
      }
    }
  },
  {
    "id": "2024-Sep__CS2003",
    "termId": "2024-Sep",
    "year": 2024,
    "term": "Sep",
    "courseCode": "CS2003",
    "papers": {
      "q1": {
        "status": "available",
        "label": "cs2003_2024T3_Q1_AN.pdf",
        "url": "https://drive.google.com/file/d/14tcKaWRBfIAJDJZOFrD5rNk0YGUPN3_7/view?usp=drivesdk"
      },
      "q2": {
        "status": "available",
        "label": "cs2003_2024T3_Q2_AN.pdf",
        "url": "https://drive.google.com/file/d/1HUjOtgmmeTTH7hrPYPHiFUeFciEFROq-/view?usp=drivesdk"
      },
      "fn": {
        "status": "available",
        "label": "cs2003_2024T3_ET_FN.pdf",
        "url": "https://drive.google.com/file/d/16iFPMnwHUUiIMIbJoiyQoCNdOH4jZTvb/view?usp=drivesdk"
      },
      "an": {
        "status": "no_exam",
        "label": "No AN Session"
      }
    }
  },
  {
    "id": "2024-Sep__CS2005",
    "termId": "2024-Sep",
    "year": 2024,
    "term": "Sep",
    "courseCode": "CS2005",
    "papers": {
      "q1": {
        "status": "available",
        "label": "cs2005_2024T3_Q1_AN.pdf",
        "url": "https://drive.google.com/file/d/1ZrAhsJaY8D53EMETp5NFw5h0Ehz7fLWS/view?usp=drivesdk"
      },
      "q2": {
        "status": "available",
        "label": "cs2005_2024T3_Q2_AN.pdf",
        "url": "https://drive.google.com/file/d/1hmCnBltvGYCCFBAtCJewym8kWAQAWVpS/view?usp=drivesdk"
      },
      "fn": {
        "status": "available",
        "label": "cs2005_2024T3_ET_FN.pdf",
        "url": "https://drive.google.com/file/d/1qjoSfOViBBo8N_445y2iJ9YmZAdVNywv/view?usp=drivesdk"
      },
      "an": {
        "status": "no_exam",
        "label": "No AN Session"
      }
    }
  },
  {
    "id": "2024-Sep__CS2006",
    "termId": "2024-Sep",
    "year": 2024,
    "term": "Sep",
    "courseCode": "CS2006",
    "papers": {
      "q1": {
        "status": "available",
        "label": "cs2006_2024T3_Q1_AN.pdf",
        "url": "https://drive.google.com/file/d/1KvwUVw-sZD1qit1bjN2YVjHVjaPxzbN9/view?usp=drivesdk"
      },
      "q2": {
        "status": "available",
        "label": "cs2006_2024T3_Q2_AN.pdf",
        "url": "https://drive.google.com/file/d/1tePhQrIOMMyZROU--LA_snJG2FeRVNRi/view?usp=drivesdk"
      },
      "fn": {
        "status": "available",
        "label": "cs2006_2024T3_ET_FN.pdf",
        "url": "https://drive.google.com/file/d/1JgJA33OVwzAAeC4A56jJihOGpS2-8QWP/view?usp=drivesdk"
      },
      "an": {
        "status": "available",
        "label": "cs2006_2024T3_ET_AN.pdf",
        "url": "https://drive.google.com/file/d/16eyAfZah33NhMn0vtLwPurVUaIyQPfUL/view?usp=drivesdk"
      }
    }
  },
  {
    "id": "2024-Sep__SE2001",
    "termId": "2024-Sep",
    "year": 2024,
    "term": "Sep",
    "courseCode": "SE2001",
    "papers": {
      "q1": {
        "status": "available",
        "label": "se2001_2024T3_Q1_AN.pdf",
        "url": "https://drive.google.com/file/d/164mQCV0NmPOM4876upqOcVEV0oqwlMx5/view?usp=drivesdk"
      },
      "q2": {
        "status": "no_exam",
        "label": "No Quiz 2"
      },
      "fn": {
        "status": "available",
        "label": "se2001_2024T3_ET_FN.pdf",
        "url": "https://drive.google.com/file/d/1mj2curMAiGYsz7FH4jTA3E6zixMNHYU2/view?usp=drivesdk"
      },
      "an": {
        "status": "available",
        "label": "se2001_2024T3_ET_AN.pdf",
        "url": "https://drive.google.com/file/d/1WSgULsYomz_aLkt4TpsawJ4kTeyH_DLj/view?usp=drivesdk"
      }
    }
  },
  {
    "id": "2024-May__CS2004",
    "termId": "2024-May",
    "year": 2024,
    "term": "May",
    "courseCode": "CS2004",
    "papers": {
      "q1": {
        "status": "available",
        "label": "cs2004_2024T2_Q1_AN.pdf",
        "url": "https://drive.google.com/file/d/1slD_V_ZGFTqVW_tjpvSYzg6QTEPxbYuT/view?usp=drivesdk"
      },
      "q2": {
        "status": "available",
        "label": "cs2004_2024T2_Q2_AN.pdf",
        "url": "https://drive.google.com/file/d/1FvbYXpUYH4xxtRX3lMkNTGN-aB4iJutw/view?usp=drivesdk"
      },
      "fn": {
        "status": "available",
        "label": "cs2004_2024T2_ET_FN.pdf",
        "url": "https://drive.google.com/file/d/1_2u0Pa96tIv5i1sXgoVGa0Il06yEnjG8/view?usp=drivesdk"
      },
      "an": {
        "status": "available",
        "label": "cs2004_2024T2_ET_AN.pdf",
        "url": "https://drive.google.com/file/d/1R7RmwyxsJny9NZPE9iL1j1bRS3WAdm7K/view?usp=drivesdk"
      }
    }
  },
  {
    "id": "2024-May__CS2007",
    "termId": "2024-May",
    "year": 2024,
    "term": "May",
    "courseCode": "CS2007",
    "papers": {
      "q1": {
        "status": "available",
        "label": "cs2007_2024T2_Q1_AN.pdf",
        "url": "https://drive.google.com/file/d/1xCfuvWlNzXvYdETN4WMk6WJkISXv-f03/view?usp=drivesdk"
      },
      "q2": {
        "status": "available",
        "label": "cs2007_2024T2_Q2_AN.pdf",
        "url": "https://drive.google.com/file/d/1xcPZ1cQZWtywbSsNVILm1gXESbqmojjD/view?usp=drivesdk"
      },
      "fn": {
        "status": "available",
        "label": "cs2007_2024T2_ET_FN.pdf",
        "url": "https://drive.google.com/file/d/1boC2ZlVNnCwuCH-qnxj2t7fT5r7AFUfP/view?usp=drivesdk"
      },
      "an": {
        "status": "available",
        "label": "cs2007_2024T2_ET_AN.pdf",
        "url": "https://drive.google.com/file/d/18x3E20M3Eb_AQ_Vqgj4GZhTAYoB3J6x0/view?usp=drivesdk"
      }
    }
  },
  {
    "id": "2024-May__CS2008",
    "termId": "2024-May",
    "year": 2024,
    "term": "May",
    "courseCode": "CS2008",
    "papers": {
      "q1": {
        "status": "available",
        "label": "cs2008_2024T2_Q1_AN.pdf",
        "url": "https://drive.google.com/file/d/19BAYmwZRxOZdDhZHuts36URfY-rd9hIv/view?usp=drivesdk"
      },
      "q2": {
        "status": "available",
        "label": "cs2008_2024T2_Q2_AN.pdf",
        "url": "https://drive.google.com/file/d/1sH-U34IhzCIqiUyCGMn5_asZmTb1-kZn/view?usp=drivesdk"
      },
      "fn": {
        "status": "available",
        "label": "cs2008_2024T2_ET_FN.pdf",
        "url": "https://drive.google.com/file/d/165eqBM5TN36M3Q31t5RKDr9Tf7Gnt8ry/view?usp=drivesdk"
      },
      "an": {
        "status": "available",
        "label": "cs2008_2024T2_ET_AN.pdf",
        "url": "https://drive.google.com/file/d/1eQpxa7C4a6HI05BmNQ7RCoeDqce92rJw/view?usp=drivesdk"
      }
    }
  },
  {
    "id": "2024-May__MS2001",
    "termId": "2024-May",
    "year": 2024,
    "term": "May",
    "courseCode": "MS2001",
    "papers": {
      "q1": {
        "status": "no_exam",
        "label": "No Quiz 1"
      },
      "q2": {
        "status": "no_exam",
        "label": "No Quiz 2"
      },
      "fn": {
        "status": "available",
        "label": "ms2001_2024T2_ET_FN.pdf",
        "url": "https://drive.google.com/file/d/1URbVEMM8akyjocGyNTdxr6SkVAV4OC-Y/view?usp=drivesdk"
      },
      "an": {
        "status": "no_exam",
        "label": "No AN Session"
      }
    }
  },
  {
    "id": "2024-May__MS2002",
    "termId": "2024-May",
    "year": 2024,
    "term": "May",
    "courseCode": "MS2002",
    "papers": {
      "q1": {
        "status": "available",
        "label": "ms2002_2024T2_Q1_AN.pdf",
        "url": "https://drive.google.com/file/d/1NKLrI61hBgxdpJyBI1_z3TeMb_Q62bDS/view?usp=drivesdk"
      },
      "q2": {
        "status": "available",
        "label": "ms2002_2024T2_Q2_AN.pdf",
        "url": "https://drive.google.com/file/d/17pFr0zwpzQsE7kE50As_EBmj3Ky5MnmY/view?usp=drivesdk"
      },
      "fn": {
        "status": "available",
        "label": "ms2002_2024T2_ET_FN.pdf",
        "url": "https://drive.google.com/file/d/1R4G9DedNH6mZTBXBwNAwecWlRukc1vCK/view?usp=drivesdk"
      },
      "an": {
        "status": "no_exam",
        "label": "No AN Session"
      }
    }
  },
  {
    "id": "2024-May__SE2002",
    "termId": "2024-May",
    "year": 2024,
    "term": "May",
    "courseCode": "SE2002",
    "papers": {
      "q1": {
        "status": "no_exam",
        "label": "No Quiz 1"
      },
      "q2": {
        "status": "no_exam",
        "label": "No Quiz 2"
      },
      "fn": {
        "status": "no_exam",
        "label": "No FN Session"
      },
      "an": {
        "status": "available",
        "label": "se2002_2024T2_ET_AN.pdf",
        "url": "https://drive.google.com/file/d/1pilwHrzQEBCWttjD4dYo1I6juB7z2TTj/view?usp=drivesdk"
      }
    }
  },
  {
    "id": "2024-May__DA2001",
    "termId": "2024-May",
    "year": 2024,
    "term": "May",
    "courseCode": "DA2001",
    "papers": {
      "q1": {
        "status": "not_applicable",
        "label": "Not offered"
      },
      "q2": {
        "status": "not_applicable",
        "label": "Not offered"
      },
      "fn": {
        "status": "not_applicable",
        "label": "Not offered"
      },
      "an": {
        "status": "not_applicable",
        "label": "Not offered"
      }
    }
  },
  {
    "id": "2024-May__CS2001",
    "termId": "2024-May",
    "year": 2024,
    "term": "May",
    "courseCode": "CS2001",
    "papers": {
      "q1": {
        "status": "available",
        "label": "cs2001_2024T2_Q1_AN.pdf",
        "url": "https://drive.google.com/file/d/1428qljUEESRnqly2wcXyrW51iSPB1mKZ/view?usp=drivesdk"
      },
      "q2": {
        "status": "available",
        "label": "cs2001_2024T2_Q2_AN.pdf",
        "url": "https://drive.google.com/file/d/1WI6j-q7wBAHIlIjt5VBgoD3Ja-4fuwW4/view?usp=drivesdk"
      },
      "fn": {
        "status": "available",
        "label": "cs2001_2024T2_ET_FN.pdf",
        "url": "https://drive.google.com/file/d/1YBMfHgdn8LtFek8Le2ekz9QGyKIHnlEC/view?usp=drivesdk"
      },
      "an": {
        "status": "available",
        "label": "cs2001_2024T2_ET_AN.pdf",
        "url": "https://drive.google.com/file/d/12ohpd7hOY6Ud1BhgBaL7CllNuIXfyTOa/view?usp=drivesdk"
      }
    }
  },
  {
    "id": "2024-May__CS2002",
    "termId": "2024-May",
    "year": 2024,
    "term": "May",
    "courseCode": "CS2002",
    "papers": {
      "q1": {
        "status": "available",
        "label": "cs2002_2024T2_Q1_AN.pdf",
        "url": "https://drive.google.com/file/d/1pgFeQb1cTA2yPGP8-Cx19lPDH3XFX0Xs/view?usp=drivesdk"
      },
      "q2": {
        "status": "available",
        "label": "cs2002_2024T2_Q2_AN.pdf",
        "url": "https://drive.google.com/file/d/1OR34pQlYoS70B9vAb8uqjKXD8AAtdxuJ/view?usp=drivesdk"
      },
      "fn": {
        "status": "available",
        "label": "cs2002_2024T2_ET_FN.pdf",
        "url": "https://drive.google.com/file/d/1W9Dx6_XlAqg9VZelL-0XxCmMdlskhasE/view?usp=drivesdk"
      },
      "an": {
        "status": "available",
        "label": "cs2002_2024T2_ET_AN.pdf",
        "url": "https://drive.google.com/file/d/1xinz1x_uoiP6U8STBk_pNaNIgUTGvLUY/view?usp=drivesdk"
      }
    }
  },
  {
    "id": "2024-May__CS2003",
    "termId": "2024-May",
    "year": 2024,
    "term": "May",
    "courseCode": "CS2003",
    "papers": {
      "q1": {
        "status": "available",
        "label": "cs2003_2024T2_Q1_AN.pdf",
        "url": "https://drive.google.com/file/d/1188QyPWDeg2ya1L2ODYAlZ_A32XhJvHR/view?usp=drivesdk"
      },
      "q2": {
        "status": "available",
        "label": "cs2003_2024T2_Q2_AN.pdf",
        "url": "https://drive.google.com/file/d/1evpOVHX5nE5-AQhw0G_rAFdicwATifT1/view?usp=drivesdk"
      },
      "fn": {
        "status": "available",
        "label": "cs2003_2024T2_ET_FN.pdf",
        "url": "https://drive.google.com/file/d/1NBl1p_RddZdvUPRiTs8IY2oBxO_flfo-/view?usp=drivesdk"
      },
      "an": {
        "status": "available",
        "label": "cs2003_2024T2_ET_AN.pdf",
        "url": "https://drive.google.com/file/d/1uWUaI0lY3JG_x62zRsIcVnO6_6yw-La_/view?usp=drivesdk"
      }
    }
  },
  {
    "id": "2024-May__CS2005",
    "termId": "2024-May",
    "year": 2024,
    "term": "May",
    "courseCode": "CS2005",
    "papers": {
      "q1": {
        "status": "available",
        "label": "cs2005_2024T2_Q1_AN.pdf",
        "url": "https://drive.google.com/file/d/1NQT80w338XAklEttMxTnb5-t693ct4lN/view?usp=drivesdk"
      },
      "q2": {
        "status": "available",
        "label": "cs2005_2024T2_Q2_AN.pdf",
        "url": "https://drive.google.com/file/d/10CJYU8rQpeTt2WqPIOCNgb3wEGxjw-e0/view?usp=drivesdk"
      },
      "fn": {
        "status": "available",
        "label": "cs2005_2024T2_ET_FN.pdf",
        "url": "https://drive.google.com/file/d/127EAMzcF53CJhzwCcyGc6aADeEEiXtB2/view?usp=drivesdk"
      },
      "an": {
        "status": "available",
        "label": "cs2005_2024T2_ET_AN.pdf",
        "url": "https://drive.google.com/file/d/1A2Dlyj0xSML93iZBq8OOlLGJJxWSsOat/view?usp=drivesdk"
      }
    }
  },
  {
    "id": "2024-May__CS2006",
    "termId": "2024-May",
    "year": 2024,
    "term": "May",
    "courseCode": "CS2006",
    "papers": {
      "q1": {
        "status": "available",
        "label": "cs2006_2024T2_Q1_AN.pdf",
        "url": "https://drive.google.com/file/d/1YMxM7tIyOdFFf-_-TcI3qHgb853UOEuc/view?usp=drivesdk"
      },
      "q2": {
        "status": "available",
        "label": "cs2006_2024T2_Q2_AN.pdf",
        "url": "https://drive.google.com/file/d/1xxCUYTYI5ixzs62d7cowLIf_Yy8WIy63/view?usp=drivesdk"
      },
      "fn": {
        "status": "available",
        "label": "cs2006_2024T2_ET_FN.pdf",
        "url": "https://drive.google.com/file/d/1SMa45V6THadpNI06jJL1GFZnbcEW2mZy/view?usp=drivesdk"
      },
      "an": {
        "status": "no_exam",
        "label": "No AN Session"
      }
    }
  },
  {
    "id": "2024-May__SE2001",
    "termId": "2024-May",
    "year": 2024,
    "term": "May",
    "courseCode": "SE2001",
    "papers": {
      "q1": {
        "status": "available",
        "label": "se2001_2024T2_Q1_AN.pdf",
        "url": "https://drive.google.com/file/d/1CNP3XXewJAgkkgEH5c35_7QbF0G5G3mK/view?usp=drivesdk"
      },
      "q2": {
        "status": "no_exam",
        "label": "No Quiz 2"
      },
      "fn": {
        "status": "no_exam",
        "label": "No FN Session"
      },
      "an": {
        "status": "available",
        "label": "se2001_2024T2_ET_AN.pdf",
        "url": "https://drive.google.com/file/d/1nPdC-BrhdVVEF6Fitgci9fKHNxHD9MqO/view?usp=drivesdk"
      }
    }
  },
  {
    "id": "2024-Jan__CS2004",
    "termId": "2024-Jan",
    "year": 2024,
    "term": "Jan",
    "courseCode": "CS2004",
    "papers": {
      "q1": {
        "status": "available",
        "label": "cs2004_2024T1_Q1_AN.pdf",
        "url": "https://drive.google.com/file/d/1TTQgWbL0Nv-ql-zglo38T-616oRa2U9p/view?usp=drivesdk"
      },
      "q2": {
        "status": "available",
        "label": "cs2004_2024T1_Q2_AN.pdf",
        "url": "https://drive.google.com/file/d/1CFS2p6ONYOVqq_R2ZbxWLt76RpBp-x83/view?usp=drivesdk"
      },
      "fn": {
        "status": "available",
        "label": "cs2004_2024T1_ET_FN.pdf",
        "url": "https://drive.google.com/file/d/1VkxV1WgaXGrztskJa7KPesxrZBl5wV3Q/view?usp=drivesdk"
      },
      "an": {
        "status": "no_exam",
        "label": "No AN Session"
      }
    }
  },
  {
    "id": "2024-Jan__CS2007",
    "termId": "2024-Jan",
    "year": 2024,
    "term": "Jan",
    "courseCode": "CS2007",
    "papers": {
      "q1": {
        "status": "available",
        "label": "cs2007_2024T1_Q1_AN.pdf",
        "url": "https://drive.google.com/file/d/1-E_r94M5TFcp1oz4lfb6Km_IWgxhKiaW/view?usp=drivesdk"
      },
      "q2": {
        "status": "available",
        "label": "cs2007_2024T1_Q2_AN.pdf",
        "url": "https://drive.google.com/file/d/1WuZ3m6TcNiSc6sZMVOWmdkoPPCoO6WA3/view?usp=drivesdk"
      },
      "fn": {
        "status": "available",
        "label": "cs2007_2024T1_ET_FN.pdf",
        "url": "https://drive.google.com/file/d/1VRZl4-m0iMuqwukbqAy1tpoA2iOCzoMS/view?usp=drivesdk"
      },
      "an": {
        "status": "available",
        "label": "cs2007_2024T1_ET_AN.pdf",
        "url": "https://drive.google.com/file/d/1Rt7qwxluvM6ezVifQhGLYv_f1zCUhyvi/view?usp=drivesdk"
      }
    }
  },
  {
    "id": "2024-Jan__CS2008",
    "termId": "2024-Jan",
    "year": 2024,
    "term": "Jan",
    "courseCode": "CS2008",
    "papers": {
      "q1": {
        "status": "available",
        "label": "cs2008_2024T1_Q1_AN.pdf",
        "url": "https://drive.google.com/file/d/1tVeR55YjUTDV1WhIzqXPEYLj_0jY1MiJ/view?usp=drivesdk"
      },
      "q2": {
        "status": "available",
        "label": "cs2008_2024T1_Q2_AN.pdf",
        "url": "https://drive.google.com/file/d/1evCWxAXhOyQ9CMW1XdPmlYA8_5VkZb88/view?usp=drivesdk"
      },
      "fn": {
        "status": "available",
        "label": "cs2008_2024T1_ET_FN.pdf",
        "url": "https://drive.google.com/file/d/1pL380q_yRt_cH9wXUCjIshpz4nTyBWRu/view?usp=drivesdk"
      },
      "an": {
        "status": "no_exam",
        "label": "No AN Session"
      }
    }
  },
  {
    "id": "2024-Jan__MS2001",
    "termId": "2024-Jan",
    "year": 2024,
    "term": "Jan",
    "courseCode": "MS2001",
    "papers": {
      "q1": {
        "status": "no_exam",
        "label": "No Quiz 1"
      },
      "q2": {
        "status": "no_exam",
        "label": "No Quiz 2"
      },
      "fn": {
        "status": "no_exam",
        "label": "No FN Session"
      },
      "an": {
        "status": "available",
        "label": "ms2001_2024T1_ET_AN.pdf",
        "url": "https://drive.google.com/file/d/1UVyouAbb_1KTfRDMgBhOMFY7ViFL8Bdi/view?usp=drivesdk"
      }
    }
  },
  {
    "id": "2024-Jan__MS2002",
    "termId": "2024-Jan",
    "year": 2024,
    "term": "Jan",
    "courseCode": "MS2002",
    "papers": {
      "q1": {
        "status": "available",
        "label": "ms2002_2024T1_Q1_AN.pdf",
        "url": "https://drive.google.com/file/d/12kKWIw8ZLbSyhiyjz7RMq3jQLKWNNF22/view?usp=drivesdk"
      },
      "q2": {
        "status": "available",
        "label": "ms2002_2024T1_Q2_AN.pdf",
        "url": "https://drive.google.com/file/d/1Lg2GvW0eY-vl5jCzuvQ-C-cKc5v8rRVL/view?usp=drivesdk"
      },
      "fn": {
        "status": "no_exam",
        "label": "No FN Session"
      },
      "an": {
        "status": "available",
        "label": "ms2002_2024T1_ET_AN.pdf",
        "url": "https://drive.google.com/file/d/1r9jbWzPEtlD-TyT2JDFOfNCakRTj1Cnk/view?usp=drivesdk"
      }
    }
  },
  {
    "id": "2024-Jan__SE2002",
    "termId": "2024-Jan",
    "year": 2024,
    "term": "Jan",
    "courseCode": "SE2002",
    "papers": {
      "q1": {
        "status": "no_exam",
        "label": "No Quiz 1"
      },
      "q2": {
        "status": "no_exam",
        "label": "No Quiz 2"
      },
      "fn": {
        "status": "available",
        "label": "se2002_2024T1_ET_FN.pdf",
        "url": "https://drive.google.com/file/d/1skCjwXMLxGef4S4U2uyGpPSMpoc5VklH/view?usp=drivesdk"
      },
      "an": {
        "status": "available",
        "label": "se2002_2024T1_ET_AN.pdf",
        "url": "https://drive.google.com/file/d/1BN9SnT0ESCMkCI8yKO0nspIcZfBHmp7J/view?usp=drivesdk"
      }
    }
  },
  {
    "id": "2024-Jan__DA2001",
    "termId": "2024-Jan",
    "year": 2024,
    "term": "Jan",
    "courseCode": "DA2001",
    "papers": {
      "q1": {
        "status": "not_applicable",
        "label": "Not offered"
      },
      "q2": {
        "status": "not_applicable",
        "label": "Not offered"
      },
      "fn": {
        "status": "not_applicable",
        "label": "Not offered"
      },
      "an": {
        "status": "not_applicable",
        "label": "Not offered"
      }
    }
  },
  {
    "id": "2024-Jan__CS2001",
    "termId": "2024-Jan",
    "year": 2024,
    "term": "Jan",
    "courseCode": "CS2001",
    "papers": {
      "q1": {
        "status": "available",
        "label": "cs2001_2024T1_Q1_AN.pdf",
        "url": "https://drive.google.com/file/d/13lVA4-W-mMNJ8tDZeUlMln-NtFh5pVv5/view?usp=drivesdk"
      },
      "q2": {
        "status": "available",
        "label": "cs2001_2024T1_Q2_AN.pdf",
        "url": "https://drive.google.com/file/d/1gnJ4sRA8I_2kh5tY4tBuWMu1UkcTtVA4/view?usp=drivesdk"
      },
      "fn": {
        "status": "available",
        "label": "cs2001_2024T1_ET_FN.pdf",
        "url": "https://drive.google.com/file/d/13jKTmYXBVzc3FOqJCdvQlLeLLyXhzXKL/view?usp=drivesdk"
      },
      "an": {
        "status": "available",
        "label": "cs2001_2024T1_ET_AN.pdf",
        "url": "https://drive.google.com/file/d/1eg71EO2RS9mt-lhFoMM0U7nfzEEksIMZ/view?usp=drivesdk"
      }
    }
  },
  {
    "id": "2024-Jan__CS2002",
    "termId": "2024-Jan",
    "year": 2024,
    "term": "Jan",
    "courseCode": "CS2002",
    "papers": {
      "q1": {
        "status": "available",
        "label": "cs2002_2024T1_Q1_AN.pdf",
        "url": "https://drive.google.com/file/d/1dBtTQ2hcOKftO1u5Oh90H69S-Qh47J-D/view?usp=drivesdk"
      },
      "q2": {
        "status": "available",
        "label": "cs2002_2024T1_Q2_AN.pdf",
        "url": "https://drive.google.com/file/d/1goOcg2T9aF4_qBeOKXZ6UScnuHJFm11c/view?usp=drivesdk"
      },
      "fn": {
        "status": "available",
        "label": "cs2002_2024T1_ET_FN.pdf",
        "url": "https://drive.google.com/file/d/1QT_UYslV1rRgpwiBXLS23gPqzjJXPv3l/view?usp=drivesdk"
      },
      "an": {
        "status": "available",
        "label": "cs2002_2024T1_ET_AN.pdf",
        "url": "https://drive.google.com/file/d/1Ah4_rYamyGlffhzziv0XRmwPcDxojB8c/view?usp=drivesdk"
      }
    }
  },
  {
    "id": "2024-Jan__CS2003",
    "termId": "2024-Jan",
    "year": 2024,
    "term": "Jan",
    "courseCode": "CS2003",
    "papers": {
      "q1": {
        "status": "available",
        "label": "cs2003_2024T1_Q1_AN.pdf",
        "url": "https://drive.google.com/file/d/17q-M3r0qSPf0iKK4q-nyVIMxgG7cYSwh/view?usp=drivesdk"
      },
      "q2": {
        "status": "available",
        "label": "cs2003_2024T1_Q2_AN.pdf",
        "url": "https://drive.google.com/file/d/191FOJKEz9WILJx188zShDuoNtF_BJs6U/view?usp=drivesdk"
      },
      "fn": {
        "status": "available",
        "label": "cs2003_2024T1_ET_FN.pdf",
        "url": "https://drive.google.com/file/d/1vt6EMo1xZNTe3RP_hYMhGhtkkW4EsHzA/view?usp=drivesdk"
      },
      "an": {
        "status": "available",
        "label": "cs2003_2024T1_ET_AN.pdf",
        "url": "https://drive.google.com/file/d/15c4BWR09H-0JlGoVHHaoXvkz7EL5IgPv/view?usp=drivesdk"
      }
    }
  },
  {
    "id": "2024-Jan__CS2005",
    "termId": "2024-Jan",
    "year": 2024,
    "term": "Jan",
    "courseCode": "CS2005",
    "papers": {
      "q1": {
        "status": "available",
        "label": "cs2005_2024T1_Q1_AN.pdf",
        "url": "https://drive.google.com/file/d/1U-4Kt1dYiePFIrv4cRl0nEfs_eQxRhXw/view?usp=drivesdk"
      },
      "q2": {
        "status": "available",
        "label": "cs2005_2024T1_Q2_AN.pdf",
        "url": "https://drive.google.com/file/d/1dEJ3SYVYKH_HhYbAWkaYpxiLW-0yLYWp/view?usp=drivesdk"
      },
      "fn": {
        "status": "available",
        "label": "cs2005_2024T1_ET_FN.pdf",
        "url": "https://drive.google.com/file/d/1JuDaC7qIYih69AaBCzdjfkDydPdBG-sH/view?usp=drivesdk"
      },
      "an": {
        "status": "no_exam",
        "label": "No AN Session"
      }
    }
  },
  {
    "id": "2024-Jan__CS2006",
    "termId": "2024-Jan",
    "year": 2024,
    "term": "Jan",
    "courseCode": "CS2006",
    "papers": {
      "q1": {
        "status": "available",
        "label": "cs2006_2024T1_Q1_AN.pdf",
        "url": "https://drive.google.com/file/d/1QxCSDm2mYCoP7uiyPvRsjbDwL_Qma8VP/view?usp=drivesdk"
      },
      "q2": {
        "status": "available",
        "label": "cs2006_2024T1_Q2_AN.pdf",
        "url": "https://drive.google.com/file/d/18cxAc4uKEyCXbx868tbKN7kPfQgayJ4u/view?usp=drivesdk"
      },
      "fn": {
        "status": "no_exam",
        "label": "No FN Session"
      },
      "an": {
        "status": "available",
        "label": "cs2006_2024T1_ET_AN.pdf",
        "url": "https://drive.google.com/file/d/1GVxuspmN5sMxVEeVbOPmvNVvfHIVBraU/view?usp=drivesdk"
      }
    }
  },
  {
    "id": "2024-Jan__SE2001",
    "termId": "2024-Jan",
    "year": 2024,
    "term": "Jan",
    "courseCode": "SE2001",
    "papers": {
      "q1": {
        "status": "available",
        "label": "se2001_2024T1_Q1_AN.pdf",
        "url": "https://drive.google.com/file/d/1aQExMFf5Au_7d7JsID06DjOhwvWFw5zp/view?usp=drivesdk"
      },
      "q2": {
        "status": "available",
        "label": "se2001_2024T1_Q2_AN.pdf",
        "url": "https://drive.google.com/file/d/1_riWPQJQvceZDRnp3lULF_9_zF0k_u_y/view?usp=drivesdk"
      },
      "fn": {
        "status": "available",
        "label": "se2001_2024T1_ET_FN.pdf",
        "url": "https://drive.google.com/file/d/13vRv711dZQ3RwswSnzAg1A2SCR2sXiAv/view?usp=drivesdk"
      },
      "an": {
        "status": "available",
        "label": "se2001_2024T1_ET_AN.pdf",
        "url": "https://drive.google.com/file/d/1UNKrsyOwYxNDb7ZJZkFoaxxcsA0m8epI/view?usp=drivesdk"
      }
    }
  },
  {
    "id": "2023-Sep__CS2004",
    "termId": "2023-Sep",
    "year": 2023,
    "term": "Sep",
    "courseCode": "CS2004",
    "papers": {
      "q1": {
        "status": "available",
        "label": "cs2004_2023T3_Q1_AN.pdf",
        "url": "https://drive.google.com/file/d/1JfxnHb0l2cfrM7a00RN6yQeIA5dPRnm4/view?usp=drivesdk"
      },
      "q2": {
        "status": "available",
        "label": "cs2004_2023T3_Q2_AN.pdf",
        "url": "https://drive.google.com/file/d/1wNC8R9XUIqUlKLHc85wA5h23OX6StojE/view?usp=drivesdk"
      },
      "fn": {
        "status": "available",
        "label": "cs2004_2023T3_ET_FN.pdf",
        "url": "https://drive.google.com/file/d/1yesvxnSqlQr_13LAVESPGDt24UKx1dbH/view?usp=drivesdk"
      },
      "an": {
        "status": "available",
        "label": "cs2004_2023T3_ET_AN.pdf",
        "url": "https://drive.google.com/file/d/12EBEcXN5fmAHWT5rtCEoOCK5n9QsgGl0/view?usp=drivesdk"
      }
    }
  },
  {
    "id": "2023-Sep__CS2007",
    "termId": "2023-Sep",
    "year": 2023,
    "term": "Sep",
    "courseCode": "CS2007",
    "papers": {
      "q1": {
        "status": "available",
        "label": "cs2007_2023T3_Q1_AN.pdf",
        "url": "https://drive.google.com/file/d/1rO6geEwvkvhAXRjwoILupmW3NkHdjDLn/view?usp=drivesdk"
      },
      "q2": {
        "status": "available",
        "label": "cs2007_2023T3_Q2_AN.pdf",
        "url": "https://drive.google.com/file/d/1KrSWzJr8ad8VCnpTl-lGyYqtqdjVdwKd/view?usp=drivesdk"
      },
      "fn": {
        "status": "available",
        "label": "cs2007_2023T3_ET_FN.pdf",
        "url": "https://drive.google.com/file/d/1Vr3ZIhAgAueICfQm45PYG03OX2iNbEvs/view?usp=drivesdk"
      },
      "an": {
        "status": "available",
        "label": "cs2007_2023T3_ET_AN.pdf",
        "url": "https://drive.google.com/file/d/13hvKqzKPOVPZRwi2w6UC-KJzWqRH8bAi/view?usp=drivesdk"
      }
    }
  },
  {
    "id": "2023-Sep__CS2008",
    "termId": "2023-Sep",
    "year": 2023,
    "term": "Sep",
    "courseCode": "CS2008",
    "papers": {
      "q1": {
        "status": "available",
        "label": "cs2008_2023T3_Q1_AN.pdf",
        "url": "https://drive.google.com/file/d/1j3cGmZ49vHGSusFNRgJbYGJnfipkAcg6/view?usp=drivesdk"
      },
      "q2": {
        "status": "available",
        "label": "cs2008_2023T3_Q2_AN.pdf",
        "url": "https://drive.google.com/file/d/1yaMiz7T4BEsS3BWmIIVyQeMDf4K63GEs/view?usp=drivesdk"
      },
      "fn": {
        "status": "available",
        "label": "cs2008_2023T3_ET_FN.pdf",
        "url": "https://drive.google.com/file/d/1mid0xtDLtTaKVOEPtC4JNMmBSFzfVWx3/view?usp=drivesdk"
      },
      "an": {
        "status": "available",
        "label": "cs2008_2023T3_ET_AN.pdf",
        "url": "https://drive.google.com/file/d/1NijKpu3iQTwbOi2DRAyU5iVa8GI6R8B2/view?usp=drivesdk"
      }
    }
  },
  {
    "id": "2023-Sep__MS2001",
    "termId": "2023-Sep",
    "year": 2023,
    "term": "Sep",
    "courseCode": "MS2001",
    "papers": {
      "q1": {
        "status": "no_exam",
        "label": "No Quiz 1"
      },
      "q2": {
        "status": "no_exam",
        "label": "No Quiz 2"
      },
      "fn": {
        "status": "available",
        "label": "ms2001_2023T3_ET_FN.pdf",
        "url": "https://drive.google.com/file/d/17DExkJunXVCBltYwWoXnHndyT9sH-obm/view?usp=drivesdk"
      },
      "an": {
        "status": "not_applicable",
        "label": "Not available"
      }
    }
  },
  {
    "id": "2023-Sep__MS2002",
    "termId": "2023-Sep",
    "year": 2023,
    "term": "Sep",
    "courseCode": "MS2002",
    "papers": {
      "q1": {
        "status": "available",
        "label": "ms2002_2023T3_Q1_AN.pdf",
        "url": "https://drive.google.com/file/d/136xytbvjqD3P75b4-6avsa0pqvNkkNvm/view?usp=drivesdk"
      },
      "q2": {
        "status": "available",
        "label": "ms2002_2023T3_Q2_AN.pdf",
        "url": "https://drive.google.com/file/d/1yJDeZt8QC5D9JMjGoYkQbRyYdlI7zG75/view?usp=drivesdk"
      },
      "fn": {
        "status": "available",
        "label": "ms2002_2023T3_ET_FN.pdf",
        "url": "https://drive.google.com/file/d/1ENB95c2DlRhFOvEjHsensxl0A-uq8ijk/view?usp=drivesdk"
      },
      "an": {
        "status": "no_exam",
        "label": "No AN Session"
      }
    }
  },
  {
    "id": "2023-Sep__SE2002",
    "termId": "2023-Sep",
    "year": 2023,
    "term": "Sep",
    "courseCode": "SE2002",
    "papers": {
      "q1": {
        "status": "no_exam",
        "label": "No Quiz 1"
      },
      "q2": {
        "status": "no_exam",
        "label": "No Quiz 2"
      },
      "fn": {
        "status": "available",
        "label": "se2002_2023T3_ET_FN.pdf",
        "url": "https://drive.google.com/file/d/12m8EL1slLiX8NpRQkwIv5hoQTtWRVuVC/view?usp=drivesdk"
      },
      "an": {
        "status": "available",
        "label": "se2002_2023T3_ET_AN.pdf",
        "url": "https://drive.google.com/file/d/1PoxHjaBlQFZ6vhoBw7bM3KZi5Qc9ZXpW/view?usp=drivesdk"
      }
    }
  },
  {
    "id": "2023-Sep__DA2001",
    "termId": "2023-Sep",
    "year": 2023,
    "term": "Sep",
    "courseCode": "DA2001",
    "papers": {
      "q1": {
        "status": "not_applicable",
        "label": "Not offered"
      },
      "q2": {
        "status": "not_applicable",
        "label": "Not offered"
      },
      "fn": {
        "status": "not_applicable",
        "label": "Not offered"
      },
      "an": {
        "status": "not_applicable",
        "label": "Not offered"
      }
    }
  },
  {
    "id": "2023-Sep__CS2001",
    "termId": "2023-Sep",
    "year": 2023,
    "term": "Sep",
    "courseCode": "CS2001",
    "papers": {
      "q1": {
        "status": "available",
        "label": "cs2001_2023T3_Q1_AN.pdf",
        "url": "https://drive.google.com/file/d/1ffyicrfLviV-w_vWQ1Q3iZn_JQ8CLc27/view?usp=drivesdk"
      },
      "q2": {
        "status": "available",
        "label": "cs2001_2023T3_Q2_AN.pdf",
        "url": "https://drive.google.com/file/d/1YDh1tsL3XOK90w8PhgVw92cjtsKQvsWQ/view?usp=drivesdk"
      },
      "fn": {
        "status": "available",
        "label": "cs2001_2023T3_ET_FN.pdf",
        "url": "https://drive.google.com/file/d/1eg61Gwr2yB1STu8URIOgqLHQZBJ41MlA/view?usp=drivesdk"
      },
      "an": {
        "status": "available",
        "label": "cs2001_2023T3_ET_AN.pdf",
        "url": "https://drive.google.com/file/d/1ucwiN8mHhfNZwjrGnU0WAxuccCP_5klM/view?usp=drivesdk"
      }
    }
  },
  {
    "id": "2023-Sep__CS2002",
    "termId": "2023-Sep",
    "year": 2023,
    "term": "Sep",
    "courseCode": "CS2002",
    "papers": {
      "q1": {
        "status": "available",
        "label": "cs2002_2023T3_Q1_AN.pdf",
        "url": "https://drive.google.com/file/d/156mhXKuf3GJO4m02IxFGdr7Sugv3eXc_/view?usp=drivesdk"
      },
      "q2": {
        "status": "available",
        "label": "cs2002_2023T3_Q2_AN.pdf",
        "url": "https://drive.google.com/file/d/112F23zN5BLAG_Z5JurX67GiVRqRNNQUG/view?usp=drivesdk"
      },
      "fn": {
        "status": "available",
        "label": "cs2002_2023T3_ET_FN.pdf",
        "url": "https://drive.google.com/file/d/1HJrBCno-DdyUiWCdyrRzCcT_Dn5PcgNg/view?usp=drivesdk"
      },
      "an": {
        "status": "available",
        "label": "cs2002_2023T3_ET_AN.pdf",
        "url": "https://drive.google.com/file/d/1HcjXVjg8gWHS56Nq4OVZv0LWpndLAt-2/view?usp=drivesdk"
      }
    }
  },
  {
    "id": "2023-Sep__CS2003",
    "termId": "2023-Sep",
    "year": 2023,
    "term": "Sep",
    "courseCode": "CS2003",
    "papers": {
      "q1": {
        "status": "available",
        "label": "cs2003_2023T3_Q1_AN.pdf",
        "url": "https://drive.google.com/file/d/1gPOT1Ho1JgEDL6enKx0aY1hFfYwJIUlG/view?usp=drivesdk"
      },
      "q2": {
        "status": "available",
        "label": "cs2003_2023T3_Q2_AN.pdf",
        "url": "https://drive.google.com/file/d/1EFqEGVejdjwnoi2GYdqCJfLwRl-iJduO/view?usp=drivesdk"
      },
      "fn": {
        "status": "available",
        "label": "cs2003_2023T3_ET_FN.pdf",
        "url": "https://drive.google.com/file/d/1Vf9hZ1Fzo5e_87wvV_KcrVPzBwHQdDKC/view?usp=drivesdk"
      },
      "an": {
        "status": "available",
        "label": "cs2003_2023T3_ET_AN.pdf",
        "url": "https://drive.google.com/file/d/10mBz4HmapH85vb3UuO9fl_LF-7fbtQgc/view?usp=drivesdk"
      }
    }
  },
  {
    "id": "2023-Sep__CS2005",
    "termId": "2023-Sep",
    "year": 2023,
    "term": "Sep",
    "courseCode": "CS2005",
    "papers": {
      "q1": {
        "status": "available",
        "label": "cs2005_2023T3_Q1_AN.pdf",
        "url": "https://drive.google.com/file/d/17MbZScsirP7FkVRrAu-S1G04cGhutkgL/view?usp=drivesdk"
      },
      "q2": {
        "status": "available",
        "label": "cs2005_2023T3_Q2_AN.pdf",
        "url": "https://drive.google.com/file/d/1A5sknEa5i8l2ZzC6yyQZf9ODYz1HstW1/view?usp=drivesdk"
      },
      "fn": {
        "status": "available",
        "label": "cs2005_2023T3_ET_FN.pdf",
        "url": "https://drive.google.com/file/d/1euBYN0awp1jI5JfFBA75TmPr7GxrIZkm/view?usp=drivesdk"
      },
      "an": {
        "status": "available",
        "label": "cs2005_2023T3_ET_AN.pdf",
        "url": "https://drive.google.com/file/d/139mY-uzJOBk5h07SjAWZvLDtgD95GVrG/view?usp=drivesdk"
      }
    }
  },
  {
    "id": "2023-Sep__CS2006",
    "termId": "2023-Sep",
    "year": 2023,
    "term": "Sep",
    "courseCode": "CS2006",
    "papers": {
      "q1": {
        "status": "available",
        "label": "cs2006_2023T3_Q1_AN.pdf",
        "url": "https://drive.google.com/file/d/1QGwxjiCMXwkRz-XeEb5nPx6VuYbF-QYJ/view?usp=drivesdk"
      },
      "q2": {
        "status": "available",
        "label": "cs2006_2023T3_Q2_AN.pdf",
        "url": "https://drive.google.com/file/d/1zTL-2XTL4H83UCMNF6Qr-lVvLjsm0T_B/view?usp=drivesdk"
      },
      "fn": {
        "status": "available",
        "label": "cs2006_2023T3_ET_FN.pdf",
        "url": "https://drive.google.com/file/d/1RuGDhwAmX1OyRnKLK-mBmIGyTjWSjWPM/view?usp=drivesdk"
      },
      "an": {
        "status": "available",
        "label": "cs2006_2023T3_ET_AN.pdf",
        "url": "https://drive.google.com/file/d/1vlw9XovDTzFLswRvRpxKdl74c_YPYdf0/view?usp=drivesdk"
      }
    }
  },
  {
    "id": "2023-Sep__SE2001",
    "termId": "2023-Sep",
    "year": 2023,
    "term": "Sep",
    "courseCode": "SE2001",
    "papers": {
      "q1": {
        "status": "available",
        "label": "se2001_2023T3_Q1_AN.pdf",
        "url": "https://drive.google.com/file/d/1x-JDYfFcsdvinUZop69P0JeLHwBqUviB/view?usp=drivesdk"
      },
      "q2": {
        "status": "available",
        "label": "se2001_2023T3_Q2_AN.pdf",
        "url": "https://drive.google.com/file/d/13Ug7Doh1iVN2tLwI-0_p3Q9IdH4LSpvb/view?usp=drivesdk"
      },
      "fn": {
        "status": "available",
        "label": "se2001_2023T3_ET_FN.pdf",
        "url": "https://drive.google.com/file/d/1Nv7Lmre9HH5ytGbN9h116Fs28_IxxC28/view?usp=drivesdk"
      },
      "an": {
        "status": "available",
        "label": "se2001_2023T3_ET_AN.pdf",
        "url": "https://drive.google.com/file/d/14lVHxZMkg4drWdndbYY13wkv3OKYV3iU/view?usp=drivesdk"
      }
    }
  },
  {
    "id": "2023-May__CS2004",
    "termId": "2023-May",
    "year": 2023,
    "term": "May",
    "courseCode": "CS2004",
    "papers": {
      "q1": {
        "status": "available",
        "label": "cs2004_2023T2_Q1_AN.pdf",
        "url": "https://drive.google.com/file/d/1gpJpiIayYG_p-KVpie7c4HfvbHa4Ffp1/view?usp=drivesdk"
      },
      "q2": {
        "status": "available",
        "label": "cs2004_2023T2_Q2_AN.pdf",
        "url": "https://drive.google.com/file/d/1yhzpDG3JQlaxRFyALnLLVOuICjqgnHDZ/view?usp=drivesdk"
      },
      "fn": {
        "status": "available",
        "label": "cs2004_2023T2_ET_FN.pdf",
        "url": "https://drive.google.com/file/d/1ZPpIAzfq5_n_rIudJK5eeqcLbNLGgiK6/view?usp=drivesdk"
      },
      "an": {
        "status": "available",
        "label": "cs2004_2023T2_ET_AN.pdf",
        "url": "https://drive.google.com/file/d/1ryim6bnYdaM-4m5vVIja0opPwrTvBRIE/view?usp=drivesdk"
      }
    }
  },
  {
    "id": "2023-May__CS2007",
    "termId": "2023-May",
    "year": 2023,
    "term": "May",
    "courseCode": "CS2007",
    "papers": {
      "q1": {
        "status": "available",
        "label": "cs2007_2023T2_Q1_AN.pdf",
        "url": "https://drive.google.com/file/d/1BMfphUCeN_OaDuOp0L8WOu7PETsceUCt/view?usp=drivesdk"
      },
      "q2": {
        "status": "available",
        "label": "cs2007_2023T2_Q2_AN.pdf",
        "url": "https://drive.google.com/file/d/1X0tUSfJd2elv3sOrVc-PzC6soddTA8ID/view?usp=drivesdk"
      },
      "fn": {
        "status": "available",
        "label": "cs2007_2023T2_ET_FN.pdf",
        "url": "https://drive.google.com/file/d/1lSeOgsKPtqE0--vkphGNl_WDCQ0rmlPM/view?usp=drivesdk"
      },
      "an": {
        "status": "available",
        "label": "cs2007_2023T2_ET_AN.pdf",
        "url": "https://drive.google.com/file/d/1iYLGj3oh8i6gUNkEhcnpTLyfeAfTg82p/view?usp=drivesdk"
      }
    }
  },
  {
    "id": "2023-May__CS2008",
    "termId": "2023-May",
    "year": 2023,
    "term": "May",
    "courseCode": "CS2008",
    "papers": {
      "q1": {
        "status": "available",
        "label": "cs2008_2023T2_Q1_AN.pdf",
        "url": "https://drive.google.com/file/d/1O1ZjmUAFR-gba2ysacQyH9Z8chKNMI3v/view?usp=drivesdk"
      },
      "q2": {
        "status": "available",
        "label": "cs2008_2023T2_Q2_AN.pdf",
        "url": "https://drive.google.com/file/d/1m-jXSXEAYUJLUBlcGVZ8DZxEdhBOTvnT/view?usp=drivesdk"
      },
      "fn": {
        "status": "available",
        "label": "cs2008_2023T2_ET_FN.pdf",
        "url": "https://drive.google.com/file/d/1xl7YKnQEEFSiCkJUHKEwRyiUB_VBBd31/view?usp=drivesdk"
      },
      "an": {
        "status": "available",
        "label": "cs2008_2023T2_ET_AN.pdf",
        "url": "https://drive.google.com/file/d/19yDfsKRzkgq2QWsKGsxyufRCTsr2_A1K/view?usp=drivesdk"
      }
    }
  },
  {
    "id": "2023-May__MS2001",
    "termId": "2023-May",
    "year": 2023,
    "term": "May",
    "courseCode": "MS2001",
    "papers": {
      "q1": {
        "status": "available",
        "label": "ms2001_2023T2_Q1_AN.pdf",
        "url": "https://drive.google.com/file/d/1xaehvQJ9cbvpwinp_PwpeVU53Cg-n8bO/view?usp=drivesdk"
      },
      "q2": {
        "status": "available",
        "label": "ms2001_2023T2_Q2_AN.pdf",
        "url": "https://drive.google.com/file/d/1ltxOKfXmKBKUOsdDmNwjr2yQqlR2Xchl/view?usp=drivesdk"
      },
      "fn": {
        "status": "available",
        "label": "ms2001_2023T2_ET_FN.pdf",
        "url": "https://drive.google.com/file/d/1OS2X-saGRXJoOwoaDy4lMOPs4qG36tx6/view?usp=drivesdk"
      },
      "an": {
        "status": "available",
        "label": "ms2001_2023T2_ET_AN.pdf",
        "url": "https://drive.google.com/file/d/1VYwewS1lL7HlFGIwktWqO2Y2ObVoROW_/view?usp=drivesdk"
      }
    }
  },
  {
    "id": "2023-May__MS2002",
    "termId": "2023-May",
    "year": 2023,
    "term": "May",
    "courseCode": "MS2002",
    "papers": {
      "q1": {
        "status": "available",
        "label": "ms2002_2023T2_Q1_AN.pdf",
        "url": "https://drive.google.com/file/d/1aNTmmPAETCfynyVlzYa1LNgd31z-GqT7/view?usp=drivesdk"
      },
      "q2": {
        "status": "available",
        "label": "ms2002_2023T2_Q2_AN.pdf",
        "url": "https://drive.google.com/file/d/1sdN7dDHhdSrtzWdsfmwfgxHCVasoFm__/view?usp=drivesdk"
      },
      "fn": {
        "status": "available",
        "label": "ms2002_2023T2_ET_FN.pdf",
        "url": "https://drive.google.com/file/d/1_S_Vc6R7hD79mlPSCt5TVA2ID2oTWwFh/view?usp=drivesdk"
      },
      "an": {
        "status": "available",
        "label": "ms2002_2023T2_ET_AN.pdf",
        "url": "https://drive.google.com/file/d/1rSQZceVmxIrl7N0EwS4wEQ1JxjXa9JsD/view?usp=drivesdk"
      }
    }
  },
  {
    "id": "2023-May__SE2002",
    "termId": "2023-May",
    "year": 2023,
    "term": "May",
    "courseCode": "SE2002",
    "papers": {
      "q1": {
        "status": "no_exam",
        "label": "No Quiz 1"
      },
      "q2": {
        "status": "no_exam",
        "label": "No Quiz 2"
      },
      "fn": {
        "status": "available",
        "label": "se2002_2023T2_ET_FN.pdf",
        "url": "https://drive.google.com/file/d/1fJNAkNThcoHS_hYfPTUKrbXT2jHUSc1K/view?usp=drivesdk"
      },
      "an": {
        "status": "available",
        "label": "se2002_2023T2_ET_AN.pdf",
        "url": "https://drive.google.com/file/d/1Q5owrcIT55F_CCtYf50LD2Mx6WzDCTdn/view?usp=drivesdk"
      }
    }
  },
  {
    "id": "2023-May__DA2001",
    "termId": "2023-May",
    "year": 2023,
    "term": "May",
    "courseCode": "DA2001",
    "papers": {
      "q1": {
        "status": "not_applicable",
        "label": "Not offered"
      },
      "q2": {
        "status": "not_applicable",
        "label": "Not offered"
      },
      "fn": {
        "status": "not_applicable",
        "label": "Not offered"
      },
      "an": {
        "status": "not_applicable",
        "label": "Not offered"
      }
    }
  },
  {
    "id": "2023-May__CS2001",
    "termId": "2023-May",
    "year": 2023,
    "term": "May",
    "courseCode": "CS2001",
    "papers": {
      "q1": {
        "status": "available",
        "label": "cs2001_2023T2_Q1_AN.pdf",
        "url": "https://drive.google.com/file/d/1fiOVari5XaRxmr5QV7mC_7Kwwjsn_z9M/view?usp=drivesdk"
      },
      "q2": {
        "status": "available",
        "label": "cs2001_2023T2_Q2_AN.pdf",
        "url": "https://drive.google.com/file/d/1H_sF323BcAviG48qqrryCv1DZFDTwlMM/view?usp=drivesdk"
      },
      "fn": {
        "status": "available",
        "label": "cs2001_2023T2_ET_FN.pdf",
        "url": "https://drive.google.com/file/d/1bNbd4QykKDko_IOt7hsr_80m8MnT6o-j/view?usp=drivesdk"
      },
      "an": {
        "status": "available",
        "label": "cs2001_2023T2_ET_AN.pdf",
        "url": "https://drive.google.com/file/d/1Fas1NZ2XnvmGIooMTTAfXiSzi9kr_adq/view?usp=drivesdk"
      }
    }
  },
  {
    "id": "2023-May__CS2002",
    "termId": "2023-May",
    "year": 2023,
    "term": "May",
    "courseCode": "CS2002",
    "papers": {
      "q1": {
        "status": "available",
        "label": "cs2002_2023T2_Q1_AN.pdf",
        "url": "https://drive.google.com/file/d/1M8kAiY7PHAXwXNeiJ-doflkDH0psSw9v/view?usp=drivesdk"
      },
      "q2": {
        "status": "available",
        "label": "cs2002_2023T2_Q2_AN.pdf",
        "url": "https://drive.google.com/file/d/1iB1zxCko1B-llWojuTBeLL_lT98J_8Qp/view?usp=drivesdk"
      },
      "fn": {
        "status": "available",
        "label": "cs2002_2023T2_ET_FN.pdf",
        "url": "https://drive.google.com/file/d/1Ne_np3B8oLoScHT0LUD_VnPBX-EgNCfI/view?usp=drivesdk"
      },
      "an": {
        "status": "available",
        "label": "cs2002_2023T2_ET_AN.pdf",
        "url": "https://drive.google.com/file/d/1vIPpVV9wDYuf4-9pAYn6rItx4JLXVyrK/view?usp=drivesdk"
      }
    }
  },
  {
    "id": "2023-May__CS2003",
    "termId": "2023-May",
    "year": 2023,
    "term": "May",
    "courseCode": "CS2003",
    "papers": {
      "q1": {
        "status": "available",
        "label": "cs2003_2023T2_Q1_AN.pdf",
        "url": "https://drive.google.com/file/d/1NUjQ5IKRx84AeUtVnXiDN8aTgKODz61j/view?usp=drivesdk"
      },
      "q2": {
        "status": "available",
        "label": "cs2003_2023T2_Q2_AN.pdf",
        "url": "https://drive.google.com/file/d/1xmGrw-dhLbozporg47cvNI7hCwedr0EV/view?usp=drivesdk"
      },
      "fn": {
        "status": "available",
        "label": "cs2003_2023T2_ET_FN.pdf",
        "url": "https://drive.google.com/file/d/1YB53XtHBKWIr2Rx7JPy9REX7rfAH2d25/view?usp=drivesdk"
      },
      "an": {
        "status": "available",
        "label": "cs2003_2023T2_ET_AN.pdf",
        "url": "https://drive.google.com/file/d/1ltZDu7hptIyI3mzjI9_Qyxh6k-WJGoF7/view?usp=drivesdk"
      }
    }
  },
  {
    "id": "2023-May__CS2005",
    "termId": "2023-May",
    "year": 2023,
    "term": "May",
    "courseCode": "CS2005",
    "papers": {
      "q1": {
        "status": "available",
        "label": "cs2005_2023T2_Q1_AN.pdf",
        "url": "https://drive.google.com/file/d/1Y-KMjoUbTfloQ3P4dAvOXPR_rfa127WO/view?usp=drivesdk"
      },
      "q2": {
        "status": "available",
        "label": "cs2005_2023T2_Q2_AN.pdf",
        "url": "https://drive.google.com/file/d/1XvcvmIsKyeSXiM5xmALCHXg7i4Hw0Pnw/view?usp=drivesdk"
      },
      "fn": {
        "status": "available",
        "label": "cs2005_2023T2_ET_FN.pdf",
        "url": "https://drive.google.com/file/d/1DuK5t88y-i5XjxkyYXCVNsGkpFwGjy1I/view?usp=drivesdk"
      },
      "an": {
        "status": "available",
        "label": "cs2005_2023T2_ET_AN.pdf",
        "url": "https://drive.google.com/file/d/1A6rRHiFs8a_Sm3y5OmqyG_ry3o3uNQOq/view?usp=drivesdk"
      }
    }
  },
  {
    "id": "2023-May__CS2006",
    "termId": "2023-May",
    "year": 2023,
    "term": "May",
    "courseCode": "CS2006",
    "papers": {
      "q1": {
        "status": "available",
        "label": "cs2006_2023T2_Q1_AN.pdf",
        "url": "https://drive.google.com/file/d/1PH1CzMO7sQ0yL_sRDdelD9q3cfNh8wjs/view?usp=drivesdk"
      },
      "q2": {
        "status": "available",
        "label": "cs2006_2023T2_Q2_AN.pdf",
        "url": "https://drive.google.com/file/d/1Lt1pE-9EGRPLozepjF2c58bewuG9CU-4/view?usp=drivesdk"
      },
      "fn": {
        "status": "available",
        "label": "cs2006_2023T2_ET_FN.pdf",
        "url": "https://drive.google.com/file/d/1LsuwU8B3FhZmEw8EWNpPXQ2L5tTKo3pi/view?usp=drivesdk"
      },
      "an": {
        "status": "available",
        "label": "cs2006_2023T2_ET_AN.pdf",
        "url": "https://drive.google.com/file/d/1NJkXGBhu1opTmHP4D_V0mZWec1Y_-agr/view?usp=drivesdk"
      }
    }
  },
  {
    "id": "2023-May__SE2001",
    "termId": "2023-May",
    "year": 2023,
    "term": "May",
    "courseCode": "SE2001",
    "papers": {
      "q1": {
        "status": "available",
        "label": "se2001_2023T2_Q1_AN.pdf",
        "url": "https://drive.google.com/file/d/1nwFEdNc2kT7S3mJatSnTvibMAvLuqH3w/view?usp=drivesdk"
      },
      "q2": {
        "status": "available",
        "label": "se2001_2023T2_Q2_AN.pdf",
        "url": "https://drive.google.com/file/d/1Uy4MlhYeAqOKeeP0j2UdrdSRtW3_tA5E/view?usp=drivesdk"
      },
      "fn": {
        "status": "available",
        "label": "se2001_2023T2_ET_FN.pdf",
        "url": "https://drive.google.com/file/d/1RgA9j5LWlPVOwLPWMmswAm8ES5tk6H5q/view?usp=drivesdk"
      },
      "an": {
        "status": "available",
        "label": "se2001_2023T2_ET_AN.pdf",
        "url": "https://drive.google.com/file/d/1bNmrU9FqdqL1GgE8VJAQ7YaJKQZos5Vp/view?usp=drivesdk"
      }
    }
  },
  {
    "id": "2023-Jan__CS2004",
    "termId": "2023-Jan",
    "year": 2023,
    "term": "Jan",
    "courseCode": "CS2004",
    "papers": {
      "q1": {
        "status": "available",
        "label": "cs2004_2023T1_Q1_AN.pdf",
        "url": "https://drive.google.com/file/d/1NEF1J5iDMqS0zCahcR1coJytgyAvC3sM/view?usp=drivesdk"
      },
      "q2": {
        "status": "available",
        "label": "cs2004_2023T1_Q2_AN.pdf",
        "url": "https://drive.google.com/file/d/1qPaDffvlajuKXIEuXhFU-YwJawN3G-no/view?usp=drivesdk"
      },
      "fn": {
        "status": "available",
        "label": "cs2004_2023T1_ET_FN.pdf",
        "url": "https://drive.google.com/file/d/1vb79YI_ZMciRGxSIuhPT7TC90EsFqS5i/view?usp=drivesdk"
      },
      "an": {
        "status": "available",
        "label": "cs2004_2023T1_ET_AN.pdf",
        "url": "https://drive.google.com/file/d/1US8HKnltH9G4F29iz855dtldKFNkfJ54/view?usp=drivesdk"
      }
    }
  },
  {
    "id": "2023-Jan__CS2007",
    "termId": "2023-Jan",
    "year": 2023,
    "term": "Jan",
    "courseCode": "CS2007",
    "papers": {
      "q1": {
        "status": "available",
        "label": "cs2007_2023T1_Q1_AN.pdf",
        "url": "https://drive.google.com/file/d/1877Y2WIXX0LbLGJCHEpP_TXgOcwnNsDV/view?usp=drivesdk"
      },
      "q2": {
        "status": "available",
        "label": "cs2007_2023T1_Q2_AN.pdf",
        "url": "https://drive.google.com/file/d/1a6VuZvGu4-tcbAW9wbEBLceKvdh7w_Xf/view?usp=drivesdk"
      },
      "fn": {
        "status": "available",
        "label": "cs2007_2023T1_ET_FN.pdf",
        "url": "https://drive.google.com/file/d/1JK-ew9NtAWll-VmPF_mpUYuUecNt1zeZ/view?usp=drivesdk"
      },
      "an": {
        "status": "available",
        "label": "cs2007_2023T1_ET_AN.pdf",
        "url": "https://drive.google.com/file/d/1ag8hlEVg_RCKRtJ21PHt86skSHSsfvJr/view?usp=drivesdk"
      }
    }
  },
  {
    "id": "2023-Jan__CS2008",
    "termId": "2023-Jan",
    "year": 2023,
    "term": "Jan",
    "courseCode": "CS2008",
    "papers": {
      "q1": {
        "status": "available",
        "label": "cs2008_2023T1_Q1_AN.pdf",
        "url": "https://drive.google.com/file/d/1PPw_IUWZFHwt9mEgLgyU1gO-28e0OwuK/view?usp=drivesdk"
      },
      "q2": {
        "status": "available",
        "label": "cs2008_2023T1_Q2_AN.pdf",
        "url": "https://drive.google.com/file/d/1eC1R7DmyrPNHVzwl2ca1LdWfsB-d7JcM/view?usp=drivesdk"
      },
      "fn": {
        "status": "available",
        "label": "cs2008_2023T1_ET_FN.pdf",
        "url": "https://drive.google.com/file/d/1WkRb2xK_CpcTKobNklgPVItEH8uGkqhc/view?usp=drivesdk"
      },
      "an": {
        "status": "available",
        "label": "cs2008_2023T1_ET_AN.pdf",
        "url": "https://drive.google.com/file/d/1hv1VnEvEHmoJwnUB_mWFk9pjluKeiRtW/view?usp=drivesdk"
      }
    }
  },
  {
    "id": "2023-Jan__MS2001",
    "termId": "2023-Jan",
    "year": 2023,
    "term": "Jan",
    "courseCode": "MS2001",
    "papers": {
      "q1": {
        "status": "available",
        "label": "ms2001_2023T1_Q1_AN.pdf",
        "url": "https://drive.google.com/file/d/1flQjRNjWW-j5wmZYu2TFXFMpT6lRMiS7/view?usp=drivesdk"
      },
      "q2": {
        "status": "available",
        "label": "ms2001_2023T1_Q2_AN.pdf",
        "url": "https://drive.google.com/file/d/1N5aOjjkJ-9kLKIh6azMsyeltKu3w_1ff/view?usp=drivesdk"
      },
      "fn": {
        "status": "available",
        "label": "ms2001_2023T1_ET_FN.pdf",
        "url": "https://drive.google.com/file/d/16RItZYwvICLFM2g1PHba9CRabNn5j1Er/view?usp=drivesdk"
      },
      "an": {
        "status": "available",
        "label": "ms2001_2023T1_ET_AN.pdf",
        "url": "https://drive.google.com/file/d/1xhcPG5DspgUeUvE_U8wjfsg_WApuJ189/view?usp=drivesdk"
      }
    }
  },
  {
    "id": "2023-Jan__MS2002",
    "termId": "2023-Jan",
    "year": 2023,
    "term": "Jan",
    "courseCode": "MS2002",
    "papers": {
      "q1": {
        "status": "available",
        "label": "ms2002_2023T1_Q1_AN.pdf",
        "url": "https://drive.google.com/file/d/1GwqPbquPq1orHMgGrKlO6pvws5uSi_-c/view?usp=drivesdk"
      },
      "q2": {
        "status": "available",
        "label": "ms2002_2023T1_Q2_AN.pdf",
        "url": "https://drive.google.com/file/d/1Gy1i1jAypBjuzveqthDDpY3eittl5tSl/view?usp=drivesdk"
      },
      "fn": {
        "status": "available",
        "label": "ms2002_2023T1_ET_FN.pdf",
        "url": "https://drive.google.com/file/d/1beZ1ebVbOW5RrJYQYPU4JKBtdMJKj3BV/view?usp=drivesdk"
      },
      "an": {
        "status": "available",
        "label": "ms2002_2023T1_ET_AN.pdf",
        "url": "https://drive.google.com/file/d/17uQUSp02eHYUZ9D5wM0qx5ulq6gF8Gct/view?usp=drivesdk"
      }
    }
  },
  {
    "id": "2023-Jan__SE2002",
    "termId": "2023-Jan",
    "year": 2023,
    "term": "Jan",
    "courseCode": "SE2002",
    "papers": {
      "q1": {
        "status": "no_exam",
        "label": "No Quiz 1"
      },
      "q2": {
        "status": "no_exam",
        "label": "No Quiz 2"
      },
      "fn": {
        "status": "available",
        "label": "se2002_2023T1_ET_FN.pdf",
        "url": "https://drive.google.com/file/d/1X3a_MAOFr6QGgkeJqACzfBTmIw9lULcw/view?usp=drivesdk"
      },
      "an": {
        "status": "available",
        "label": "se2002_2023T1_ET_AN.pdf",
        "url": "https://drive.google.com/file/d/1LQ8SXv-2GA4rNlhZOZSa8IaMw1TDi5Gm/view?usp=drivesdk"
      }
    }
  },
  {
    "id": "2023-Jan__DA2001",
    "termId": "2023-Jan",
    "year": 2023,
    "term": "Jan",
    "courseCode": "DA2001",
    "papers": {
      "q1": {
        "status": "not_applicable",
        "label": "Not offered"
      },
      "q2": {
        "status": "not_applicable",
        "label": "Not offered"
      },
      "fn": {
        "status": "not_applicable",
        "label": "Not offered"
      },
      "an": {
        "status": "not_applicable",
        "label": "Not offered"
      }
    }
  },
  {
    "id": "2023-Jan__CS2001",
    "termId": "2023-Jan",
    "year": 2023,
    "term": "Jan",
    "courseCode": "CS2001",
    "papers": {
      "q1": {
        "status": "available",
        "label": "cs2001_2023T1_Q1_AN.pdf",
        "url": "https://drive.google.com/file/d/1vDFZ5BY37jZMNO9KU8XDqn4wWfdi7nz5/view?usp=drivesdk"
      },
      "q2": {
        "status": "available",
        "label": "cs2001_2023T1_Q2_AN.pdf",
        "url": "https://drive.google.com/file/d/1n_LbIolXRdffImL-QYNnRnIkvahb6o3X/view?usp=drivesdk"
      },
      "fn": {
        "status": "available",
        "label": "cs2001_2023T1_ET_FN.pdf",
        "url": "https://drive.google.com/file/d/11JwIcfOYKhbonmIo0vozohmR2WaLXWUZ/view?usp=drivesdk"
      },
      "an": {
        "status": "available",
        "label": "cs2001_2023T1_ET_AN.pdf",
        "url": "https://drive.google.com/file/d/1MaXgZ461EOiZv-cNIXaWVUl8FSfF1WJX/view?usp=drivesdk"
      }
    }
  },
  {
    "id": "2023-Jan__CS2002",
    "termId": "2023-Jan",
    "year": 2023,
    "term": "Jan",
    "courseCode": "CS2002",
    "papers": {
      "q1": {
        "status": "available",
        "label": "cs2002_2023T1_Q1_AN.pdf",
        "url": "https://drive.google.com/file/d/1UFlszD9MGoQzKEY8rocfsFAgwfpEKfaL/view?usp=drivesdk"
      },
      "q2": {
        "status": "available",
        "label": "cs2002_2023T1_Q2_AN.pdf",
        "url": "https://drive.google.com/file/d/1lxHj_eI8xtdRU-p6pCtiEAO4rW4v4eCd/view?usp=drivesdk"
      },
      "fn": {
        "status": "available",
        "label": "cs2002_2023T1_ET_FN.pdf",
        "url": "https://drive.google.com/file/d/1_Squ8lH053lMtOYYC7GB8_kVESkSDGT9/view?usp=drivesdk"
      },
      "an": {
        "status": "available",
        "label": "cs2002_2023T1_ET_AN.pdf",
        "url": "https://drive.google.com/file/d/1jTbHI0wFnx_sG1RzyX5xC8QD-YOycC-m/view?usp=drivesdk"
      }
    }
  },
  {
    "id": "2023-Jan__CS2003",
    "termId": "2023-Jan",
    "year": 2023,
    "term": "Jan",
    "courseCode": "CS2003",
    "papers": {
      "q1": {
        "status": "available",
        "label": "cs2003_2023T1_Q1_AN.pdf",
        "url": "https://drive.google.com/file/d/1ZTkNIzItKHvrCy4Tba0iHMb_zqK-8NMY/view?usp=drivesdk"
      },
      "q2": {
        "status": "available",
        "label": "cs2003_2023T1_Q2_AN.pdf",
        "url": "https://drive.google.com/file/d/1iFhOHZst7dDvXDUJ0JFG5URWhNQ4XDgw/view?usp=drivesdk"
      },
      "fn": {
        "status": "available",
        "label": "cs2003_2023T1_ET_FN.pdf",
        "url": "https://drive.google.com/file/d/147ieaPnPDgCpgWmOgQ7E5tbTDcW6GlW1/view?usp=drivesdk"
      },
      "an": {
        "status": "available",
        "label": "cs2003_2023T1_ET_AN.pdf",
        "url": "https://drive.google.com/file/d/1Ofb4pUJ5ERWhR_sJuMk1L83xUyOfOKJh/view?usp=drivesdk"
      }
    }
  },
  {
    "id": "2023-Jan__CS2005",
    "termId": "2023-Jan",
    "year": 2023,
    "term": "Jan",
    "courseCode": "CS2005",
    "papers": {
      "q1": {
        "status": "available",
        "label": "cs2005_2023T1_Q1_AN.pdf",
        "url": "https://drive.google.com/file/d/19hw4CpuyPOD6c-5fPQvjG9Uzp-hgF4d1/view?usp=drivesdk"
      },
      "q2": {
        "status": "available",
        "label": "cs2005_2023T1_Q2_AN.pdf",
        "url": "https://drive.google.com/file/d/10S4bqjGsUbuNt4pG5b4tYWqv65YUxWmE/view?usp=drivesdk"
      },
      "fn": {
        "status": "available",
        "label": "cs2005_2023T1_ET_FN.pdf",
        "url": "https://drive.google.com/file/d/1rnnsIhlzXO4h4HLImnW91LbMrPf8NRQC/view?usp=drivesdk"
      },
      "an": {
        "status": "available",
        "label": "cs2005_2023T1_ET_AN.pdf",
        "url": "https://drive.google.com/file/d/1ZrjSgYSspZIEALP-yibkXNSTEpq3osvT/view?usp=drivesdk"
      }
    }
  },
  {
    "id": "2023-Jan__CS2006",
    "termId": "2023-Jan",
    "year": 2023,
    "term": "Jan",
    "courseCode": "CS2006",
    "papers": {
      "q1": {
        "status": "available",
        "label": "cs2006_2023T1_Q1_AN.pdf",
        "url": "https://drive.google.com/file/d/19vIKl_v_nA5dvtWu0BIlmR8UP4RTbsWO/view?usp=drivesdk"
      },
      "q2": {
        "status": "available",
        "label": "cs2006_2023T1_Q2_AN.pdf",
        "url": "https://drive.google.com/file/d/1lfxKRp9a00uTkUSKD1_j-oS_bYBkAYAi/view?usp=drivesdk"
      },
      "fn": {
        "status": "available",
        "label": "cs2006_2023T1_ET_FN.pdf",
        "url": "https://drive.google.com/file/d/1S8ZSunCcnvjmLWDp8B7RSQGrWvWoDKV2/view?usp=drivesdk"
      },
      "an": {
        "status": "available",
        "label": "cs2006_2023T1_ET_AN.pdf",
        "url": "https://drive.google.com/file/d/1v2JsIykkfLoxGoqjP92rhmJ7WpmScjIZ/view?usp=drivesdk"
      }
    }
  },
  {
    "id": "2023-Jan__SE2001",
    "termId": "2023-Jan",
    "year": 2023,
    "term": "Jan",
    "courseCode": "SE2001",
    "papers": {
      "q1": {
        "status": "available",
        "label": "se2001_2023T1_Q1_AN.pdf",
        "url": "https://drive.google.com/file/d/1SSt5jSxUpvrTBAU7M2c3O9FX0sv1Nbaf/view?usp=drivesdk"
      },
      "q2": {
        "status": "available",
        "label": "se2001_2023T1_Q2_AN.pdf",
        "url": "https://drive.google.com/file/d/112KLqyTzsvn-Sgwk1YrEEnGsQRTnuBJ0/view?usp=drivesdk"
      },
      "fn": {
        "status": "available",
        "label": "se2001_2023T1_ET_FN.pdf",
        "url": "https://drive.google.com/file/d/1Xff6ByiInZR_cDEE5px3AXABGQB2Mftr/view?usp=drivesdk"
      },
      "an": {
        "status": "available",
        "label": "se2001_2023T1_ET_AN.pdf",
        "url": "https://drive.google.com/file/d/1jwbw9VQNwtaqd9XQGiaQ1lI2Nt_8zsQL/view?usp=drivesdk"
      }
    }
  },
  {
    "id": "2022-Sep__CS2004",
    "termId": "2022-Sep",
    "year": 2022,
    "term": "Sep",
    "courseCode": "CS2004",
    "papers": {
      "q1": {
        "status": "available",
        "label": "cs2004_2022T3_Q1_NA.pdf",
        "url": "https://drive.google.com/file/d/1Pg6V_LNINShe2J-Tu16WO8-RW3H2gmtW/view?usp=drivesdk"
      },
      "q2": {
        "status": "available",
        "label": "cs2004_2022T3_Q2_NA.pdf",
        "url": "https://drive.google.com/file/d/1ODupByFjzf81HlLbP58mPMEATthgHhEo/view?usp=drivesdk"
      },
      "fn": {
        "status": "available",
        "label": "cs2004_2022T3_ET_FN.pdf",
        "url": "https://drive.google.com/file/d/1H214M4F9S7mkAeNfYLfTYZf-hi0e5q4E/view?usp=drivesdk"
      },
      "an": {
        "status": "available",
        "label": "cs2004_2022T3_ET_AN.pdf",
        "url": "https://drive.google.com/file/d/18Mu9AuThta-tNCZTEPDASQX5voWGSD77/view?usp=drivesdk"
      }
    }
  },
  {
    "id": "2022-Sep__CS2007",
    "termId": "2022-Sep",
    "year": 2022,
    "term": "Sep",
    "courseCode": "CS2007",
    "papers": {
      "q1": {
        "status": "available",
        "label": "cs2007_2022T3_Q1_NA.pdf",
        "url": "https://drive.google.com/file/d/1QhF3Ye5Wq3ON1uGF-B7sWtWhpf8dqoDQ/view?usp=drivesdk"
      },
      "q2": {
        "status": "available",
        "label": "cs2007_2022T3_Q2_NA.pdf",
        "url": "https://drive.google.com/file/d/1HbzQp6mpqHxi6yA2gY2ynXedGP92qfMf/view?usp=drivesdk"
      },
      "fn": {
        "status": "available",
        "label": "cs2007_2022T3_ET_FN.pdf",
        "url": "https://drive.google.com/file/d/1PCbwsN8-rvgKXBPx16WpbOVN0Cr7aXo3/view?usp=drivesdk"
      },
      "an": {
        "status": "available",
        "label": "cs2007_2022T3_ET_AN.pdf",
        "url": "https://drive.google.com/file/d/1AHpTjKK7CP9QvMEvwXZAjBBH8lL-yOdT/view?usp=drivesdk"
      }
    }
  },
  {
    "id": "2022-Sep__CS2008",
    "termId": "2022-Sep",
    "year": 2022,
    "term": "Sep",
    "courseCode": "CS2008",
    "papers": {
      "q1": {
        "status": "available",
        "label": "cs2008_2022T3_Q1_NA.pdf",
        "url": "https://drive.google.com/file/d/1ql0gJgzUSZjrhavc-f8V3AnEguyZAFfb/view?usp=drivesdk"
      },
      "q2": {
        "status": "available",
        "label": "cs2008_2022T3_Q2_NA.pdf",
        "url": "https://drive.google.com/file/d/1ZF9-Thb1T-Rr-1sB_0CrMd9jTVSENeh4/view?usp=drivesdk"
      },
      "fn": {
        "status": "available",
        "label": "cs2008_2022T3_ET_FN.pdf",
        "url": "https://drive.google.com/file/d/1xUBC5Wctg5foikTTB1zuXk36LaGFxr-U/view?usp=drivesdk"
      },
      "an": {
        "status": "available",
        "label": "cs2008_2022T3_ET_AN.pdf",
        "url": "https://drive.google.com/file/d/1Jno7Lkb3YlxDc0M1e-fxuoy1FWlCJHjP/view?usp=drivesdk"
      }
    }
  },
  {
    "id": "2022-Sep__MS2001",
    "termId": "2022-Sep",
    "year": 2022,
    "term": "Sep",
    "courseCode": "MS2001",
    "papers": {
      "q1": {
        "status": "available",
        "label": "ms2001_2022T3_Q1_NA.pdf",
        "url": "https://drive.google.com/file/d/1VDwxpzhiJvpIYxuyML-pkGCnXhZTscPB/view?usp=drivesdk"
      },
      "q2": {
        "status": "available",
        "label": "ms2001_2022T3_Q2_NA.pdf",
        "url": "https://drive.google.com/file/d/1-VcBY6-r7D0E88vVLbdT05lEaESVQtH_/view?usp=drivesdk"
      },
      "fn": {
        "status": "available",
        "label": "ms2001_2022T3_ET_FN.pdf",
        "url": "https://drive.google.com/file/d/1AZ-QJmYMhSzR9fGm780-wpdbRMK4Mw_V/view?usp=drivesdk"
      },
      "an": {
        "status": "available",
        "label": "ms2001_2022T3_ET_AN.pdf",
        "url": "https://drive.google.com/file/d/1RSZ0zWkGkOhg0wBFMwe2t73BNsbcTH_5/view?usp=drivesdk"
      }
    }
  },
  {
    "id": "2022-Sep__MS2002",
    "termId": "2022-Sep",
    "year": 2022,
    "term": "Sep",
    "courseCode": "MS2002",
    "papers": {
      "q1": {
        "status": "available",
        "label": "ms2002_2022T3_Q1_NA.pdf",
        "url": "https://drive.google.com/file/d/1XKX33St-tc3mpTb6yen9ie9_H1X7vrhQ/view?usp=drivesdk"
      },
      "q2": {
        "status": "available",
        "label": "ms2002_2022T3_Q2_NA.pdf",
        "url": "https://drive.google.com/file/d/1s9TtLAErOCIM3XkkS7ZbtR_qM9rd7yB6/view?usp=drivesdk"
      },
      "fn": {
        "status": "available",
        "label": "ms2002_2022T3_ET_FN.pdf",
        "url": "https://drive.google.com/file/d/16mpl03RZYH0ja_TJ6lLnu4zezEBUpcNa/view?usp=drivesdk"
      },
      "an": {
        "status": "available",
        "label": "ms2002_2022T3_ET_AN.pdf",
        "url": "https://drive.google.com/file/d/1BzNBkn3-fwGihtBVGKjb_AfW_dTYxohR/view?usp=drivesdk"
      }
    }
  },
  {
    "id": "2022-Sep__SE2002",
    "termId": "2022-Sep",
    "year": 2022,
    "term": "Sep",
    "courseCode": "SE2002",
    "papers": {
      "q1": {
        "status": "no_exam",
        "label": "No Quiz 1"
      },
      "q2": {
        "status": "no_exam",
        "label": "No Quiz 2"
      },
      "fn": {
        "status": "available",
        "label": "se2002_2022T3_ET_FN.pdf",
        "url": "https://drive.google.com/file/d/1dHBpI8waLGN5bLqycnVbdiOYMSsL_hOa/view?usp=drivesdk"
      },
      "an": {
        "status": "available",
        "label": "se2002_2022T3_ET_AN.pdf",
        "url": "https://drive.google.com/file/d/1BGtJn75KWOYJPxSYC663Z4kQk0KMSGdf/view?usp=drivesdk"
      }
    }
  },
  {
    "id": "2022-Sep__DA2001",
    "termId": "2022-Sep",
    "year": 2022,
    "term": "Sep",
    "courseCode": "DA2001",
    "papers": {
      "q1": {
        "status": "not_applicable",
        "label": "Not offered"
      },
      "q2": {
        "status": "not_applicable",
        "label": "Not offered"
      },
      "fn": {
        "status": "not_applicable",
        "label": "Not offered"
      },
      "an": {
        "status": "not_applicable",
        "label": "Not offered"
      }
    }
  },
  {
    "id": "2022-Sep__CS2001",
    "termId": "2022-Sep",
    "year": 2022,
    "term": "Sep",
    "courseCode": "CS2001",
    "papers": {
      "q1": {
        "status": "available",
        "label": "cs2001_2022T3_Q1_NA.pdf",
        "url": "https://drive.google.com/file/d/1QOFDeg8fk6eA4vnV-povBpXOGvCvDCiz/view?usp=drivesdk"
      },
      "q2": {
        "status": "available",
        "label": "cs2001_2022T3_Q2_NA.pdf",
        "url": "https://drive.google.com/file/d/1QbvoE1M6ocHdw6SAF3m5UFLKLnB7VKFs/view?usp=drivesdk"
      },
      "fn": {
        "status": "available",
        "label": "cs2001_2022T3_ET_FN.pdf",
        "url": "https://drive.google.com/file/d/1nja_SUT4VVVR_H_ITDVu9HBFPz7xuemb/view?usp=drivesdk"
      },
      "an": {
        "status": "available",
        "label": "cs2001_2022T3_ET_AN.pdf",
        "url": "https://drive.google.com/file/d/1G8bnykm13OANXN7WziuF37QozQqjxA5H/view?usp=drivesdk"
      }
    }
  },
  {
    "id": "2022-Sep__CS2002",
    "termId": "2022-Sep",
    "year": 2022,
    "term": "Sep",
    "courseCode": "CS2002",
    "papers": {
      "q1": {
        "status": "available",
        "label": "cs2002_2022T3_Q1_NA.pdf",
        "url": "https://drive.google.com/file/d/1NY08a6ezw6BMUiCHhoIbgCAWYG2_xbtz/view?usp=drivesdk"
      },
      "q2": {
        "status": "available",
        "label": "cs2002_2022T3_Q2_NA.pdf",
        "url": "https://drive.google.com/file/d/1TVGTgIfIf7CqcJFhtVEUMQnVs7ir71lT/view?usp=drivesdk"
      },
      "fn": {
        "status": "available",
        "label": "cs2002_2022T3_ET_FN.pdf",
        "url": "https://drive.google.com/file/d/1XS28pwRI3DAR3eGl8BRUyqtX3K-y1aOv/view?usp=drivesdk"
      },
      "an": {
        "status": "available",
        "label": "cs2002_2022T3_ET_AN.pdf",
        "url": "https://drive.google.com/file/d/18Vwk-W3xoY29T7bfXHF5xmHLoRbrz8PN/view?usp=drivesdk"
      }
    }
  },
  {
    "id": "2022-Sep__CS2003",
    "termId": "2022-Sep",
    "year": 2022,
    "term": "Sep",
    "courseCode": "CS2003",
    "papers": {
      "q1": {
        "status": "available",
        "label": "cs2003_2022T3_Q1_NA.pdf",
        "url": "https://drive.google.com/file/d/11eAC9g9gox0ubS-_Oa8XnJqFM2Uuya8F/view?usp=drivesdk"
      },
      "q2": {
        "status": "available",
        "label": "cs2003_2022T3_Q2_NA.pdf",
        "url": "https://drive.google.com/file/d/15hTDV6ciI2O0aqdVad_VfeUxeogAkY0t/view?usp=drivesdk"
      },
      "fn": {
        "status": "available",
        "label": "cs2003_2022T3_ET_FN.pdf",
        "url": "https://drive.google.com/file/d/1cmf2Vtfoww8dC0LwUowPFiwylCc3Tmzf/view?usp=drivesdk"
      },
      "an": {
        "status": "available",
        "label": "cs2003_2022T3_ET_AN.pdf",
        "url": "https://drive.google.com/file/d/1mUYjL3POGYAe3b-FZSEcn3Od3x5p3osU/view?usp=drivesdk"
      }
    }
  },
  {
    "id": "2022-Sep__CS2005",
    "termId": "2022-Sep",
    "year": 2022,
    "term": "Sep",
    "courseCode": "CS2005",
    "papers": {
      "q1": {
        "status": "available",
        "label": "cs2005_2022T3_Q1_NA.pdf",
        "url": "https://drive.google.com/file/d/13ppqqYmhV3t1lxkyJnf3vt4STBJFfTxw/view?usp=drivesdk"
      },
      "q2": {
        "status": "available",
        "label": "cs2005_2022T3_Q2_NA.pdf",
        "url": "https://drive.google.com/file/d/1rHB91h2DzRWZ_nignvJG8wdcMZWr41mb/view?usp=drivesdk"
      },
      "fn": {
        "status": "available",
        "label": "cs2005_2022T3_ET_FN.pdf",
        "url": "https://drive.google.com/file/d/14tc3oYQb_RYYgkChmueAAT8cJiNDIP4a/view?usp=drivesdk"
      },
      "an": {
        "status": "available",
        "label": "cs2005_2022T3_ET_AN.pdf",
        "url": "https://drive.google.com/file/d/13bl5eWkMo8lKV0Ahl6R1m1JT_dLzrlxA/view?usp=drivesdk"
      }
    }
  },
  {
    "id": "2022-Sep__CS2006",
    "termId": "2022-Sep",
    "year": 2022,
    "term": "Sep",
    "courseCode": "CS2006",
    "papers": {
      "q1": {
        "status": "available",
        "label": "cs2006_2022T3_Q1_NA.pdf",
        "url": "https://drive.google.com/file/d/1tHYaYQVWHwBAKsWzRWooaXz73YPMKa1D/view?usp=drivesdk"
      },
      "q2": {
        "status": "available",
        "label": "cs2006_2022T3_Q2_NA.pdf",
        "url": "https://drive.google.com/file/d/1lz3y4NQkZCGdloKlgg7ljFFAVQ64Y-t9/view?usp=drivesdk"
      },
      "fn": {
        "status": "available",
        "label": "cs2006_2022T3_ET_FN.pdf",
        "url": "https://drive.google.com/file/d/1ASakrmfpUafCAUxLnLFJzkR0cUhNeq-x/view?usp=drivesdk"
      },
      "an": {
        "status": "available",
        "label": "cs2006_2022T3_ET_AN.pdf",
        "url": "https://drive.google.com/file/d/1PUMTHDG-Wjs2e9besqrVPMiGHm1VDV6l/view?usp=drivesdk"
      }
    }
  },
  {
    "id": "2022-Sep__SE2001",
    "termId": "2022-Sep",
    "year": 2022,
    "term": "Sep",
    "courseCode": "SE2001",
    "papers": {
      "q1": {
        "status": "available",
        "label": "se2001_2022T3_Q1_NA.pdf",
        "url": "https://drive.google.com/file/d/1NN9PATOdYEVsikiXpN69SxX5Y2HQiLU5/view?usp=drivesdk"
      },
      "q2": {
        "status": "available",
        "label": "se2001_2022T3_Q2_NA.pdf",
        "url": "https://drive.google.com/file/d/1pEItcwy_8EivyOK2eOF-rDj82vNb0JI1/view?usp=drivesdk"
      },
      "fn": {
        "status": "available",
        "label": "se2001_2022T3_ET_FN.pdf",
        "url": "https://drive.google.com/file/d/1DEDGDGsZZsDI4ar5tcXj0efY6IRbMvGC/view?usp=drivesdk"
      },
      "an": {
        "status": "available",
        "label": "se2001_2022T3_ET_AN.pdf",
        "url": "https://drive.google.com/file/d/1cZXSVUwusfMHKEo8inYsmRsykd6Es0zM/view?usp=drivesdk"
      }
    }
  },
  {
    "id": "2022-May__CS2004",
    "termId": "2022-May",
    "year": 2022,
    "term": "May",
    "courseCode": "CS2004",
    "papers": {
      "q1": {
        "status": "available",
        "label": "cs2004_2022T2_Q1_NA.pdf",
        "url": "https://drive.google.com/file/d/1YcyTlGqQSbC5mcpWxP8DGZYmQMbeaYmY/view?usp=drivesdk"
      },
      "q2": {
        "status": "available",
        "label": "cs2004_2022T2_Q2_NA.pdf",
        "url": "https://drive.google.com/file/d/1R6kXYt4Yw5afIL000AS8DaCBkCA4Pb_G/view?usp=drivesdk"
      },
      "fn": {
        "status": "available",
        "label": "cs2004_2022T2_ET_FN.pdf",
        "url": "https://drive.google.com/file/d/169yN_QcH4Kam76LndKALvrbaAmjVzeYc/view?usp=drivesdk"
      },
      "an": {
        "status": "no_exam",
        "label": "No AN Session"
      }
    }
  },
  {
    "id": "2022-May__CS2007",
    "termId": "2022-May",
    "year": 2022,
    "term": "May",
    "courseCode": "CS2007",
    "papers": {
      "q1": {
        "status": "available",
        "label": "cs2007_2022T2_Q1_NA.pdf",
        "url": "https://drive.google.com/file/d/1opRDXErG2u4gIOjmxVwpYHjJ6QPTb1fq/view?usp=drivesdk"
      },
      "q2": {
        "status": "available",
        "label": "cs2007_2022T2_Q2_NA.pdf",
        "url": "https://drive.google.com/file/d/1tJGC--ahlWJZhS8UXl8c-3G_-X5xuV83/view?usp=drivesdk"
      },
      "fn": {
        "status": "available",
        "label": "cs2007_2022T2_ET_FN.pdf",
        "url": "https://drive.google.com/file/d/1xoQDpZGUQFmVfkeEw9qfWJqf7GzwTcjg/view?usp=drivesdk"
      },
      "an": {
        "status": "available",
        "label": "cs2007_2022T2_ET_AN.pdf",
        "url": "https://drive.google.com/file/d/1BWNA6q-v6skp_T49bmZQTeHHnM1KwMJR/view?usp=drivesdk"
      }
    }
  },
  {
    "id": "2022-May__CS2008",
    "termId": "2022-May",
    "year": 2022,
    "term": "May",
    "courseCode": "CS2008",
    "papers": {
      "q1": {
        "status": "available",
        "label": "cs2008_2022T2_Q1_NA.pdf",
        "url": "https://drive.google.com/file/d/1O60DeD9bWLCo6-cOtbquPGrGicmYQGY1/view?usp=drivesdk"
      },
      "q2": {
        "status": "available",
        "label": "cs2008_2022T2_Q2_NA.pdf",
        "url": "https://drive.google.com/file/d/1fKN94aCvndvz7gerMxbvuLi4gxICovsQ/view?usp=drivesdk"
      },
      "fn": {
        "status": "available",
        "label": "cs2008_2022T2_ET_FN.pdf",
        "url": "https://drive.google.com/file/d/12TWAbA4zyjdl0eqQ7oKVsVCKu8_5I9fh/view?usp=drivesdk"
      },
      "an": {
        "status": "no_exam",
        "label": "No AN Session"
      }
    }
  },
  {
    "id": "2022-May__MS2001",
    "termId": "2022-May",
    "year": 2022,
    "term": "May",
    "courseCode": "MS2001",
    "papers": {
      "q1": {
        "status": "available",
        "label": "ms2001_2022T2_Q1_NA.pdf",
        "url": "https://drive.google.com/file/d/1xH8OpYW9f-UaKqLsH7hrD0aJa5T4l6RH/view?usp=drivesdk"
      },
      "q2": {
        "status": "available",
        "label": "ms2001_2022T2_Q2_NA.pdf",
        "url": "https://drive.google.com/file/d/1-OI7upGWlFssIacJJxmzFt0LRw4AIXyv/view?usp=drivesdk"
      },
      "fn": {
        "status": "available",
        "label": "ms2001_2022T2_ET_FN.pdf",
        "url": "https://drive.google.com/file/d/1GSs9O4J7CXNbtqdzijgeOUAVcbkCGsTT/view?usp=drivesdk"
      },
      "an": {
        "status": "available",
        "label": "ms2001_2022T2_ET_AN.pdf",
        "url": "https://drive.google.com/file/d/1kgYWgqi1Z2lLaFI4H2dPwvKMWcienjZ-/view?usp=drivesdk"
      }
    }
  },
  {
    "id": "2022-May__MS2002",
    "termId": "2022-May",
    "year": 2022,
    "term": "May",
    "courseCode": "MS2002",
    "papers": {
      "q1": {
        "status": "available",
        "label": "ms2002_2022T2_Q1_NA.pdf",
        "url": "https://drive.google.com/file/d/1GExZ_rAoaIHJfW7c7-YqtI2IDG2gQeWa/view?usp=drivesdk"
      },
      "q2": {
        "status": "available",
        "label": "ms2002_2022T2_Q2_NA.pdf",
        "url": "https://drive.google.com/file/d/1K_CPYkGYa3n0HcTGrMzN2aonm7zd7uV2/view?usp=drivesdk"
      },
      "fn": {
        "status": "available",
        "label": "ms2002_2022T2_ET_FN.pdf",
        "url": "https://drive.google.com/file/d/1_SPCOI_xglL0tI0teDkgGCeKV2a9th2N/view?usp=drivesdk"
      },
      "an": {
        "status": "available",
        "label": "ms2002_2022T2_ET_AN.pdf",
        "url": "https://drive.google.com/file/d/1LydYrSIopfqinekyKihYcVAQYPcrZELj/view?usp=drivesdk"
      }
    }
  },
  {
    "id": "2022-May__SE2002",
    "termId": "2022-May",
    "year": 2022,
    "term": "May",
    "courseCode": "SE2002",
    "papers": {
      "q1": {
        "status": "no_exam",
        "label": "No Quiz 1"
      },
      "q2": {
        "status": "no_exam",
        "label": "No Quiz 2"
      },
      "fn": {
        "status": "available",
        "label": "se2002_2022T2_ET_FN.pdf",
        "url": "https://drive.google.com/file/d/1JhbUnQ22eWvNJsFcW0F17eOyKIrZ0EkX/view?usp=drivesdk"
      },
      "an": {
        "status": "available",
        "label": "se2002_2022T2_ET_AN.pdf",
        "url": "https://drive.google.com/file/d/16yMAiYtcbe5AshFO1SawG1wowGaSYIsU/view?usp=drivesdk"
      }
    }
  },
  {
    "id": "2022-May__DA2001",
    "termId": "2022-May",
    "year": 2022,
    "term": "May",
    "courseCode": "DA2001",
    "papers": {
      "q1": {
        "status": "not_applicable",
        "label": "Not offered"
      },
      "q2": {
        "status": "not_applicable",
        "label": "Not offered"
      },
      "fn": {
        "status": "not_applicable",
        "label": "Not offered"
      },
      "an": {
        "status": "not_applicable",
        "label": "Not offered"
      }
    }
  },
  {
    "id": "2022-May__CS2001",
    "termId": "2022-May",
    "year": 2022,
    "term": "May",
    "courseCode": "CS2001",
    "papers": {
      "q1": {
        "status": "available",
        "label": "cs2001_2022T2_Q1_NA.pdf",
        "url": "https://drive.google.com/file/d/1VfhTLT63KNbBv61MhZk32bhE-hi8KNnh/view?usp=drivesdk"
      },
      "q2": {
        "status": "available",
        "label": "cs2001_2022T2_Q2_NA.pdf",
        "url": "https://drive.google.com/file/d/1fRQ2YOFvbD96djJZUIXVg3N1Sybg2_bf/view?usp=drivesdk"
      },
      "fn": {
        "status": "available",
        "label": "cs2001_2022T2_ET_FN.pdf",
        "url": "https://drive.google.com/file/d/1yyIPgvhpyWeqLsawqCaz_z8NSBbxAfyY/view?usp=drivesdk"
      },
      "an": {
        "status": "available",
        "label": "cs2001_2022T2_ET_AN.pdf",
        "url": "https://drive.google.com/file/d/1NeiAJNuenIM09_XZH9lOclxRHPrDncMi/view?usp=drivesdk"
      }
    }
  },
  {
    "id": "2022-May__CS2002",
    "termId": "2022-May",
    "year": 2022,
    "term": "May",
    "courseCode": "CS2002",
    "papers": {
      "q1": {
        "status": "available",
        "label": "cs2002_2022T2_Q1_NA.pdf",
        "url": "https://drive.google.com/file/d/1f-YxVLKfBytbd_5Bj1bnxiwV4-POePIq/view?usp=drivesdk"
      },
      "q2": {
        "status": "available",
        "label": "cs2002_2022T2_Q2_NA.pdf",
        "url": "https://drive.google.com/file/d/1INqlf-zgbwgdQ9ZbOVVT0guzYVayDyGo/view?usp=drivesdk"
      },
      "fn": {
        "status": "available",
        "label": "cs2002_2022T2_ET_FN.pdf",
        "url": "https://drive.google.com/file/d/1AyEXDfr1x3YVNt5iNeLFKTGZ6LfZ9ve9/view?usp=drivesdk"
      },
      "an": {
        "status": "available",
        "label": "cs2002_2022T2_ET_AN.pdf",
        "url": "https://drive.google.com/file/d/1JeMkRDPJ6Wy8XNTznLbmedRBH1rI2a3k/view?usp=drivesdk"
      }
    }
  },
  {
    "id": "2022-May__CS2003",
    "termId": "2022-May",
    "year": 2022,
    "term": "May",
    "courseCode": "CS2003",
    "papers": {
      "q1": {
        "status": "available",
        "label": "cs2003_2022T2_Q1_NA.pdf",
        "url": "https://drive.google.com/file/d/1H3UggboaPtG1h7cmMfjYUt-vucqQNJML/view?usp=drivesdk"
      },
      "q2": {
        "status": "available",
        "label": "cs2003_2022T2_Q2_NA.pdf",
        "url": "https://drive.google.com/file/d/1IVg5AthLwBVPdteMFoVDg5kBp7TCtcmx/view?usp=drivesdk"
      },
      "fn": {
        "status": "no_exam",
        "label": "No FN Session"
      },
      "an": {
        "status": "available",
        "label": "cs2003_2022T2_ET_AN.pdf",
        "url": "https://drive.google.com/file/d/1p7AF5bOCBJXMO1YAKrJIW9ikQ3hC01tu/view?usp=drivesdk"
      }
    }
  },
  {
    "id": "2022-May__CS2005",
    "termId": "2022-May",
    "year": 2022,
    "term": "May",
    "courseCode": "CS2005",
    "papers": {
      "q1": {
        "status": "available",
        "label": "cs2005_2022T2_Q1_NA.pdf",
        "url": "https://drive.google.com/file/d/1swaIfOhxkSejWAzpkM_6ygACy1ZgdPTe/view?usp=drivesdk"
      },
      "q2": {
        "status": "available",
        "label": "cs2005_2022T2_Q2_NA.pdf",
        "url": "https://drive.google.com/file/d/1xwHnWFvpxMAw-Zltzi55UcCjWX9BdfHY/view?usp=drivesdk"
      },
      "fn": {
        "status": "available",
        "label": "cs2005_2022T2_ET_FN.pdf",
        "url": "https://drive.google.com/file/d/1xLqINWFzCzuUkQoqaZQ6K5YoFbgPcoBz/view?usp=drivesdk"
      },
      "an": {
        "status": "available",
        "label": "cs2005_2022T2_ET_AN.pdf",
        "url": "https://drive.google.com/file/d/1SeQ__tgX8pCl2oYt--1ugaMb8p8KaNcw/view?usp=drivesdk"
      }
    }
  },
  {
    "id": "2022-May__CS2006",
    "termId": "2022-May",
    "year": 2022,
    "term": "May",
    "courseCode": "CS2006",
    "papers": {
      "q1": {
        "status": "available",
        "label": "cs2006_2022T2_Q1_NA.pdf",
        "url": "https://drive.google.com/file/d/10lK0w-3wof7Orj4w25GaFi8d3c0sGtMv/view?usp=drivesdk"
      },
      "q2": {
        "status": "available",
        "label": "cs2006_2022T2_Q2_NA.pdf",
        "url": "https://drive.google.com/file/d/1cQlEzUZ3Rdy8vgNsA84GmzQ21TJAdX5s/view?usp=drivesdk"
      },
      "fn": {
        "status": "no_exam",
        "label": "No FN Session"
      },
      "an": {
        "status": "available",
        "label": "cs2006_2022T2_ET_AN.pdf",
        "url": "https://drive.google.com/file/d/1f5IuSz5AQUAAgVNptkhQEfCd9dan7KZY/view?usp=drivesdk"
      }
    }
  },
  {
    "id": "2022-May__SE2001",
    "termId": "2022-May",
    "year": 2022,
    "term": "May",
    "courseCode": "SE2001",
    "papers": {
      "q1": {
        "status": "available",
        "label": "se2001_2022T2_Q1_NA.pdf",
        "url": "https://drive.google.com/file/d/1eFWQCwFxnQUcOW9kanr0zmT_1sMEEN3q/view?usp=drivesdk"
      },
      "q2": {
        "status": "available",
        "label": "se2001_2022T2_Q2_NA.pdf",
        "url": "https://drive.google.com/file/d/10_RU3hvZ-9GliIr79G7dIzWbCd46ihO0/view?usp=drivesdk"
      },
      "fn": {
        "status": "available",
        "label": "se2001_2022T2_ET_FN.pdf",
        "url": "https://drive.google.com/file/d/1AKGyPKqj51-usfG_MjuohOfuknQvQwp9/view?usp=drivesdk"
      },
      "an": {
        "status": "available",
        "label": "se2001_2022T2_ET_AN.pdf",
        "url": "https://drive.google.com/file/d/14gOiILhj_pRRaxwzNwcc4ikhTbuR8Cva/view?usp=drivesdk"
      }
    }
  },
  {
    "id": "2022-Jan__CS2004",
    "termId": "2022-Jan",
    "year": 2022,
    "term": "Jan",
    "courseCode": "CS2004",
    "papers": {
      "q1": {
        "status": "available",
        "label": "cs2004_2022T1_Q1_NA.pdf",
        "url": "https://drive.google.com/file/d/1DpDqYQVNRDjC8LGMaAekoSwujeaNf38K/view?usp=drivesdk"
      },
      "q2": {
        "status": "available",
        "label": "cs2004_2022T1_Q2_NA.pdf",
        "url": "https://drive.google.com/file/d/19DJjgJhp2sSU7nG3a_H-auQHKYLR825i/view?usp=drivesdk"
      },
      "fn": {
        "status": "no_exam",
        "label": "No FN Session"
      },
      "an": {
        "status": "available",
        "label": "cs2004_2022T1_ET_AN.pdf",
        "url": "https://drive.google.com/file/d/1EpmdsCpW6k_EEcpUiHAwXjuPBcePwQeo/view?usp=drivesdk"
      }
    }
  },
  {
    "id": "2022-Jan__CS2007",
    "termId": "2022-Jan",
    "year": 2022,
    "term": "Jan",
    "courseCode": "CS2007",
    "papers": {
      "q1": {
        "status": "available",
        "label": "cs2007_2022T1_Q1_NA.pdf",
        "url": "https://drive.google.com/file/d/1rVKU-G8WdBwWEtGNq1OK_aYbZGtuPg2Y/view?usp=drivesdk"
      },
      "q2": {
        "status": "available",
        "label": "cs2007_2022T1_Q2_NA.pdf",
        "url": "https://drive.google.com/file/d/1rzDMzDSzaV0CiBRUlFk5U47aUrTNBBca/view?usp=drivesdk"
      },
      "fn": {
        "status": "no_exam",
        "label": "No FN Session"
      },
      "an": {
        "status": "available",
        "label": "cs2007_2022T1_ET_AN.pdf",
        "url": "https://drive.google.com/file/d/1l-79s2XxLmzdjupEHPyK8RYm0DSWEVe2/view?usp=drivesdk"
      }
    }
  },
  {
    "id": "2022-Jan__CS2008",
    "termId": "2022-Jan",
    "year": 2022,
    "term": "Jan",
    "courseCode": "CS2008",
    "papers": {
      "q1": {
        "status": "available",
        "label": "cs2008_2022T1_Q1_NA.pdf",
        "url": "https://drive.google.com/file/d/1qS-inmPkwczaJglqJ4r_tbtdN4VJVYpO/view?usp=drivesdk"
      },
      "q2": {
        "status": "available",
        "label": "cs2008_2022T1_Q2_NA.pdf",
        "url": "https://drive.google.com/file/d/1HSOu3rEx88Z6OSlS5VmNU9l-y6FnCcRO/view?usp=drivesdk"
      },
      "fn": {
        "status": "available",
        "label": "cs2008_2022T1_ET_FN.pdf",
        "url": "https://drive.google.com/file/d/1dC1ISzf23zTavwgj7OnPKNBWMEkyxzs0/view?usp=drivesdk"
      },
      "an": {
        "status": "no_exam",
        "label": "No AN Session"
      }
    }
  },
  {
    "id": "2022-Jan__MS2001",
    "termId": "2022-Jan",
    "year": 2022,
    "term": "Jan",
    "courseCode": "MS2001",
    "papers": {
      "q1": {
        "status": "available",
        "label": "ms2001_2022T1_Q1_NA.pdf",
        "url": "https://drive.google.com/file/d/1CnXjWiF8DhA4kDi0sOLPmUNbUjSuxb89/view?usp=drivesdk"
      },
      "q2": {
        "status": "available",
        "label": "ms2001_2022T1_Q2_NA.pdf",
        "url": "https://drive.google.com/file/d/1Fkh-r6QXP1qWVxz1UE_DE4E0FN3OOmF-/view?usp=drivesdk"
      },
      "fn": {
        "status": "available",
        "label": "ms2001_2022T1_ET_FN.pdf",
        "url": "https://drive.google.com/file/d/16QzmMSTXM7ehoJRGECgVF0KeuhI3uh7F/view?usp=drivesdk"
      },
      "an": {
        "status": "available",
        "label": "ms2001_2022T1_ET_AN.pdf",
        "url": "https://drive.google.com/file/d/16JU8N-G_Obq6GGN3LkfJRi5FAUmpJ4Wj/view?usp=drivesdk"
      }
    }
  },
  {
    "id": "2022-Jan__MS2002",
    "termId": "2022-Jan",
    "year": 2022,
    "term": "Jan",
    "courseCode": "MS2002",
    "papers": {
      "q1": {
        "status": "available",
        "label": "ms2002_2022T1_Q1_NA.pdf",
        "url": "https://drive.google.com/file/d/1XVCDfPu3MHLpLL6XGfRkIUEVIVWblSzZ/view?usp=drivesdk"
      },
      "q2": {
        "status": "available",
        "label": "ms2002_2022T1_Q2_NA.pdf",
        "url": "https://drive.google.com/file/d/1reMsme39YxlEpEWXXUCN8eaJFhe4GjKw/view?usp=drivesdk"
      },
      "fn": {
        "status": "available",
        "label": "ms2002_2022T1_ET_FN.pdf",
        "url": "https://drive.google.com/file/d/1ZKfxrveWmcweKpvqOECBTzJOfdx4aTND/view?usp=drivesdk"
      },
      "an": {
        "status": "available",
        "label": "ms2002_2022T1_ET_AN.pdf",
        "url": "https://drive.google.com/file/d/1KJ0fXwK9zSq1ECq_K48xgjilRO7iSo4g/view?usp=drivesdk"
      }
    }
  },
  {
    "id": "2022-Jan__SE2002",
    "termId": "2022-Jan",
    "year": 2022,
    "term": "Jan",
    "courseCode": "SE2002",
    "papers": {
      "q1": {
        "status": "no_exam",
        "label": "No Quiz 1"
      },
      "q2": {
        "status": "no_exam",
        "label": "No Quiz 2"
      },
      "fn": {
        "status": "available",
        "label": "se2002_2022T1_ET_FN.pdf",
        "url": "https://drive.google.com/file/d/1JUDN8DRxCTioIOC9K2dXUya6v3EgJ-6a/view?usp=drivesdk"
      },
      "an": {
        "status": "available",
        "label": "se2002_2022T1_ET_AN.pdf",
        "url": "https://drive.google.com/file/d/1zsJJGwyECzoYfX0j1yi4pPIm97Ju0vh_/view?usp=drivesdk"
      }
    }
  },
  {
    "id": "2022-Jan__DA2001",
    "termId": "2022-Jan",
    "year": 2022,
    "term": "Jan",
    "courseCode": "DA2001",
    "papers": {
      "q1": {
        "status": "not_applicable",
        "label": "Not offered"
      },
      "q2": {
        "status": "not_applicable",
        "label": "Not offered"
      },
      "fn": {
        "status": "not_applicable",
        "label": "Not offered"
      },
      "an": {
        "status": "not_applicable",
        "label": "Not offered"
      }
    }
  },
  {
    "id": "2022-Jan__CS2001",
    "termId": "2022-Jan",
    "year": 2022,
    "term": "Jan",
    "courseCode": "CS2001",
    "papers": {
      "q1": {
        "status": "available",
        "label": "cs2001_2022T1_Q1_NA.pdf",
        "url": "https://drive.google.com/file/d/116MHHAzKqnC6OF9-GmbdRGYw6m2wkzWp/view?usp=drivesdk"
      },
      "q2": {
        "status": "available",
        "label": "cs2001_2022T1_Q2_NA.pdf",
        "url": "https://drive.google.com/file/d/1rT5csHE2AZOWeInbwtu_Vk3Lko2hQA7Z/view?usp=drivesdk"
      },
      "fn": {
        "status": "available",
        "label": "cs2001_2022T1_ET_FN.pdf",
        "url": "https://drive.google.com/file/d/1z9-39w4EiyTvrvtrXppO4cRBcUsajDLb/view?usp=drivesdk"
      },
      "an": {
        "status": "available",
        "label": "cs2001_2022T1_ET_AN.pdf",
        "url": "https://drive.google.com/file/d/1Bwprq8zDHBWOVg2xe2R1QlmiE2jveg5W/view?usp=drivesdk"
      }
    }
  },
  {
    "id": "2022-Jan__CS2002",
    "termId": "2022-Jan",
    "year": 2022,
    "term": "Jan",
    "courseCode": "CS2002",
    "papers": {
      "q1": {
        "status": "available",
        "label": "cs2002_2022T1_Q1_NA.pdf",
        "url": "https://drive.google.com/file/d/1pmZRvKoZDU09urR1g7bvKmyZnEmlucox/view?usp=drivesdk"
      },
      "q2": {
        "status": "available",
        "label": "cs2002_2022T1_Q2_NA.pdf",
        "url": "https://drive.google.com/file/d/1SLPRUgmqq-8qyBCE07L-iqBE6UDFIQ5T/view?usp=drivesdk"
      },
      "fn": {
        "status": "available",
        "label": "cs2002_2022T1_ET_FN.pdf",
        "url": "https://drive.google.com/file/d/1oEJ7edKNy-AB016vTtYzW0cTIZSe1eED/view?usp=drivesdk"
      },
      "an": {
        "status": "available",
        "label": "cs2002_2022T1_ET_AN.pdf",
        "url": "https://drive.google.com/file/d/1lo3oPgF8QLoEs-t9FThKJzf4ErNs_O6q/view?usp=drivesdk"
      }
    }
  },
  {
    "id": "2022-Jan__CS2003",
    "termId": "2022-Jan",
    "year": 2022,
    "term": "Jan",
    "courseCode": "CS2003",
    "papers": {
      "q1": {
        "status": "available",
        "label": "cs2003_2022T1_Q1_NA.pdf",
        "url": "https://drive.google.com/file/d/1UJiCjwz0Dxs3SgRb1Dh6bBIYiSbDl1Hn/view?usp=drivesdk"
      },
      "q2": {
        "status": "available",
        "label": "cs2003_2022T1_Q2_NA.pdf",
        "url": "https://drive.google.com/file/d/1rX7FxBbPZBulzpl0xrKXIfbD7jMaTy8r/view?usp=drivesdk"
      },
      "fn": {
        "status": "available",
        "label": "cs2003_2022T1_ET_FN.pdf",
        "url": "https://drive.google.com/file/d/1aorbLvPXddMYjjxXrSYz4Qd7C4cmYQ-4/view?usp=drivesdk"
      },
      "an": {
        "status": "no_exam",
        "label": "No AN Session"
      }
    }
  },
  {
    "id": "2022-Jan__CS2005",
    "termId": "2022-Jan",
    "year": 2022,
    "term": "Jan",
    "courseCode": "CS2005",
    "papers": {
      "q1": {
        "status": "available",
        "label": "cs2005_2022T1_Q1_NA.pdf",
        "url": "https://drive.google.com/file/d/1RlbIZoTYcYK55jpn7yW5-JjNYV_xReF0/view?usp=drivesdk"
      },
      "q2": {
        "status": "available",
        "label": "cs2005_2022T1_Q2_NA.pdf",
        "url": "https://drive.google.com/file/d/1Qh1mXmXz2gI17MVRajkoi64vEC-dWUWj/view?usp=drivesdk"
      },
      "fn": {
        "status": "available",
        "label": "cs2005_2022T1_ET_FN.pdf",
        "url": "https://drive.google.com/file/d/1sfML4bQe_wYhgzvCEvPdKi-s5Sb5kGZa/view?usp=drivesdk"
      },
      "an": {
        "status": "available",
        "label": "cs2005_2022T1_ET_AN.pdf",
        "url": "https://drive.google.com/file/d/1rsOOozsSpuAbM2Zrn_plRIKtYjmRWaXI/view?usp=drivesdk"
      }
    }
  },
  {
    "id": "2022-Jan__CS2006",
    "termId": "2022-Jan",
    "year": 2022,
    "term": "Jan",
    "courseCode": "CS2006",
    "papers": {
      "q1": {
        "status": "available",
        "label": "cs2006_2022T1_Q1_NA.pdf",
        "url": "https://drive.google.com/file/d/1xJNKEj7I2xlU9BA-G5NcT2hBNU3ILbts/view?usp=drivesdk"
      },
      "q2": {
        "status": "available",
        "label": "cs2006_2022T1_Q2_NA.pdf",
        "url": "https://drive.google.com/file/d/1_oG4f5pi_QDlZnG-5LEVr_Pmdvi-oHYn/view?usp=drivesdk"
      },
      "fn": {
        "status": "available",
        "label": "cs2006_2022T1_ET_FN.pdf",
        "url": "https://drive.google.com/file/d/1S-icSnpi8oTK9vYOmOv9C5lKRnQBkziH/view?usp=drivesdk"
      },
      "an": {
        "status": "no_exam",
        "label": "No AN Session"
      }
    }
  },
  {
    "id": "2022-Jan__SE2001",
    "termId": "2022-Jan",
    "year": 2022,
    "term": "Jan",
    "courseCode": "SE2001",
    "papers": {
      "q1": {
        "status": "available",
        "label": "se2001_2022T1_Q1_NA.pdf",
        "url": "https://drive.google.com/file/d/1lSxZNcX1MEIEhW3CIQtXbmn52e1DyVFP/view?usp=drivesdk"
      },
      "q2": {
        "status": "available",
        "label": "se2001_2022T1_Q2_NA.pdf",
        "url": "https://drive.google.com/file/d/1XQ_VzrXdnrtPD8cmepjSokqYmMt60Cxe/view?usp=drivesdk"
      },
      "fn": {
        "status": "available",
        "label": "se2001_2022T1_ET_FN.pdf",
        "url": "https://drive.google.com/file/d/1ZxQXaDacCBT5Jiqm_a5bXq9w_M-2BEZo/view?usp=drivesdk"
      },
      "an": {
        "status": "available",
        "label": "se2001_2022T1_ET_AN.pdf",
        "url": "https://drive.google.com/file/d/1FUEkxfrKbJq-HjSzDYFkb_K16NlEklnv/view?usp=drivesdk"
      }
    }
  },
  {
    "id": "2021-Sep__CS2004",
    "termId": "2021-Sep",
    "year": 2021,
    "term": "Sep",
    "courseCode": "CS2004",
    "papers": {
      "q1": {
        "status": "available",
        "label": "cs2004_2021T3_Q1_NA.pdf",
        "url": "https://drive.google.com/file/d/1XtUcOGbsPB6n4o3RXeZaFwo_4mHnxGzu/view?usp=drivesdk"
      },
      "q2": {
        "status": "available",
        "label": "cs2004_2021T3_Q2_NA.pdf",
        "url": "https://drive.google.com/file/d/107xxf-zGs4etNyyO314TbehbbMGJtwOd/view?usp=drivesdk"
      },
      "q3": {
        "status": "available",
        "label": "cs2004_2021T3_Q3_NA.pdf",
        "url": "https://drive.google.com/file/d/1kaQtD9QsoOZkMZF8-GESyTbu6EN3PZYe/view?usp=drivesdk"
      },
      "fn": {
        "status": "available",
        "label": "cs2004_2021T3_ET_NA.pdf",
        "url": "https://drive.google.com/file/d/1rcveRuSzHYflJS_gG-JECONEJk6dscag/view?usp=drivesdk"
      },
      "an": {
        "status": "available",
        "label": "cs2004_2021T3_ET_NA.pdf",
        "url": "https://drive.google.com/file/d/1rcveRuSzHYflJS_gG-JECONEJk6dscag/view?usp=drivesdk"
      }
    }
  },
  {
    "id": "2021-Sep__CS2007",
    "termId": "2021-Sep",
    "year": 2021,
    "term": "Sep",
    "courseCode": "CS2007",
    "papers": {
      "q1": {
        "status": "not_applicable",
        "label": "Not offered"
      },
      "q2": {
        "status": "not_applicable",
        "label": "Not offered"
      },
      "q3": {
        "status": "not_applicable",
        "label": "Not offered"
      },
      "fn": {
        "status": "not_applicable",
        "label": "Not offered"
      },
      "an": {
        "status": "not_applicable",
        "label": "Not offered"
      }
    }
  },
  {
    "id": "2021-Sep__CS2008",
    "termId": "2021-Sep",
    "year": 2021,
    "term": "Sep",
    "courseCode": "CS2008",
    "papers": {
      "q1": {
        "status": "not_applicable",
        "label": "Not offered"
      },
      "q2": {
        "status": "not_applicable",
        "label": "Not offered"
      },
      "q3": {
        "status": "not_applicable",
        "label": "Not offered"
      },
      "fn": {
        "status": "not_applicable",
        "label": "Not offered"
      },
      "an": {
        "status": "not_applicable",
        "label": "Not offered"
      }
    }
  },
  {
    "id": "2021-Sep__MS2001",
    "termId": "2021-Sep",
    "year": 2021,
    "term": "Sep",
    "courseCode": "MS2001",
    "papers": {
      "q1": {
        "status": "available",
        "label": "ms2001_2021T3_Q1_NA.pdf",
        "url": "https://drive.google.com/file/d/1bTvdiu9c-bQeCW_XEqj7mBu2nakibaaq/view?usp=drivesdk"
      },
      "q2": {
        "status": "available",
        "label": "ms2001_2021T3_Q2_NA.pdf",
        "url": "https://drive.google.com/file/d/1PiOvWrELbTY0BzNTXBTtY5KNKtLnG7G8/view?usp=drivesdk"
      },
      "q3": {
        "status": "no_exam",
        "label": "No Quiz 3"
      },
      "fn": {
        "status": "available",
        "label": "ms2001_2021T3_ET_NA.pdf",
        "url": "https://drive.google.com/file/d/1q48k1oG1xvNMTwu68784xOQLXkyqhZOe/view?usp=drivesdk"
      },
      "an": {
        "status": "available",
        "label": "ms2001_2021T3_ET_NA.pdf",
        "url": "https://drive.google.com/file/d/1q48k1oG1xvNMTwu68784xOQLXkyqhZOe/view?usp=drivesdk"
      }
    }
  },
  {
    "id": "2021-Sep__MS2002",
    "termId": "2021-Sep",
    "year": 2021,
    "term": "Sep",
    "courseCode": "MS2002",
    "papers": {
      "q1": {
        "status": "not_applicable",
        "label": "Not offered"
      },
      "q2": {
        "status": "not_applicable",
        "label": "Not offered"
      },
      "q3": {
        "status": "not_applicable",
        "label": "Not offered"
      },
      "fn": {
        "status": "not_applicable",
        "label": "Not offered"
      },
      "an": {
        "status": "not_applicable",
        "label": "Not offered"
      }
    }
  },
  {
    "id": "2021-Sep__SE2002",
    "termId": "2021-Sep",
    "year": 2021,
    "term": "Sep",
    "courseCode": "SE2002",
    "papers": {
      "q1": {
        "status": "not_applicable",
        "label": "Not offered"
      },
      "q2": {
        "status": "not_applicable",
        "label": "Not offered"
      },
      "q3": {
        "status": "not_applicable",
        "label": "Not offered"
      },
      "fn": {
        "status": "not_applicable",
        "label": "Not offered"
      },
      "an": {
        "status": "not_applicable",
        "label": "Not offered"
      }
    }
  },
  {
    "id": "2021-Sep__DA2001",
    "termId": "2021-Sep",
    "year": 2021,
    "term": "Sep",
    "courseCode": "DA2001",
    "papers": {
      "q1": {
        "status": "not_applicable",
        "label": "Not offered"
      },
      "q2": {
        "status": "not_applicable",
        "label": "Not offered"
      },
      "q3": {
        "status": "not_applicable",
        "label": "Not offered"
      },
      "fn": {
        "status": "not_applicable",
        "label": "Not offered"
      },
      "an": {
        "status": "not_applicable",
        "label": "Not offered"
      }
    }
  },
  {
    "id": "2021-Sep__CS2001",
    "termId": "2021-Sep",
    "year": 2021,
    "term": "Sep",
    "courseCode": "CS2001",
    "papers": {
      "q1": {
        "status": "available",
        "label": "cs2001_2021T3_Q1_NA.pdf",
        "url": "https://drive.google.com/file/d/174g3uXh-Lio154ibrGZOP6e5BSHkZ60T/view?usp=drivesdk"
      },
      "q2": {
        "status": "available",
        "label": "cs2001_2021T3_Q2_NA.pdf",
        "url": "https://drive.google.com/file/d/1wwF7RKgrIb1me6_k2FLSGvH00twxLB9B/view?usp=drivesdk"
      },
      "q3": {
        "status": "available",
        "label": "cs2001_2021T3_Q3_NA.pdf",
        "url": "https://drive.google.com/file/d/1Zc9BfhrwgD5o6ZwmNEx0q61EPgXTykX-/view?usp=drivesdk"
      },
      "fn": {
        "status": "available",
        "label": "cs2001_2021T3_ET_NA.pdf",
        "url": "https://drive.google.com/file/d/1qxWiHVv3dUH5xemZcQYe5mKdF3tx8Kmp/view?usp=drivesdk"
      },
      "an": {
        "status": "available",
        "label": "cs2001_2021T3_ET_NA.pdf",
        "url": "https://drive.google.com/file/d/1qxWiHVv3dUH5xemZcQYe5mKdF3tx8Kmp/view?usp=drivesdk"
      }
    }
  },
  {
    "id": "2021-Sep__CS2002",
    "termId": "2021-Sep",
    "year": 2021,
    "term": "Sep",
    "courseCode": "CS2002",
    "papers": {
      "q1": {
        "status": "available",
        "label": "cs2002_2021T3_Q1_NA.pdf",
        "url": "https://drive.google.com/file/d/1VSZuwUmQD-VpjVDGnvPKxqXg0CovU62g/view?usp=drivesdk"
      },
      "q2": {
        "status": "available",
        "label": "cs2002_2021T3_Q2_NA.pdf",
        "url": "https://drive.google.com/file/d/1noRSzJx_KivdW4gCqOenCLWDDsed9cwA/view?usp=drivesdk"
      },
      "q3": {
        "status": "available",
        "label": "cs2002_2021T3_Q3_NA.pdf",
        "url": "https://drive.google.com/file/d/1Ky6qRmkvIuzSvjVtbIWWlcknsmjXqnVj/view?usp=drivesdk"
      },
      "fn": {
        "status": "available",
        "label": "cs2002_2021T3_ET_NA.pdf",
        "url": "https://drive.google.com/file/d/10SubZDMP4g_Rg1l6QBFBbyrHxwUTtM4T/view?usp=drivesdk"
      },
      "an": {
        "status": "available",
        "label": "cs2002_2021T3_ET_NA.pdf",
        "url": "https://drive.google.com/file/d/10SubZDMP4g_Rg1l6QBFBbyrHxwUTtM4T/view?usp=drivesdk"
      }
    }
  },
  {
    "id": "2021-Sep__CS2003",
    "termId": "2021-Sep",
    "year": 2021,
    "term": "Sep",
    "courseCode": "CS2003",
    "papers": {
      "q1": {
        "status": "available",
        "label": "cs2003_2021T3_Q1_NA.pdf",
        "url": "https://drive.google.com/file/d/1zNtx6ymYZngEonLoxGc6PcgrosgrH9el/view?usp=drivesdk"
      },
      "q2": {
        "status": "available",
        "label": "cs2003_2021T3_Q2_NA.pdf",
        "url": "https://drive.google.com/file/d/1nY-qEEiT3-O0ipOOP8PBPhY0wgh9wJCE/view?usp=drivesdk"
      },
      "q3": {
        "status": "available",
        "label": "cs2003_2021T3_Q3_NA.pdf",
        "url": "https://drive.google.com/file/d/1IEOnArtGVvQctDsjrN3jF0tHnX6WiowG/view?usp=drivesdk"
      },
      "fn": {
        "status": "available",
        "label": "cs2003_2021T3_ET_NA.pdf",
        "url": "https://drive.google.com/file/d/1ptTWgfUqVGYvL9WgV3VzIMehNbBRooQa/view?usp=drivesdk"
      },
      "an": {
        "status": "available",
        "label": "cs2003_2021T3_ET_NA.pdf",
        "url": "https://drive.google.com/file/d/1ptTWgfUqVGYvL9WgV3VzIMehNbBRooQa/view?usp=drivesdk"
      }
    }
  },
  {
    "id": "2021-Sep__CS2005",
    "termId": "2021-Sep",
    "year": 2021,
    "term": "Sep",
    "courseCode": "CS2005",
    "papers": {
      "q1": {
        "status": "not_applicable",
        "label": "Not offered"
      },
      "q2": {
        "status": "not_applicable",
        "label": "Not offered"
      },
      "q3": {
        "status": "not_applicable",
        "label": "Not offered"
      },
      "fn": {
        "status": "not_applicable",
        "label": "Not offered"
      },
      "an": {
        "status": "not_applicable",
        "label": "Not offered"
      }
    }
  },
  {
    "id": "2021-Sep__CS2006",
    "termId": "2021-Sep",
    "year": 2021,
    "term": "Sep",
    "courseCode": "CS2006",
    "papers": {
      "q1": {
        "status": "not_applicable",
        "label": "Not offered"
      },
      "q2": {
        "status": "not_applicable",
        "label": "Not offered"
      },
      "q3": {
        "status": "not_applicable",
        "label": "Not offered"
      },
      "fn": {
        "status": "not_applicable",
        "label": "Not offered"
      },
      "an": {
        "status": "not_applicable",
        "label": "Not offered"
      }
    }
  },
  {
    "id": "2021-Sep__SE2001",
    "termId": "2021-Sep",
    "year": 2021,
    "term": "Sep",
    "courseCode": "SE2001",
    "papers": {
      "q1": {
        "status": "not_applicable",
        "label": "Not offered"
      },
      "q2": {
        "status": "not_applicable",
        "label": "Not offered"
      },
      "q3": {
        "status": "not_applicable",
        "label": "Not offered"
      },
      "fn": {
        "status": "not_applicable",
        "label": "Not offered"
      },
      "an": {
        "status": "not_applicable",
        "label": "Not offered"
      }
    }
  }
];

export const TOTAL_AVAILABLE_PDFS: number = PYQ_RECORDS.reduce((total, record) => {
  const slots: ExamSlotKey[] = ["q1", "q2", "q3", "fn", "an"];
  for (const slot of slots) {
    if (record.papers[slot]?.status === "available") {
      total += 1;
    }
  }
  return total;
}, 0);

