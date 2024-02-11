using System.Security.Cryptography;
using System.Text;

namespace Votereum.Utils
{
    public static class Hasher
    {
        public static string HashValue(string input)
        {
            var inputBytes = Encoding.UTF8.GetBytes(input);
            var inputHash = SHA256.HashData(inputBytes);
            return Convert.ToHexString(inputHash);
        }
    }
}
