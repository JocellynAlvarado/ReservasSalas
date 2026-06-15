using System.ComponentModel.DataAnnotations.Schema;


namespace backend.Models;
[Table("Reserva")]
public class Reserva
{
    public int Id { get; set; }

    public string Titulo { get; set; } = string.Empty;

    public DateTime FechaInicio { get; set; }

    public DateTime FechaFin { get; set; }

    public int? SalaId { get; set; }

    public string Solicitante { get; set; } = string.Empty;

    public string Descripcion { get; set; } = string.Empty;
}

public class ReservaDto
{

  public int Id { get; set; }

    public string Titulo { get; set; } = string.Empty;

    public DateTime FechaInicio { get; set; }

    public DateTime FechaFin { get; set; }

    public int? SalaId {get; set;}

    public string NombreSala {get; set;} = "";

    public string Solicitante { get; set; } = string.Empty;

    public string Descripcion { get; set; } = string.Empty;   
}