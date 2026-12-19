import { Box, type BoxProps } from "@chakra-ui/react";
import type { CSSProperties } from "react";
import { useReveal } from "@/hooks/use-reveal";

type Props = BoxProps & {
  delay?: number;
  variant?: "rise" | "fade" | "zoom";
};

export function Reveal({ delay = 0, variant = "rise", style, ...rest }: Props) {
  const [ref, visible] = useReveal<HTMLDivElement>();

  return (
    <Box
      ref={ref}
      data-reveal={variant}
      data-visible={visible ? "true" : "false"}
      style={{ ...style, "--reveal-delay": delay } as CSSProperties}
      {...rest}
    />
  );
}
