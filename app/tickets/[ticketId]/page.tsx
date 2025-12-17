import { initialTickets } from "@/data";

type TicketPageProps = {
  params: { ticketId: string };
};

const TICKET_ICONS = {
  DONE: "✅",
  IN_PROGRESS: "🚧",
  OPEN: "🟢",
} as const;

const TicketPage = async ({ params }: TicketPageProps) => {
  const { ticketId } = await params;
  const ticket = initialTickets.find((t) => t.id === ticketId);
  if (ticket == null) {
    return <div>Ticket not found</div>;
  }
  return (
    <div>
      <div>{TICKET_ICONS[ticket.status]}</div>
      <h2 className="text-lg">{ticket.title}</h2>
      <p className="text-sm">{ticket.content}</p>
    </div>
  );
};

export default TicketPage;
