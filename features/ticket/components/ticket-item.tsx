import clsx from "clsx";
import { LucideSquareArrowOutUpRight } from "lucide-react";
import Link from "next/link";
import React from "react";
import { TICKET_ICONS } from "@/features/ticket/components/constants";
import { Ticket } from "@/features/ticket/components/type";
import { ticketPath } from "@/paths";
import { Button } from "../../../components/ui/button";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "../../../components/ui/card";

type TicketItemProps = {
  ticket: Ticket;
  isDetail?: boolean;
};

const TicketItem = ({ ticket, isDetail = false }: TicketItemProps) => {
  const detailButton = (
    <Button variant="outline" size="icon" asChild>
      <Link href={ticketPath(ticket.id)}>
        <LucideSquareArrowOutUpRight className="h-4 w-4" />
      </Link>
    </Button>
  );

  return (
    <div
      className={clsx(
        "w-full flex gap-x-2",
        isDetail ? "max-w-[420px]" : "max-w-[580px]",
      )}
    >
      <Card className="w-full">
        <CardHeader>
          <CardTitle className="flex gap-x-2 ">
            <span>{TICKET_ICONS[ticket.status]}</span>
            <span className="truncate">{ticket.title}</span>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <span
            className={clsx(
              "whitespace-break-spaces",
              isDetail && "line-clamp-3",
            )}
          >
            {ticket.content}
          </span>
        </CardContent>
      </Card>
      {isDetail && <div className="flex flex-col gap-y-1">{detailButton}</div>}
    </div>
  );
};

export default TicketItem;
