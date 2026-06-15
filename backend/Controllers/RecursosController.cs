using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using backend.Data;
using backend.Models;

namespace backend.Controllers;

[ApiController]
[Route("api/[controller]")]
public class RecursosController : ControllerBase
{
    private readonly ApplicationDbContext _context;

    public RecursosController(ApplicationDbContext context)
    {
        _context = context;
    }

    // GET ALL
    [HttpGet]
    public async Task<IActionResult> Get()
    {
        var data = await _context.Recursos.ToListAsync();
        return Ok(data);
    }

    // GET BY ID
    [HttpGet("{id}")]
    public async Task<IActionResult> GetById(int id)
    {
        var recurso = await _context.Recursos.FindAsync(id);
        if (recurso == null) return NotFound();
        return Ok(recurso);
    }

    // CREATE
    [HttpPost]
    public async Task<IActionResult> Create(Recurso recurso)
    {
        recurso.Estado ??= "Activo";

        _context.Recursos.Add(recurso);
        await _context.SaveChangesAsync();

        return Ok(recurso);
    }

    // UPDATE
    [HttpPut("{id}")]
    public async Task<IActionResult> Update(int id, Recurso recurso)
    {
        var existing = await _context.Recursos.FindAsync(id);
        if (existing == null) return NotFound();

        existing.Nombre = recurso.Nombre;
        existing.Estado = recurso.Estado;

        await _context.SaveChangesAsync();

        return Ok(existing);
    }

    // DELETE
    [HttpDelete("{id}")]
    public async Task<IActionResult> Delete(int id)
    {
        var recurso = await _context.Recursos.FindAsync(id);
        if (recurso == null) return NotFound();

        _context.Recursos.Remove(recurso);
        await _context.SaveChangesAsync();

        return Ok();
    }
}