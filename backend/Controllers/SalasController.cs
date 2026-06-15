using backend.Data;
using backend.Migrations;
using backend.Models;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;

namespace backend.Controllers;

[ApiController]
[Route("api/[controller]")]
public class SalasController : ControllerBase
{
    private readonly ApplicationDbContext _context;

    public SalasController(ApplicationDbContext context)
    {
        _context = context;
    }

    [HttpGet]
    public async Task<IActionResult> Get()
    {
        return Ok(await _context.Salas.ToListAsync());
    }

    [HttpPost]
    public async Task<IActionResult> Create(Sala sala)
    {
        _context.Salas.Add(sala);
        await _context.SaveChangesAsync();
        return Ok(sala);
    }

    [HttpPut("{id}")]
    public async Task<IActionResult> Update(int id, Sala sala)
    {
        var existing = await _context.Salas.FindAsync(id);

        if(existing == null)
        return NotFound();

        existing.Nombre = sala.Nombre;
        await _context.SaveChangesAsync();
        return Ok(existing);
    }

    [HttpDelete("{id}")]
    public async Task<IActionResult> Delete(int id)
    {
        var sala = await _context.Salas.FindAsync(id);
        if(sala == null)
        return NotFound();

        _context.Salas.Remove(sala);
        await _context .SaveChangesAsync();

        return Ok();

    }
}