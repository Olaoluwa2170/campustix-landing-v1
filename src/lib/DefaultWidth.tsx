import { cn } from "@/lib/utils";
import React from "react";

type DefaultWidthT = {
  children: React.ReactNode;
  className?: string;
};

const DefaultWidth: React.FC<DefaultWidthT> = ({ children, className }) => {
  return (
    <div className={cn("mx-auto w-full max-w-[90vw] md:max-w-[70vw]", className)}>
      {children}
    </div>
  );
};

export default DefaultWidth;
