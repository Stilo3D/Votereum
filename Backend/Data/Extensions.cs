using System.Globalization;
using System.Text;

namespace Votereum.Data
{
    public static partial class Extensions
    {
        /// <summary>
        ///     A string extension method that removes the diacritics character from the strings.
        /// </summary>
        /// <param name="this">The @this to act on.</param>
        /// <returns>The string without diacritics character.</returns>
        public static string RemoveDiacritics(this string @this)
        {
            string normalizedString = @this.Normalize(NormalizationForm.FormD).ToLower();
            char newChar;
            var sb = new StringBuilder();

            foreach (char c in normalizedString)
            {
                UnicodeCategory category = CharUnicodeInfo.GetUnicodeCategory(c);
                newChar =   (c == 'ą') ? 'a' :
                            (c == 'ę') ? 'e' :
                            (c == 'ć') ? 'c' :
                            (c == 'ł') ? 'l' :
                            (c == 'ń') ? 'n' :
                            (c == 'ó') ? 'o' :
                            (c == 'ś') ? 's' :
                            (c == 'ż' || c == 'ż') ? 'z' : c;
                if (category != UnicodeCategory.NonSpacingMark)
                {
                    sb.Append(newChar);
                }
            }

            return sb.ToString().Normalize(NormalizationForm.FormC);
        }
    }
}
