"use client";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { app } from "toki-app";
import { SwipeableDrawer } from "@mui/material";
import clsx from "clsx";
import { Toaster } from "react-hot-toast";
import { AppContext } from "@/lib/context/app.context";

export default function Layout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const pathName = usePathname();

  const [paths, setPaths] = useState<Paths>({
    current: "",
    previous: "/",
  });

  const [modal, setModal] = useState<ModalType>({
    content: undefined,
    color: "#FFFFFF",
  });

  function showModal(props: ModalType) {
    setModal(props);
    setModal(props)
    closeModal()
  }
  function closeModal() {
    setModal({
      content: undefined,
      color: "#FFFFFF",
    });
  }

  const themeColorPaths = ["/", "/home"];
  const systemColorPaths = ["/history"];

  useEffect(() => {
    setPaths((cur) => ({
      previous: cur.current,
      current: pathName,
    }));
  }, [pathName]);

  useEffect(() => {
    const hasModal = modal.content !== undefined;

    const hasTheme = themeColorPaths.includes(pathName);
    const hasSystem = systemColorPaths.includes(pathName);

    const hasBlur = hasModal;

    const colorsTheme = hasBlur ? "#050912" : "#0A1225";
    const colorsSystem = hasBlur ? "#757578" : "#F0F0F5";
    const colorsWhite = hasBlur ? "#7f7f7f" : "#FFFFFF";

    app.setColor(
      hasTheme ? colorsTheme : hasSystem ? colorsSystem : colorsWhite,
      hasTheme ? true : false
    );
  }, [modal.content, pathName]);

  return (
    <AppContext.Provider
      value={{
        paths,
        showModal,
        closeModal,
      }}
    >
      <Toaster reverseOrder={false} containerClassName="mt-14" />

      {children}

      <SwipeableDrawer
        open={modal.content !== undefined}
        anchor="bottom"
        onOpen={() => {}}
        onClose={() => closeModal()}
        disableSwipeToOpen={true}
        PaperProps={{
          sx: {
            borderRadius: "16px 16px 0px 0px",
            backgroundColor: modal.color,
            boxShadow: "none",
          },
        }}
      >
        <div
          className={clsx(
            "w-full max-h-[calc(100dvh-56px)] rounded-t-[16px] border-t-[1px] bottom-0 left-0 right-0"
          )}
        >
          <div className="h-8 justify-center flex items-center">
            <div className="w-[38px] h-[4px] bg-[#D1D8DD] rounded-sm" />
          </div>
          {modal.content}
        </div>
      </SwipeableDrawer>
    </AppContext.Provider>
  );
}
