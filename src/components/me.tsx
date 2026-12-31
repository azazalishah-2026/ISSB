import { createContext, useCallback, useContext, useEffect, useState } from "react";
import { useCurrentUserState } from "@/lib/auth/use-current-user";
import { getMe, type Me } from "@/lib/issb/api";

type MeCtx = {
  authPending: boolean;
  signedIn: boolean;
  userId: string | null;
  me: Me | null;
  mePending: boolean;
  refresh: () => void;
};

const Ctx = createContext<MeCtx>({
  authPending: true,
  signedIn: false,
  userId: null,
  me: null,
  mePending: false,
  refresh: () => {},
});

export function MeProvider({ children }: { children: React.ReactNode }) {
  const { user, isPending } = useCurrentUserState();
  const [me, setMe] = useState<Me | null>(null);
  const [mePending, setMePending] = useState(false);
  const [tick, setTick] = useState(0);
  const refresh = useCallback(() => setTick((n) => n + 1), []);

  useEffect(() => {
    if (isPending) return;
    if (!user) {
      setMe(null);
      setMePending(false);
      return;
    }
    let cancel = false;
    setMe(null);
    setMePending(true);
    getMe()
      .then((m) => {
        if (!cancel) setMe(m);
      })
      .catch(() => {
        if (!cancel) setMe(null);
      })
      .finally(() => {
        if (!cancel) setMePending(false);
      });
    return () => {
      cancel = true;
    };
  }, [user?.id, isPending, tick]);

  return (
    <Ctx.Provider
      value={{
        authPending: isPending,
        signedIn: Boolean(user) && !isPending,
        userId: user?.id ?? null,
        me,
        mePending,
        refresh,
      }}
    >
      {children}
    </Ctx.Provider>
  );
}

export function useMe() {
  return useContext(Ctx);
}
