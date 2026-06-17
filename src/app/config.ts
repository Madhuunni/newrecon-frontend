export interface AppSettings {

  sidenavOpened: boolean;
  sidenavCollapsed: boolean;
  apiURL : string;
}

export const defaults: AppSettings = {
  sidenavOpened: false,
  sidenavCollapsed: false,
  apiURL : 'http://127.0.0.1:8000'
};
