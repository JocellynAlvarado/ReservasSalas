using Microsoft.AspNetCore.Mvc;
using backend.Models;
using backend.Services;

namespace backend.Controllers;

[ApiController]
[Route("[controller]")]
public class AuthController : ControllerBase
{
    private readonly ActiveDirectoryService _ad;

    public AuthController(
        ActiveDirectoryService ad)
    {
        _ad = ad;
    }

    [HttpPost("login")]
    public IActionResult Login(
        [FromBody] LoginRequest request)
    {
        var valid =
            _ad.ValidateUser(
                request.Usuario,
                request.Password);

        if (!valid)
        {
            return Unauthorized(new
            {
                message =
                    "Usuario o contraseña incorrectos"
            });
        }

        // return Ok(new
        // {
        //     message = "Login correcto"
        // });
        var nombre = _ad.GetUserName(request.Usuario);

        return Ok(new
        {
            message = "Login correcto",
            usuario = request.Usuario,
            nombre = nombre
        });
    }
}