import { MatchScout } from "../contexts/MatchScoutContext";
import { ComponentSchema } from "./ComponentTypes";

export type TLogStructure = {
  [event: string]: {
    name: string;
    path: string;
  }[];
};

export type TLog<event> = {
  teamNum: number;
  matchNum: number;
  events: Partial<event>[];
  scouter: string;
  alliance: 'RED' | 'BLUE' | '';
  alliancePos: '1' | '2' | '3' | '';
};


export type TFileManager = {
  createBaseDirs: () => void;
  manuallyAddAssetFile: () => Promise<void>;
  findAssetPath: (fileName: string) => string;
  saveMatchScoutLog: (context: MatchScout) => Promise<string>;
  getZippedLog: (path: string) => Promise<string>;
  getEventLogInfo: (eventName: string, scoutType: 'MatchScout' | 'QualitativeScout' | 'PitScout') => Promise<{ name: string; path: string }[]>;
  getLogStructure: (scoutType: 'MatchScout' | 'QualitativeScout' | 'PitScout') => Promise<TLogStructure>;
  deleteFile: (path: string) => void;
  getLastMatchNumber: (eventName: string, scoutType: 'MatchScout' | 'QualitativeScout' | 'PitScout') => Promise<number>;
  unzipAssignment: (assignmentB64: string) => Promise<string>;
  unzipB64: (inputB64: string, outFilePath: string, fileName: string) => Promise<string>;
  addScannedInSettingsFile: (folderName: string, fileString: string) => Promise<string>;
  getSettingsFileList: () => Promise<TFileRow[]>;
  getJsonScreens: (scoutType: string) => Promise<string[]>;
  getScreenComponents: (scoutType: string, screenNumber: number) => Promise<ComponentSchema>;
  getNumberOfScreens: (scoutType: string) => Promise<number>;
  getInitialRobotState: (scoutType: string) => Promise<{}>;
  getLogFields: (scoutType: string) => Promise<{}>;
};

export type EventProps = {
    eventType: string,
    field: string,
    logCurrentRobotState: boolean,
    newValue?: string | number | boolean | string[]
};

export type TFileRow = {
    folder: string,
    fileName: string,
    dateModified: Date
}