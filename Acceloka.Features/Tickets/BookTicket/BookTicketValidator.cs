using FluentValidation;

namespace Acceloka.Features.Tickets.BookTicket;

public class BookTicketValidator : AbstractValidator<BookTicketRequest>
{
    public BookTicketValidator()
    {
        RuleFor(x => x.Tickets)
            .NotEmpty().WithMessage("At least one ticket must be selected.");

        RuleForEach(x => x.Tickets).ChildRules(ticket =>
        {
            ticket.RuleFor(t => t.TicketCode)
                .NotEmpty().WithMessage("Ticket code is required.");

            ticket.RuleFor(t => t.Quantity)
                .GreaterThan(0).WithMessage("Quantity must be at least 1.");
        });
    }
}