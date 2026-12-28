import { useFocusEffect, useRouter } from 'expo-router';
import React, { useEffect, useState } from 'react';
import { StyleSheet } from 'react-native';
import { Button, Card, DataTable, Surface, useTheme } from 'react-native-paper';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import FileQRCapture from '../../../components/FileQRCapture';
import { useFileManager } from '../../../hooks/useFileManager';
import { TFileRow } from '../../../types/CommonTypes';
import { globalStyles } from '../../styles/globalStyles';

export default function Settings() {
const theme = useTheme();
const router = useRouter();
const insets = useSafeAreaInsets();
const fileManager = useFileManager();
const [isCameraVisible, setIsCameraVisible] = useState(false);
const [fileList, setFileList] = useState<TFileRow[]>([]);

useFocusEffect(
    React.useCallback((): void => {
      fileManager
        .getSettingsFileList()
        .then((value: TFileRow[]): void => {
          setFileList(value);
        })
        .catch((err: any): void => {
          console.log('ERROR');
          console.log(JSON.stringify(err, null, 1));
        });
    }, [])
  );

  useEffect(() => {
    fileManager
        .getSettingsFileList()
        .then((value: TFileRow[]): void => {
          setFileList(value);
        })
        .catch((err: any): void => {
          console.log('ERROR');
          console.log(JSON.stringify(err, null, 1));
        });
  }, [isCameraVisible]);



    return (
        <Surface style={{...globalStyles.container, paddingTop: insets.top, paddingBottom: insets.bottom}}>
            <Card mode='contained' style={{width: "100%"}}>
                <Card.Actions style={{justifyContent: 'center', alignItems:'center'}}>
                    <Button
                        mode='contained'
                        onPress={(): void => {
                            fileManager.manuallyAddAssetFile();
                        }}
                    >
                        Manually add asset file
                    </Button>
                    <Button
                        mode='contained'
                        onPress={(): void => {
                            isCameraVisible ? setIsCameraVisible(false) : setIsCameraVisible(true);
                        }}
                    >
                        Add A Screen Config File
                    </Button>
                </Card.Actions>
            </Card>
            <Surface style={{display: isCameraVisible ? 'flex' : 'none', flexGrow: 4, alignItems: 'center'}}>
                <FileQRCapture style={{height:500, width: 500}} folderName="screens" ></FileQRCapture>
            </Surface>
            <DataTable>
                <DataTable.Header>
                    <DataTable.Title>File Name</DataTable.Title>
                    <DataTable.Title>Date Modified</DataTable.Title>
                </DataTable.Header>
                {fileList.map((fileRow: TFileRow, index: number) => (
                    <DataTable.Row key={index}>
                        <DataTable.Cell>{fileRow.fileName}</DataTable.Cell>
                        <DataTable.Cell>{fileRow.dateModified.toLocaleString()}</DataTable.Cell>
                    </DataTable.Row>
                ))}
            </DataTable>
        </Surface>
        
    );
    
}

const styles = StyleSheet.create({
  button: {
    margin: 10
  }
});