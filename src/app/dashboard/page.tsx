import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { type Ticket, type TicketStatus } from "@/lib/types";
import { cn } from "@/lib/utils";

const mockTickets: Ticket[] = [
  {
    id: "ZEN-8291",
    subject: "Cannot connect to database",
    description: "I'm getting a 'connection refused' error when trying to connect my application to the production database. This started happening this morning.",
    status: "In Progress",
    lastUpdated: "2 hours ago",
  },
  {
    id: "ZEN-7443",
    subject: "API returning 500 error on /users endpoint",
    description: "The /users endpoint is consistently returning a 500 Internal Server Error. No changes were made on our end. This is a critical issue for us.",
    status: "Open",
    lastUpdated: "1 day ago",
  },
  {
    id: "ZEN-6912",
    subject: "Billing inquiry about last month's invoice",
    description: "I have a question about a charge on our invoice from last month. Could someone from the billing team please get in touch?",
    status: "Open",
    lastUpdated: "3 days ago",
  },
  {
    id: "ZEN-5824",
    subject: "Feature request: Dark mode",
    description: "Our team would love to see a dark mode option in the dashboard. It would be easier on the eyes during late-night work sessions.",
    status: "Resolved",
    lastUpdated: "1 week ago",
  },
];

const statusColors: Record<TicketStatus, string> = {
  Open: "bg-blue-100 text-blue-800 border-blue-200",
  "In Progress": "bg-yellow-100 text-yellow-800 border-yellow-200",
  Resolved: "bg-green-100 text-green-800 border-green-200",
};

export default function DashboardPage() {
  return (
    <div className="space-y-6">
      <div className="space-y-1">
        <h1 className="text-3xl font-bold tracking-tight">Your Support Tickets</h1>
        <p className="text-muted-foreground">
          Here is an overview of your recent support requests.
        </p>
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {mockTickets.map((ticket) => (
          <Card key={ticket.id} className="flex flex-col">
            <CardHeader>
              <CardTitle className="text-lg">{ticket.subject}</CardTitle>
              <CardDescription>
                Ticket #{ticket.id} &bull; Updated {ticket.lastUpdated}
              </CardDescription>
            </CardHeader>
            <CardContent className="flex-grow">
              <p className="text-sm text-muted-foreground line-clamp-2">
                {ticket.description}
              </p>
            </CardContent>
            <CardFooter>
              <Badge
                variant="outline"
                className={cn(
                  "text-xs font-medium",
                  statusColors[ticket.status]
                )}
              >
                {ticket.status}
              </Badge>
            </CardFooter>
          </Card>
        ))}
      </div>
    </div>
  );
}
