import {
  LucideCircleCheck,
  LucideFileText,
  LucidePencilLine,
} from "lucide-react";

export const TICKET_ICONS = {
  DONE: <LucideCircleCheck />,
  IN_PROGRESS: <LucidePencilLine />,
  OPEN: <LucideFileText />,
} as const;
