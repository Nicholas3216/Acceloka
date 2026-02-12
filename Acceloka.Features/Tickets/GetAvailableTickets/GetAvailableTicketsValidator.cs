using FluentValidation;

namespace Acceloka.Features.Tickets.GetAvailableTickets;

public class GetAvailableTicketsValidator : AbstractValidator<GetAvailableTicketsQuery>
{
    public GetAvailableTicketsValidator()
    {
        RuleFor(x => x.MaxPrice)
            .GreaterThanOrEqualTo(0)
            .When(x => x.MaxPrice.HasValue);

        RuleFor(x => x.MaxEventDate)
            .GreaterThanOrEqualTo(x => x.MinEventDate)
            .When(x => x.MinEventDate.HasValue && x.MaxEventDate.HasValue);
    }
}