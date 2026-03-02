using Acceloka.Infrastructure;
using MediatR;
using Microsoft.EntityFrameworkCore;

public record GetAllBookingsQuery() : IRequest<List<GetAllBookingsResponse>>;

public class GetAllBookingsHandler : IRequestHandler<GetAllBookingsQuery, List<GetAllBookingsResponse>>
{
    private readonly AppDbContext _context;

    public GetAllBookingsHandler(AppDbContext context)
    {
        _context = context;
    }

    public async Task<List<GetAllBookingsResponse>> Handle(GetAllBookingsQuery request, CancellationToken cancellationToken)
    {
        return await _context.BookedTickets
            .OrderByDescending(b => b.BookingDate) // Gunakan BookingDate sesuai model
            .Select(b => new GetAllBookingsResponse
            {
                BookingId = b.Id,
                // Map BookingDate (DB) ke BookedDate (Response DTO)
                BookedDate = b.BookingDate,
                TotalPrice = b.TotalPrice
            })
            .ToListAsync(cancellationToken);
    }
}