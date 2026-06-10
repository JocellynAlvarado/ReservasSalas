using System.ComponentModel.DataAnnotations.Schema;

namespace backend.Models;

[Table("Sala")]
public class Sala
{
    public int Id { get; set; }

    public string Nombre { get; set; } = string.Empty;

    //public int Capacidad { get; set; }
}