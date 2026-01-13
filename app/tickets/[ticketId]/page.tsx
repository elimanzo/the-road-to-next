import { initialTickets } from "@/data";
import { TICKET_ICONS } from "../page";

type TicketPageProps = {
  params: { ticketId: string };
};

const TicketPage = async ({ params }: TicketPageProps) => {
  const { ticketId } = await params;
  const ticket = initialTickets.find((t) => t.id === ticketId);
  if (ticket == null) {
    return <div>Ticket not found</div>;
  }
  return (
    <div>
      {TICKET_ICONS[ticket.status]}
      <h2 className="text-lg">{ticket.title}</h2>
      <p className="text-sm">{ticket.content}</p>
    </div>
  );
};

export default TicketPage;
