using System.DirectoryServices.Protocols;
using System.Net;

namespace backend.Services;

public class ActiveDirectoryService
{
    private const string Domain = "cistel.com.mx";
    private const string Server = "VMCIS01.cistel.com.mx";

    public bool ValidateUser(string username, string password)
    {
        try
        {
            var identifier =
                new LdapDirectoryIdentifier(
                    Server,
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

            return true;
        }
        catch
        {
            return false;
        }
    }


    public string GetUserName(string username)
    {
        try
        {
            var identifier =
                new LdapDirectoryIdentifier(
                    Server,
                    389);

            using var ldap =
                new LdapConnection(identifier);

            ldap.AuthType = AuthType.Negotiate;

            // Cuenta de servicio o usuario que pueda consultar AD
            var credential =
                new NetworkCredential(
                    "usuario_consulta",
                    "password_consulta",
                    "CISTEL");

            ldap.Bind(credential);


            var request = new SearchRequest(
                "DC=cistel,DC=com,DC=mx",
                $"(sAMAccountName={username})",
                SearchScope.Subtree,
                "displayName");


            var response =
                (SearchResponse)ldap.SendRequest(request);


            if (response.Entries.Count > 0)
            {
                var entry = response.Entries[0];

                if (entry.Attributes["displayName"] != null)
                {
                    return entry.Attributes["displayName"][0]
                        .ToString();
                }
            }

            return username;
        }
        catch
        {
            return username;
        }
    }
}