export type UniversityType = "public" | "private";

export type University = {
  id: string;
  name: string;
  city: string;
  type: UniversityType;
  rankings: {
    tr: number;
    global?: number;
  };
  stats: {
    students: number;
    employability: number;
    intlRate: number;
  };
  tags: string[];
  coverImage: string;
  departments: string[];
  dorms: string[];
  clubs: string[];
};

export type UniversityHighlight = {
  id: string;
  name: string;
  city: string;
  type: UniversityType;
  rank: number;
  employability: number;
  intlRate: number;
  badge?: "mentor" | "alumni" | "ambassador";
  coverImage: string;
  tags: string[];
};

