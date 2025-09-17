export interface Athlete {
  id: number;
  name: string;
  sport: string;
  state: string;
}

export interface Videot {
  id: number;
  url: string;
  title: string;
  athleteId: number;
}
