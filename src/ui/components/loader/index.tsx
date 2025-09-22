import IMAGES from "@/lib/common/image.common";
import { useRive, useStateMachineInput } from "@rive-app/react-canvas";
import clsx from "clsx";
import { useEffect } from "react";

export default function Loader(props: LoaderProps) {
  const STATE_MACHINE_NAME = "State Machine";

  const { rive, RiveComponent } = useRive({
    src: IMAGES.RIVE.LOADER,
    autoplay: true,
    stateMachines: STATE_MACHINE_NAME,
  });

  const success = useStateMachineInput(rive, STATE_MACHINE_NAME, "Success");
  const failed = useStateMachineInput(rive, STATE_MACHINE_NAME, "Failure");
  const pending = useStateMachineInput(rive, STATE_MACHINE_NAME, "Pending");

  useEffect(() => {
    if (pending && failed && success && rive) {
      switch (props.status) {
        case "success":
          pending.value = false;
          success.value = true;
          failed.value = false;
          break;
        case "failed":
          pending.value = false;
          success.value = false;
          failed.value = true;
          break;
      }
      rive.play();
    }
  }, [props.status, pending, failed, success, rive]);

  return (
    <div
      className={clsx(
        "overflow-hidden aspect-auto flex justify-center items-center",
        props.className
      )}
    >
      <RiveComponent className="w-full h-full" />
    </div>
  );
}
