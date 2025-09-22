type LoaderType = "success" | "failed" | "loading";

type LoaderProps = {
  status: LoaderType;
  className?: string;
};
