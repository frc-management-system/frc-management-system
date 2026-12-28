export type TTabletAssignment = {
  e: string; // event name
  a: 'RED' | 'BLUE' | ''; // alliance
  ap: '1' | '2' | '3' | ''; // alliance pos
  m: { m: number; t: number; s: string }[]; // matches: {matchNum, teamNum, scouter}
};

export type TDenseLog = {
  t: number; // teamNum
  m: number; // matchNum
  e: Record<string, any>[]; // events
  s: string; // scouter
  a: 'RED' | 'BLUE' | ''; // alliance
  p: '1' | '2' | '3' | ''; // alliancePos
};

export type TAssignmentBase = {
  alliance: 'RED' | 'BLUE' | '';
  alliancePos: '1' | '2' | '3' | '';
};

export type TLog = {
  teamNum: number;
  matchNum: number;
  events: Object[];
  scouter: string;
} & TAssignmentBase;

export type TConfigInfo = {
  fileNames: string[];
  fileContents: string;
}