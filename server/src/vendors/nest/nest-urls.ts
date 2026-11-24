const GOOGLE_SDM_URL = 'https://smartdevicemanagement.googleapis.com/v1';
const GOOGLE_REFRESH_URL = 'https://www.googleapis.com/oauth2/v4/token';

export const nestUrlRefresh = function (
  clientId: string,
  clientSecret: string,
  refreshToken: string,
) {
  const url =
    GOOGLE_REFRESH_URL +
    `?client_id=${clientId}&client_secret=${clientSecret}&refresh_token=${refreshToken}` +
    `&grant_type=refresh_token`;

  // console.log('refresh url :', url);

  return url;
};

export const nestUrlList = function (projectId: string) {
  const url = GOOGLE_SDM_URL + '/enterprises/' + projectId + '/devices';

  // console.log('device list url :', url);

  return url;
};

export const nestUrlCommand = function (projectId: string, deviceId: string) {
  const url = nestUrlList(projectId) + `/${deviceId}:executeCommand`;

  // console.log('device command url :', url);

  return url;
};
