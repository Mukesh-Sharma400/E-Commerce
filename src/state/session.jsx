import { createContext, use, useEffect, useRef, useState } from "react";
import { read, save } from "../storage";

const SessionContext = createContext(null);

/* user is null for visitors, and undefined until we know */
export const useSession = () => use(SessionContext);

export function SessionProvider({ children }) {
  // Firebase is large, so it only loads for people who have logged in
  const [user, setUser] = useState(() => (read("member") ? undefined : null));
  const connection = useRef(null);

  const connect = () => {
    connection.current ??= import("../firebase").then((firebase) => {
      firebase.watchUser((account) => {
        save("member", account ? true : null);
        setUser(account ? { id: account.uid, email: account.email } : null);
      });
      return firebase;
    });
    return connection.current;
  };

  useEffect(() => {
    if (!read("member")) return;
    connect().catch(() => setUser(null));
  }, []);

  const value = {
    user,
    signUp: async (...details) => (await connect()).signUp(...details),
    logIn: async (...details) => (await connect()).logIn(...details),
    logOut: async () => (await connect()).logOut(),
    resetPassword: async (email) => (await connect()).resetPassword(email),
  };
  return <SessionContext value={value}>{children}</SessionContext>;
}
