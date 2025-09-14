import { User } from "@/types/user.type";

export const localStorageEventTarget = new EventTarget();

export const setProfileToLS = (profile: User) => {
  if (typeof window !== "undefined") {
    localStorage.setItem("profile", JSON.stringify(profile));
  }
};

export const getProfileFromLS = () => {
  if (typeof window !== "undefined") {
    const result = localStorage.getItem("profile");
    return result ? JSON.parse(result) : null;
  }
  return null;
};

export const clearLS = () => {
  if (typeof window !== "undefined") {
    localStorage.removeItem("profile");
    const clearLSEvent = new Event("clearLS");
    localStorageEventTarget.dispatchEvent(clearLSEvent);
  }
};
