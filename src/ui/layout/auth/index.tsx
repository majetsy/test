"use client";

import Loader from "@/ui/components/loader";
import { ReactNode, useEffect, useState, useTransition } from "react";
import Retry from "../retry";
import { API_MP } from "@/lib/api";
import { useSearchParams } from "next/navigation";
import { TOKEN } from "@/lib/common";
import Cookies from "js-cookie";

export default function Auth({ children }: { children: ReactNode }) {
  const searchParams = useSearchParams();
  const tokenid = searchParams.get("tokenid");
  const [authorized, setAuthorized] = useState<boolean>(false);
  const [refresh, setRefresh] = useState<boolean>(true);
  const [loading, setLoading] = useState<boolean>(true);
  const [authorizing, authorize] = useTransition();

  useEffect(() => {
    authorize(async () => {
      const cookie_tokenid = Cookies.get("tokenid");
      let token = "";
      if (tokenid && tokenid.length > 0) {
        token = tokenid;
        Cookies.set("tokenid", tokenid);
      } else if (cookie_tokenid && cookie_tokenid.length > 0) {
        token = cookie_tokenid;
      }

      if (token && token.length > 0) {
        try {
          const { data }: { data: LoginResponse } = await API_MP.login({
            token,
          });
          if (data.statusCode === 0) {
            TOKEN.setTokenMP(data.token);
            setAuthorized(true);
          } else {
            setAuthorized(false);
          }
        } catch (error) {
          console.log(error);
          setAuthorized(false);
        }
      } else {
        setAuthorized(false);
      }
      setLoading(false);
    });
  }, [refresh]);

  if (authorizing || loading) {
    return (
      <div className="w-full h-dvh bg-white flex items-center justify-center">
        <Loader status="loading" className="w-[80px] h-[80px]" />
      </div>
    );
  } else {
    if (authorized) {
      return children;
    } else {
      return <Retry setRefresh={setRefresh} />;
    }
  }
}
