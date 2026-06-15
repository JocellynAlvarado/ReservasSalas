using System.DirectoryServices.Protocols;
using System.Net;

namespace backend.Services;

public class ActiveDirectoryService
{
    private const string Domain = "cistel.com.mx";
    private const string Server = "VMCIS01.cistel.com.mx";

    public bool ValidateUser(
    string username,
    string password)
    {
    try
    {
        var identifier =
            new LdapDirectoryIdentifier(
                "VMCIS01.cistel.com.mx",
                389);

        using var ldap =
            new LdapConnection(identifier);

        ldap.AuthType = AuthType.Negotiate;

        var credential =
            new NetworkCredential(
                username,
                password,
                "CISTEL");

        ldap.Bind(credential);

        Console.WriteLine("LOGIN LDAP CORRECTO");

        return true;
    }
    catch (Exception ex)
    {
        Console.WriteLine(ex.ToString());
        return false;
    }
}
}