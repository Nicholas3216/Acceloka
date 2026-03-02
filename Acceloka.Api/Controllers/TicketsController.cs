using Acceloka.Features.Tickets.GetAvailableTickets;
using Acceloka.Features.Tickets.BookTicket;
using Acceloka.Features.Tickets.GetBookedTicket;
using Acceloka.Features.Tickets.UpdateBooking;
using Acceloka.Features.Tickets.RevokeTicket;
using MediatR;
using Microsoft.AspNetCore.Mvc;

namespace Acceloka.Controllers;

[ApiController]
[Route("api/v1")]
public class TicketsController : ControllerBase
{
    private readonly IMediator _mediator;

    public TicketsController(IMediator mediator) => _mediator = mediator;

    [HttpGet("get-available-ticket")]
    public async Task<IActionResult> GetAvailableTickets([FromQuery] GetAvailableTicketsQuery query)
    {
        var result = await _mediator.Send(query);
        return Ok(result);
    }

    [HttpPost("book-ticket")]
    public async Task<IActionResult> BookTicket([FromBody] BookTicketRequest request)
    {
        var result = await _mediator.Send(request);
        return Ok(result);
    }

    [HttpGet("get-booked-ticket/{id}")]
    public async Task<IActionResult> GetBookedTicket(int id)
    {
        var result = await _mediator.Send(new GetBookedTicketQuery { BookingId = id });

        if (result == null)
            return NotFound(new { Message = $"Booking ID {id} not found." });

        return Ok(result);
    }

    [HttpGet("get-all-bookings")]
    public async Task<IActionResult> GetAllBookings()
    {
        var result = await _mediator.Send(new GetAllBookingsQuery());

        return Ok(result);  
    }

    [HttpPut("edit-booked-ticket/{bookedTicketId}")]
    public async Task<IActionResult> EditBookedTicket(int bookedTicketId, [FromBody] UpdateBookingCommand command)
    {
        try
        {
            command.BookingId = bookedTicketId;

            var result = await _mediator.Send(command);

            return Ok(result);
        }
        catch (Exception ex)
        {
            return BadRequest(new
            {
                type = "https://tools.ietf.org/html/rfc9110#section-15.5.1",
                title = "Validation Error",
                status = 400,
                detail = ex.Message
            });
        }
    }

    [HttpDelete("revoke-ticket/{bookedTicketId}/{kodeTicket}/{qty}")]
    public async Task<IActionResult> RevokeTicket(int bookedTicketId, string kodeTicket, int qty)
    {
        try
        {
            var result = await _mediator.Send(new RevokeTicketCommand
            {
                BookedTicketId = bookedTicketId,
                TicketCode = kodeTicket,
                Qty = qty
            });

            return Ok(result);
        }
        catch (Exception ex)
        {
            return BadRequest(new
            {
                type = "https://tools.ietf.org/html/rfc9110#section-15.5.1",
                title = "Validation Error",
                status = 400,
                detail = ex.Message
            });
        }
    }
}