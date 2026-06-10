using backend.Models;
using Microsoft.EntityFrameworkCore;

namespace backend.Data;

public class ApplicationDbContext : DbContext
{
    public ApplicationDbContext(
        DbContextOptions<ApplicationDbContext> options)
        : base(options)
    {
    }

    public DbSet<Reserva> Reservas => Set<Reserva>();

    public DbSet<Sala> Salas => Set<Sala>();

    public DbSet<Recurso> Recursos => Set<Recurso>();
}