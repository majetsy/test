import toast from "react-hot-toast";
import FtsImage from "../components/image";
import { JSX } from "@emotion/react/jsx-runtime";
import Image from "next/image";
import IMAGES from "@/lib/common/image.common";
export function showToast(props: {
  content: JSX.Element;
  status: "SUCCESS" | "ERROR";
}) {
  toast.remove();

  toast.custom(
    <div className="p-4 bg-white rounded-2xl shadow-toast flex items-center w-[378px]">
      <Image
        alt="icon"
        src={
          props.status === "SUCCESS" ? IMAGES.TOAST.SUCCESS : IMAGES.TOAST.ERROR
        }
        width={24}
        height={24}
      />
      <div className="text-primary text-opacity-[.6] text-sm w-full mx-3">
        {props.content}
      </div>

      <FtsImage
        alt="icon"
        src={"65efd3af7431c2f13514a9b8"}
        width={24}
        height={24}
        onClick={() => toast.remove()}
      />
    </div>,
    {
      duration: 3000,
      removeDelay: 0,
    }
  );
}
