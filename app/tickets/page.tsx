import { Heading } from "@/components/heading";
import TicketItem from "@/components/ticket-item";
import { initialTickets } from "@/data";

const TicketsPage = () => {
  return (
    <div className="flex-1 flex flex-col gap-y-8">
      <Heading title="Tickets" description="All your tickets in one place" />
      <div className="flex-1 flex flex-col items-center gap-y-4 animate-fade-from-top">
        {initialTickets.map((ticket) => (
          <TicketItem key={ticket.id} ticket={ticket} isDetail />
        ))}
      </div>
    </div>
  );
};

export default TicketsPage;
