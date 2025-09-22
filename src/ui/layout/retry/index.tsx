import Button from "@/ui/components/button";
import FtsImage from "@/ui/components/image";
import { Dispatch, SetStateAction } from "react";

export default function Retry({
  setRefresh,
}: {
  setRefresh: Dispatch<SetStateAction<boolean>>;
}) {
  return (
    <div className="bg-white w-full h-dvh flex flex-col items-center justify-center text-center relative px-4">
      <FtsImage
        alt="warning"
        src="669e2e2ebbd907506e0e9269"
        width={80}
        height={80}
      />
      <p className="mt-8 font-medium text-xl">Алдаа гарлаа</p>
      <p className="mt-2 text-sm text-primary text-opacity-[.6]">
        Уучлаарай, Алдаа гарсан тул та хүр хүлээгээд дахин оролдоно уу.
      </p>
      <div className="absolute bottom-8 px-4 w-full">
        <Button
          theme="primary"
          className="font-medium"
          onClick={() => setRefresh((cur) => !cur)}
        >
          Дахин оролдох
        </Button>
      </div>
    </div>
  );
}
