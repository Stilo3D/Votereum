import React, {
  useEffect,
  useState,
  PropsWithChildren,
  createContext,
  useCallback,
} from "react";
import { LOCALSTORAGE } from "../utils/consts";
import { IUserStore } from "./IUserStore";
import create from "zustand";
import { devtools, persist } from "zustand/middleware";

const accessToken = localStorage.getItem(LOCALSTORAGE.accessToken);

const useUserStore = create<IUserStore>()(
  devtools(
      (set) => ({
        isLogged: false,
        user: null,
        setIsLogged: (value) => set({ isLogged: value }),
        login: (userData) => set({ user: userData, isLogged: true }),
        logout: () => set({ user: null, isLogged: false }),
      })
  )
);

export default useUserStore;
