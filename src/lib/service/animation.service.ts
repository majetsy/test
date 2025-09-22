import { CONFIG } from "../common";
export function animate(props: Paths) {
  const previos = CONFIG.PAGESTACK.findIndex(
    (stack) => stack === props.previous
  );
  const next = CONFIG.PAGESTACK.findIndex((stack) => stack === props.current);

  const input = previos <= next ? "right" : "left";
  return `transition-${input}-in`;
}
