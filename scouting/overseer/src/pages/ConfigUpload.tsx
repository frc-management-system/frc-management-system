import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';
import {
    Box,
    Button,
    ButtonGroup,
    Skeleton,
    Stack,
    Tooltip
} from '@mui/material';
import Typography from '@mui/material/Typography';
import React, { ReactElement, useState } from 'react';
import QRCode from 'react-qr-code';
import { TConfigInfo } from '../types/CommonTypes';

export function ConfigUpload(): ReactElement {
    const defaultScreenConfigsString: string | null = sessionStorage.getItem('screenConfigs');
    let defaultScreenConfigs: string[] | null = null;
    if (defaultScreenConfigsString) {
        defaultScreenConfigs = JSON.parse(defaultScreenConfigsString);
    }
    const [filesUploaded, setFilesUploaded] = useState<string[] | null>(defaultScreenConfigs);
    const [screenIndex, setScreenIndex] = useState(0);

    const onImportCSV: () => void = (): void => {
    window.api.openConfigFiles().then((zippedConfigFiles: TConfigInfo | null): void => {
      if (zippedConfigFiles == null) {
        return;
      }
      sessionStorage.setItem('screenConfigs', zippedConfigFiles.fileContents);
      setFilesUploaded(JSON.parse(zippedConfigFiles.fileContents));
      sessionStorage.setItem('configNames', zippedConfigFiles.fileNames.join(','));
    });
  };

  const qrShow = (screenConfigs: string[]) => {
      const qrCodes: ReactElement[] = [];
  
      for (let i = 0; i < 6; i++) {
        qrCodes.push(
          <QRCode
            key={i}
            value={screenConfigs[i]}
            size={500}
            style={{
              position: 'absolute',
              display: screenIndex === i ? 'inline' : 'none',
            }}
          />
        );
      }
  
      return qrCodes;
    };

    const ConfigQrSkeleton = () => {
    return (
      <Tooltip title="Import Config Files to Start" followCursor>
        <Box>
          <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
            <Typography variant="h6">
              <Skeleton variant="text" width={200} sx={{ mx: 'auto' }} />
            </Typography>
          </Box>
          <Box
            sx={{
              alignItems: 'center',
              marginTop: '16px',
              marginBottom: '16px',
              height: '500px',
              width: '500px',
              display: 'flex',
              justifyContent: 'center',
            }}
          >
            <Skeleton variant="rectangular" width={500} height={500} />
          </Box>
          <ButtonGroup variant="outlined" sx={{ display: 'flex', justifyContent: 'center' }}>
            <Button startIcon={<ArrowBackIcon />} disabled>
              Prev
            </Button>
            <Button endIcon={<ArrowForwardIcon />} disabled>
              Next
            </Button>
          </ButtonGroup>
        </Box>
      </Tooltip>
    );
  };

    return (
        <Box
              sx={{
                marginLeft: '16px',
                height: '100%',
                width: '100%',
                alignContent: 'center',
                alignItems: 'center',
              }}
            >
              <Stack direction="row">
                {filesUploaded === null ? (
                  <ConfigQrSkeleton />
                ) : (
                  <Box>
                    <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                      <Typography sx={{ }} variant="h6">
                        {sessionStorage.getItem('configNames')?.split(',')[screenIndex]}
                      </Typography>
                    </Box>
                    <Box
                      sx={{
                        alignItems: 'center',
                        marginTop: '16px',
                        marginBottom: '16px',
                        height: '500px',
                        width: '500px',
                      }}
                    >
                      {qrShow(filesUploaded)}
                    </Box>
                    <ButtonGroup variant="outlined" sx={{ display: 'flex', justifyContent: 'center' }}>
                      <Button
                        onClick={(): void => {
                          let newIndex: number = screenIndex - 1;
                          if (newIndex < 0) newIndex = 5;
                          setScreenIndex(newIndex);
                        }}
                        startIcon={<ArrowBackIcon />}
                      >
                        Prev
                      </Button>
                      <Button
                        onClick={(): void => {
                          let newIndex: number = screenIndex + 1;
                          if (newIndex > 5) newIndex = 0;
                          setScreenIndex(newIndex);
                        }}
                        endIcon={<ArrowForwardIcon />}
                      >
                        Next
                      </Button>
                    </ButtonGroup>
                  </Box>
                )}
                <Stack direction="column" spacing={2} sx={{ margin: 1, paddingTop: 5, marginLeft: '16px' }}>
                  <Button variant="contained" onClick={onImportCSV}>
                    Import Screen Config Files
                  </Button>
                </Stack>
              </Stack>
            </Box>
    );
};