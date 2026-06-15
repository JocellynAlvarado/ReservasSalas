using System.ComponentModel.DataAnnotations.Schema;

namespace backend.Models;


[Table("Recurso")]
public class Recurso
{
    public int Id { get; set; }

    public string Nombre { get; set; } = string.Empty;

    public string? Estado { get; set; } = "Disponible";
}