import { CameraView, useCameraPermissions } from 'expo-camera';
import React, { useEffect, useRef } from 'react';
import { View } from 'react-native';
import { Button, Snackbar, Text } from 'react-native-paper';
import { useFileManager } from '../hooks/useFileManager';

export type FileQRCaptureProps = {
  folderName: string,
  style?: {}
}

export default function FileQRCapture({folderName, style}: FileQRCaptureProps): React.JSX.Element {
  const [permission, requestPermission ] = useCameraPermissions();
  const [snackbarVisible, setSnackbarVisible] = React.useState(false);
  const [snackbarMessage, setSnackbarMessage] = React.useState("");
  const fileManager = useFileManager();
  const isCaptured = useRef<boolean>(false);


  useEffect(() => {
    if (!permission)  {
        requestPermission(); 
      }
    }, [permission])

  const advance: (codes: string) => Promise<void> = async (codes: string): Promise<void> => {
    if (!codes || isCaptured.current) return;

    isCaptured.current = true;

    fileManager.addScannedInSettingsFile(folderName, codes).then((result) => {
      if(result !== "success") {
        console.log("Error adding file: ", result);
        setSnackbarMessage(result);
        setSnackbarVisible(true);
      }
      else {
        setSnackbarMessage("File added successfully");
        setSnackbarVisible(true);
        setTimeout(() => {
          setSnackbarVisible(false);
          isCaptured.current = false;
        }, 1000);
      }
    });
  };

  if (!permission) {
  // Permission is still loading, return an empty view or loader
  return <View></View>;
}
  if (!permission.granted) {
    return (
      <View style={{flex:1}}>
        <Text>We need your permission to show the camera</Text>
        <Button   onPress={requestPermission}>You must grant permission</Button>
      </View>
    );
  }

  return (<View style={style}>
            <CameraView
                facing="back"
                barcodeScannerSettings={
                    {
                        barcodeTypes: ['qr']
                    }
                }
                style={style}
                onBarcodeScanned={
                    ({ data }) => {
                        advance(data); // here you can get your barcode id or url
                    }
                }
                
            />
            <Snackbar
                visible={snackbarVisible}
                onDismiss={() => setSnackbarVisible(false)}
            >
              {snackbarMessage}
            </Snackbar>
          </View>);
}
