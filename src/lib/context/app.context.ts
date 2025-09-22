import { createContext, useContext } from "react";

export const AppContext = createContext<AppContextType>({
  paths: {
    current: "/",
    previous: "/",
  },
  closeModal: () => {},
  showModal: () => {},
});

export const useAppContext = (): AppContextType => {
  return useContext(AppContext);
};
