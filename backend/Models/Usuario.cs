namespace backend.Models;

public class Usuario
{
    public int Id { get; set; }

    public string UsuarioAd { get; set; } = string.Empty;

    public string Nombre { get; set; } = string.Empty;

    public string? Correo { get; set; }

    public int RolId { get; set; }

    public bool Activo { get; set; } = true;

    public DateTime FechaCreacion { get; set; } =
        DateTime.Now;

    public DateTime? UltimoAcceso { get; set; }

    public Rol Rol { get; set; } = null!;
}