import * as DocumentPicker from 'expo-document-picker';
import { Directory, File, Paths } from 'expo-file-system';
import { unzip, zip } from 'react-native-zip-archive';
import { MatchScout } from '../contexts/MatchScoutContext';
import { TFileManager, TFileRow, TLogStructure } from '../types/CommonTypes';
import { ComponentSchema } from '../types/ComponentTypes';

export const useFileManager: () => TFileManager = (): TFileManager => {

  const logsRoot = new Directory(Paths.document, "logs");
  const matchScoutLogsPath = new Directory(logsRoot, "MatchScout");
  
  const tempPath =  new Directory(Paths.document, "temp");
  const matchScoutFilePath = new Directory(Paths.document, "matchScoutAssignment");

  const assetPath = new Directory(Paths.document, "assets");
  const settingsPath = new Directory(Paths.document, "settings");
  const screensPath = new Directory(settingsPath, 'screens');

  const matchFile = new File(screensPath,'matchscout.json');
  const qualFile = new File(screensPath, 'qualitativescout.json');
  const pitFile = new File(screensPath, 'pitscout.json');
  

  const manuallyAddAssetFile:TFileManager['manuallyAddAssetFile'] = async (): Promise<void> => {
    const result =  await DocumentPicker.getDocumentAsync({type: '*/*'});
    if(!result.canceled) {
      const {name} = result.assets[0];
      const file= new File(result.assets[0].uri);
      const assetFile = new File(assetPath, name);
      file.copy(assetFile, {overwrite:true});
    }
  };

  const addScannedInSettingsFile: TFileManager['addScannedInSettingsFile'] = async (folderName: string, fileString: string): Promise<string> => {
    const folderPath = new Directory(settingsPath, folderName);
    if(!folderPath.exists) {folderPath.create({intermediates: true})};

    const tempZipFile = new File(tempPath,"ts.zip");
    if (!tempZipFile.exists) {tempZipFile.create()};
    try {
      tempZipFile.write(fileString, {encoding: 'base64'});
    } catch (e) {
      console.log('Unable to write file: ', e);
      return "Unable to save file: " + e;
    }

    try {
      await unzip(tempZipFile.uri, folderPath.uri, 'US-ASCII');
    } catch (e) {
      console.log('Unable to unzip file: ', e);
      return "Unable to unzip file: " + e;
    }

    try {
      tempZipFile.delete();
    } catch (e) {
      console.log('Deleting zip file failed: ', e);
      return "Deleting zip file failed: " + e;
    }

    return "success";

  };

  const findAssetPath = (fileName: string): string => {
    const file = new File(assetPath, fileName);
    if(file.exists) {
      return file.uri;
    } else {
      throw new Error(`Asset file ${fileName} not found`);
    }
  };

  const createBaseDirs: TFileManager['createBaseDirs'] =  (): void => {

    if(!logsRoot.exists) {logsRoot.create()}
    if(!tempPath.exists) {tempPath.create()}

  };

  const saveMatchScoutLog: TFileManager['saveMatchScoutLog'] = async (
    context: MatchScout
  ): Promise<string> => {

    const matchScoutLogsEvent = new Directory(matchScoutLogsPath, context.matchInfo.event);
    const unzippedLogsPath = new Directory(matchScoutLogsEvent, "unzipped");
    const zippedLogsPath = new Directory(matchScoutLogsEvent, "zipped");
    const fileName: string = `${context.matchInfo.alliance}-${context.matchInfo.alliancePosition}-match-${context.matchInfo.currentMatch?.matchNum}`;

    const matchDataToLog = {
      alliance: context.matchInfo.alliance,
      alliancePos: context.matchInfo.alliancePosition,
      matchNum: context.matchInfo.currentMatch?.matchNum,
      teamNum: context.matchInfo.currentMatch?.teamNum,
      scouter: context.matchInfo.currentMatch?.scouter,
      events: context.eventLog,
    };
    const logString: string = JSON.stringify(matchDataToLog);
    
    if (!unzippedLogsPath.exists) {unzippedLogsPath.create({intermediates: true})};
    if (!zippedLogsPath.exists) {zippedLogsPath.create({intermediates: true})};

    const file = new File(unzippedLogsPath, fileName);
    file.create({intermediates: true, overwrite: true});
    file.write(logString);
    console.log(logString); 
    await zip([`${file.uri}`], `${zippedLogsPath.uri}${fileName}`);
    file.delete();
    return `${zippedLogsPath.uri}${fileName}`;
  };

  const getZippedLog: TFileManager['getZippedLog'] = async (path: string): Promise<string> => {
    const file = new File(path);

    return await file.base64();
  };

  const deleteFile: TFileManager['deleteFile'] = (path: string): void => {
    const file = new File(path);
    file.delete()
  };

  const unzipB64: TFileManager['unzipB64'] = async (
    inputB64: string,
    outFilePath: string,
    fileName: string
  ): Promise<string> => {

    const tempZipFile = new File(tempPath,"t.zip");
    if (!tempZipFile.exists) {tempZipFile.create()};
    try {
      tempZipFile.write(inputB64, {encoding: 'base64'});
      //await fs.writeFile(tempZip, inputB64, 'base64');
    } catch (e) {
      console.log('Unable to write file: ', e);
    }

    try {
      await unzip(tempZipFile.uri, outFilePath, 'US-ASCII');
    } catch (e) {
      console.log('Unable to unzip file: ', e);
    }

    try {
      tempZipFile.delete();
      //await fs.unlink(tempZip);
    } catch (e) {
      console.log('Deleting zip file failed: ', e);
    }

    //const output: string = await fs.readFile(`${outFilePath}/${fileName}`);
    const outputFile = new File(`${outFilePath}`, `${fileName}`);
    const output = outputFile.text();
    return output;
  };


  const unzipAssignment: TFileManager['unzipAssignment'] = async (
    assignmentB64: string
    ): Promise<string> => {

      return await unzipB64(assignmentB64, matchScoutFilePath.uri, 'assignment.txt');
  };

  const getSettingsFileList: TFileManager['getSettingsFileList'] = async (): Promise<TFileRow[]> => {
    const rows: TFileRow[] = [];

    if(!settingsPath.exists) return rows;

    const searchFolders = (directory: Directory, folder: string): void => {
      for (const entry of directory.list()) {
        if(entry instanceof Directory) {
          const childFolder = folder ? `${folder}/${entry.name}` : entry.name;
          searchFolders(entry, childFolder)
        } else {
          rows.push({
            folder: folder,
            fileName: entry.name,
            dateModified: new Date(entry.lastModified ? entry.lastModified : 0)
          });
        }
      }
    };
    searchFolders(settingsPath, '');
    return rows;
  };

  const getLogStructure: TFileManager['getLogStructure'] = async (scoutType: 'MatchScout' | 'QualitativeScout' | 'PitScout'): Promise<TLogStructure> => {
    const scoutLogRoot = getScoutRootPath(scoutType);
    const eventDirs: (Directory | File)[] = scoutLogRoot.list();
    const logStructure: TLogStructure = eventDirs
      .filter(dir => dir instanceof Directory)
      .reduce(
        (structure: TLogStructure, eventDir: Directory): TLogStructure => ({
          ...structure,
          [eventDir.name]: [],
        }),
        {}
      );

    for (const event in logStructure) {
      try {
        logStructure[event] = await getEventLogInfo(event, scoutType);
      } catch (error) {
        console.log(error);
      }
    }

    return logStructure;
  };

  const getEventLogInfo: TFileManager['getEventLogInfo'] = async (
    eventName: string,
    scoutType: 'MatchScout' | 'QualitativeScout' | 'PitScout'
  ): Promise<TLogStructure['event']> => {
    
    const scoutLogRoot = getScoutRootPath(scoutType);
    const zippedLogsPath = new Directory(scoutLogRoot, eventName, "zipped");
    if (!zippedLogsPath.exists) {zippedLogsPath.create({intermediates: true})};
    const files: (Directory | File)[] = zippedLogsPath.list();


    const logInfo: TLogStructure['event'] = files
      .filter((file: Directory | File) => file instanceof File)
      .map((file: File): { name: string; path: string } => ({
        name: file.name,
        path: file.uri,
      }));

    return logInfo;
  };

  const getLastMatchNumber: TFileManager['getLastMatchNumber'] = async (
    eventName: string,
    scoutType: 'MatchScout' | 'QualitativeScout' | 'PitScout'
  ): Promise<number> => {
    console.log(`Loading event ${eventName}`);
    const eventUnzipped = new Directory(logsRoot, eventName, "unzipped");
    const eventZipped = new Directory(logsRoot, eventName, "zipped");
    console.log(eventUnzipped.uri);
    if (!eventUnzipped.exists) {eventUnzipped.create({intermediates: true});}
    if (!eventZipped.exists) {eventZipped.create({intermediates: true});}

    const logInfo: TLogStructure['event'] = await getEventLogInfo(eventName, scoutType);
    const lastMatchNum: number | undefined = logInfo
      .map((x): number => {
        return parseInt(x.name.split('-')[3], 10);
      })
      .sort((a: number, b: number): number => b - a)[0];
    console.log(`Starting ${eventName} from match ${lastMatchNum}`);
    return lastMatchNum;
  };

  const getScoutRootPath = (scoutType: 'MatchScout' | 'QualitativeScout' | 'PitScout'): Directory => {
    switch (scoutType) {
      case 'MatchScout':
        return matchScoutLogsPath;  
      default:
        return matchScoutLogsPath;
    }
  };

  const getJsonScreens: TFileManager['getJsonScreens'] = async (scoutType: string): Promise<string[]> => {
      switch (scoutType)
      {
          case 'match':
            if(matchFile.exists)
            {
              const matchJSON =  JSON.parse(await matchFile.text());
              return Object.keys(matchJSON.screens);
            } else {
              return [];
            }
          case 'qualitative':
            if(qualFile.exists) {
              const qualJSON =  JSON.parse(await qualFile.text());
              return Object.keys(qualJSON.screens);
            } else {
              return [];
            }
          case 'pit':
            if(pitFile.exists) {
              const pitJSON = JSON.parse(await pitFile.text());
              return Object.keys(pitJSON.screens);
            } else {
              return [];
            }
          default:
              return [];
      }
  };

  const getScreenComponents: TFileManager['getScreenComponents'] = async (
    scoutType: string, screenNumber: number
  ) : Promise<ComponentSchema> => {
    let screenComponents: ComponentSchema;
    switch (scoutType)
    {
        case 'match':
          if(matchFile.exists)
          {
            const matchScreenJSON = JSON.parse(await matchFile.text());
            const matchScreenNames = Object.keys(matchScreenJSON.screens);
            const name = matchScreenNames[screenNumber] as keyof typeof matchScreenJSON.screens;
            screenComponents = matchScreenJSON.screens[name].components;
            return screenComponents;
          } else {
            return screenComponents ={type: "none"};
          }
        case 'qualitative':
          if(qualFile.exists) {
            const qualScreenJSON = JSON.parse(await qualFile.text());
            const qualScreenNames = Object.keys(qualScreenJSON.screens);
            const qualName = qualScreenNames[screenNumber] as keyof typeof qualScreenJSON.screens;

            screenComponents = qualScreenJSON.screens[qualName].components;
            return screenComponents;
          } else {
            return screenComponents = {type: "none"};
          }
        case 'pit':
          if(pitFile.exists) {
            const pitScreenJSON = JSON.parse(await pitFile.text());
            const pitScreenNames = Object.keys(pitScreenJSON.screens);
            const pitName = pitScreenNames[screenNumber] as keyof typeof pitScreenJSON.screens;

            screenComponents = pitScreenJSON.screens[pitName].components;
            return screenComponents;
          } else {
            return screenComponents = {type: "none"};
          }
        default:
            screenComponents = {type: "none"};
            return screenComponents;
    }   
  };

  const getNumberOfScreens: TFileManager['getNumberOfScreens'] = async (
    scoutType: string
  ): Promise<number> => {
    switch(scoutType) {
      case 'match':
        if(matchFile.exists) {
          const matchJSON = JSON.parse(await matchFile.text());
          return matchJSON.screens.length;
        } else {
          return 1;
        }
      case 'qualitative':
        if(qualFile.exists) {
          const qualJSON = JSON.parse(await qualFile.text());
          return qualJSON.screens.length;
        } else {
          return 1;
        }
      case 'pit':
        if(pitFile.exists) {
          const pitJSON = JSON.parse(await pitFile.text());
          return pitJSON.screens.length;
        } else {
          return 1;
        }
      default:
        return 1;
    }
  };

  const getInitialRobotState: TFileManager['getInitialRobotState'] = async (
    scoutType: string
  ): Promise<{}> => {
    switch(scoutType) {
      case 'match':
        if(matchFile.exists) {
          const matchJSON = JSON.parse(await matchFile.text());
          return matchJSON.robotState;
        } else {
          return {};
        }
      case 'qualitative':
        if(qualFile.exists) {
          const qualJSON = JSON.parse(await qualFile.text());
          return qualJSON.robotState;
        } else {
          return {};
        }
      case 'pit':
        if(pitFile.exists) {
          const pitJSON = JSON.parse(await pitFile.text());
          return pitJSON.robotState;
        } else {
          return {};
        }
      default:
        return {};
    }
  };

const getLogFields: TFileManager['getLogFields'] = async (
    scoutType: string
  ): Promise<{}> => {
    switch(scoutType) {
      case 'match':
        if(matchFile.exists) {
          const matchJSON = JSON.parse(await matchFile.text());
          return matchJSON.logFields;
        } else {
          return {};
        }
      case 'qualitative':
        if(qualFile.exists) {
          const qualJSON = JSON.parse(await qualFile.text());
          return qualJSON.logFields;
        } else {
          return {};
        }
      case 'pit':
        if(pitFile.exists) {
          const pitJSON = JSON.parse(await pitFile.text());
          return pitJSON.logFields;
        } else {
          return {};
        }
      default:
        return {};
    }
  };

  return {
    createBaseDirs,
    saveMatchScoutLog,
    getZippedLog,
    getEventLogInfo,
    getLogStructure,
    deleteFile,
    getLastMatchNumber,
    unzipAssignment,
    unzipB64,
    manuallyAddAssetFile,
    findAssetPath,
    addScannedInSettingsFile,
    getSettingsFileList,
    getJsonScreens,
    getScreenComponents,
    getNumberOfScreens,
    getInitialRobotState,
    getLogFields
  };
};
