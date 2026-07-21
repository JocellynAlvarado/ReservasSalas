using backend.Data;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;

namespace backend.Controllers;

[ApiController]
[Route("[controller]")]
public class DashboardController : ControllerBase
{
    private readonly ApplicationDbContext _context;

    public DashboardController(ApplicationDbContext context)
    {
        _context = context;
    }


    [HttpGet]
    public async Task<IActionResult> Get()
    {
        var hoy = DateTime.Today;
        var manana = hoy.AddDays(1);


        var totalSalas = await _context.Salas.CountAsync();


        var totalRecursos = await _context.Recursos.CountAsync();


        var reservasHoy = await _context.Reservas
            .Where(r => r.FechaInicio >= hoy &&
                        r.FechaInicio < manana)
            .CountAsync();


        var proximasReservas = await _context.Reservas
            .Where(r => r.FechaInicio >= DateTime.Now)
            .OrderBy(r => r.FechaInicio)
            .Take(5)
            .Select(r => new
            {
                titulo = r.Titulo,
                fechaInicio = r.FechaInicio,
                fechaFin = r.FechaFin,
                solicitante = r.Solicitante
            })
            .ToListAsync();


        return Ok(new
        {
            totalSalas,
            totalRecursos,
            reservasHoy,
            proximasReservas
        });
    }
}