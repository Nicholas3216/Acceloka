using Acceloka.Infrastructure;
using MediatR;
using Microsoft.EntityFrameworkCore;

namespace Acceloka.Features.Tickets.GetAvailableTickets;

public class GetAvailableTicketsHandler : IRequestHandler<GetAvailableTicketsQuery, List<GetAvailableTicketsResponse>>
{
    private readonly AppDbContext _context;

    public GetAvailableTicketsHandler(AppDbContext context) => _context = context;

    public async Task<List<GetAvailableTicketsResponse>> Handle(GetAvailableTicketsQuery request, CancellationToken cancellationToken)
    {
        var query = _context.Tickets.AsQueryable().Where(t => t.Quota > 0);

        if (!string.IsNullOrEmpty(request.CategoryName))
            query = query.Where(t => t.CategoryName.Contains(request.CategoryName));

        if (!string.IsNullOrEmpty(request.TicketCode))
            query = query.Where(t => t.Code == request.TicketCode);

        if (request.MaxPrice.HasValue)
            query = query.Where(t => t.Price <= request.MaxPrice);

        return await query.Select(t => new GetAvailableTicketsResponse
        {
            EventDate = t.EventDate,
            Quota = t.Quota,
            TicketCode = t.Code,
            TicketName = t.Name,
            CategoryName = t.CategoryName,
            Price = t.Price
        }).ToListAsync(cancellationToken);
    }
}