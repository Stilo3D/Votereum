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
            var sb = new StringBuilder();

            foreach (char c in normalizedString)
            {
                UnicodeCategory category = CharUnicodeInfo.GetUnicodeCategory(c);

                switch (c)
                {
                    case 'ą':
                        sb.Append('a');
                        break;
                    case 'ć':
                        sb.Append('c');
                        break;
                    case 'ę':
                        sb.Append('e');
                        break;
                    case 'ł':
                        sb.Append('l');
                        break;
                    case 'ń':
                        sb.Append('n');
                        break;
                    case 'ó':
                        sb.Append('o');
                        break;
                    case 'ś':
                        sb.Append('s');
                        break;
                    case 'ź':
                        sb.Append('z');
                        break;
                    case 'ż':
                        sb.Append('z');
                        break;
                    default:
                        if (category != UnicodeCategory.NonSpacingMark)
                        {
                            sb.Append(c);
                        }
                        break;
                }
            }

            return sb.ToString().Normalize(NormalizationForm.FormC);
        }
    }
}
