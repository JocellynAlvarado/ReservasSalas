using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using backend.Data;
using backend.Models;

namespace backend.Controllers;

[ApiController]
[Route("api/[controller]")]
public class ReservasController : ControllerBase
{
    private readonly ApplicationDbContext _context;

    public ReservasController(ApplicationDbContext context)
    {
        _context = context;
    }

    [HttpGet]
    public async Task<IActionResult> Get()
    {
        var reservas = await _context.Reservas.ToListAsync();
        var salas = await _context.Salas.ToHashSetAsync();

        var resultado = reservas.Select(r => new ReservaDto
        {
            Id = r.Id,
    Titulo = r.Titulo,
    FechaInicio = r.FechaInicio,
    FechaFin = r.FechaFin,
    SalaId = r.SalaId,
    NombreSala = salas
        .FirstOrDefault(s => s.Id == r.SalaId)?.Nombre ?? "",
    Solicitante = r.Solicitante,
    Descripcion = r.Descripcion
});
        return Ok(resultado);
    }

    [HttpPost]
    public async Task<IActionResult> Create(Reserva reserva)
    {
        _context.Reservas.Add(reserva);
        await _context.SaveChangesAsync();
        return Ok(reserva);
    }
    
    [HttpPut("{id}")]
    public async Task<IActionResult> Update(
        int id, 
        Reserva reserva
    )
    {
        
        var existing = 
        await _context.Reservas.FindAsync(id); 
        if (existing == null) 
        return NotFound(); 
        
        existing.Titulo = reserva.Titulo; 
        existing.FechaInicio = reserva.FechaInicio; 
        existing.FechaFin = reserva.FechaFin; 
        existing.SalaId = reserva.SalaId; 
        existing.Solicitante = reserva.Solicitante; 
        existing.Descripcion = reserva.Descripcion; 
        await _context.SaveChangesAsync(); 
        return Ok(existing);
    }


    [HttpDelete("{id}")] 
    public async Task<IActionResult> 
    Delete(int id) 
    { var reserva = await _context.Reservas.FindAsync(id); 
    if (reserva == null) return NotFound(); 
    _context.Reservas.Remove(reserva); 
    await _context.SaveChangesAsync(); 
    return Ok(); }
}