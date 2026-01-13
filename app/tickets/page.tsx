import clsx from "clsx";
import Link from "next/link";
import { initialTickets } from "@/data";
import { ticketPath } from "@/paths";

const TicketsPage = () => {
  return (
    <div className="flex-1 flex flex-col gap-y-8">
      <div>
        <h2 className="text-3xl font-bold tracking-tight">TicketsPage</h2>
        <p className="text-sm text-muted-foreground">
          All your tickets in one place
        </p>
      </div>
      <div className="flex-1 flex flex-col items-center gap-y-4 animate-fade-from-top">
        {initialTickets.map((ticket) => (
          <div key={ticket.id} className="w-full max-w-105 border p-4 rounded">
            <h3 className="text-lg truncate font-semibold">{ticket.title}</h3>
            <p
              className={clsx("text-sm truncate text-slate-500", {
                "line-through": ticket.status === "DONE",
              })}
            >
              {ticket.content}
            </p>
            <Link href={ticketPath(ticket.id)} className="text-sm underline">
              View Ticket
            </Link>
          </div>
        ))}
      </div>
    </div>
  );
};

export default TicketsPage;
