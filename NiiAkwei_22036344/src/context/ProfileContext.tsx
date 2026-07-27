import { createContext, useContext, useMemo, useState } from "react";

type Updates = {
  name: string;
  index?: string;
  programme: string;
  level: string;
};

type ProfileContextType = {
  profile: Updates;
  updateProfile: (updates: Updates) => void;
};

const ProfileContext = createContext<ProfileContextType | null>(null);
export function ProfileProvider({ children }: { children: React.ReactNode }) {
  const [profile, setProfile] = useState({
    name: "",
    index: "",
    programme: "",
    level: "",
  });

  const updateProfile = (updates: Partial<Updates>) => {
    setProfile((prev) => ({
      ...prev,
      ...updates,
    }));
  };

  const value = useMemo(() => ({ profile, updateProfile }), [profile]);

  return (
    <ProfileContext.Provider value={value}>{children}</ProfileContext.Provider>
  );
}

export function useProfile() {
  const ctx = useContext(ProfileContext);
  if (!ctx) throw new Error("useProfile must be used within ProfileProvider");
  return ctx;
}
