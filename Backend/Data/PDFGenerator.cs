using Sprache;
using System.Diagnostics.Metrics;
using System.Drawing.Printing;
using System.Xml.Linq;
using iTextSharp.text.pdf;
using iTextSharp.text;
using Votereum.Models.Dtos;
using Microsoft.EntityFrameworkCore.Metadata.Internal;

namespace Votereum.Data
{
    public static class PDFGenerator
    {
        public static byte[] PDFGenerate(List<ResultDto> data, PDFGenerateDto details)//type 0 - Kandydat 1- Opcja
        {
            using (MemoryStream memoryStream = new MemoryStream())
            {
                Document document = new Document();

                try
                {
                    PdfWriter writer = PdfWriter.GetInstance(document, memoryStream);
                    document.SetPageSize(PageSize.A4);
                    document.Open();

                    //Two fonts with polish characters
                    BaseFont baseFont = BaseFont.CreateFont(BaseFont.HELVETICA, BaseFont.CP1257, BaseFont.EMBEDDED);
                    BaseFont baseFontBold =
                        BaseFont.CreateFont(BaseFont.HELVETICA_BOLD, BaseFont.CP1257, BaseFont.EMBEDDED);

                    // Document Header
                    Font headerFont = new Font(baseFontBold, 32, Font.BOLD);
                    Paragraph header = new Paragraph(details.Name, headerFont);
                    header.Alignment = Element.ALIGN_CENTER;
                    document.Add(header);

                    // Space between header
                    Paragraph spacing = new Paragraph();
                    spacing.SpacingAfter = 20f;
                    document.Add(spacing);

                    Font dataFont = new Font(baseFont, 20);
                    // Dodaj tabelę z danymi przesyłek
                    PdfPTable dataTable = new PdfPTable(2);

                    // Utwórz nagłówki tabeli
                    Font headtableFont = new Font(baseFont, 20, Font.BOLD);

                    PdfPCell headerCell1 = new PdfPCell(new Phrase(details.OptionsHeader, headtableFont));
                    PdfPCell headerCell2 = new PdfPCell(new Phrase(details.ResultHeader, headtableFont));

                    // Ustaw styl czcionki dla nagłówków
                    headerCell1.HorizontalAlignment = Element.ALIGN_CENTER;
                    headerCell1.VerticalAlignment = Element.ALIGN_MIDDLE;
                    headerCell1.BackgroundColor = new BaseColor(11, 184, 167);
                    headerCell1.FixedHeight = 40f;

                    headerCell2.HorizontalAlignment = Element.ALIGN_CENTER;
                    headerCell2.VerticalAlignment = Element.ALIGN_MIDDLE;
                    headerCell2.BackgroundColor = new BaseColor(11, 184, 167);

                    // Dodaj nagłówki do tabeli
                    dataTable.AddCell(headerCell1);
                    dataTable.AddCell(headerCell2);

                    foreach (var row in data)
                    {
                        PdfPCell nameCell =
                            new PdfPCell(new Phrase(row.Name, dataFont));
                        nameCell.HorizontalAlignment = Element.ALIGN_CENTER;
                        nameCell.VerticalAlignment = Element.ALIGN_MIDDLE;
                        nameCell.FixedHeight = 50f;

                        PdfPCell resultCell =
                            new PdfPCell(new Phrase(row.Result.ToString() + " " + row.ResultType, dataFont));
                        resultCell.HorizontalAlignment = Element.ALIGN_CENTER;
                        resultCell.VerticalAlignment = Element.ALIGN_MIDDLE;
                        resultCell.FixedHeight = 50f;

                        dataTable.AddCell((PdfPCell)nameCell);
                        dataTable.AddCell((PdfPCell)resultCell);
                    }

                    document.Add(dataTable);
                    document.Add(new Paragraph("\n\n"));

                    //Named Results
                    if (details.IsPublic && details.Votes != null)
                    {
                        int totalColumns = 12;
                        float rowHeight = 20f;
                        PdfPTable table = new PdfPTable(totalColumns);
                        table.TotalWidth = document.PageSize.Width - document.LeftMargin - document.RightMargin;
                        table.LockedWidth = true;
                        dataFont = new Font(baseFont, 12);
                        var resultFont = new Font(baseFont, 8);
                        for (int i = 0; i < totalColumns; i += 3)
                        {
                            // Dodawanie dwóch kolumn do wiersza
                            PdfPCell cell1 = new PdfPCell(new Phrase("Osoba", headtableFont));
                            PdfPCell cell2 = new PdfPCell(new Phrase("Głos", headtableFont));
                            cell1.HorizontalAlignment = Element.ALIGN_CENTER;
                            cell1.VerticalAlignment = Element.ALIGN_MIDDLE;
                            cell1.BackgroundColor = new BaseColor(11, 184, 167);
                            cell1.FixedHeight = 20f;
                            cell1.NoWrap = true;

                            cell2.HorizontalAlignment = Element.ALIGN_CENTER;
                            cell2.VerticalAlignment = Element.ALIGN_MIDDLE;
                            cell2.BackgroundColor = new BaseColor(11, 184, 167);
                            cell2.NoWrap = true;

                            cell1.Colspan = 2;
                            cell2.Colspan = 1;

                            table.AddCell(cell1);
                            table.AddCell(cell2);
                        }
                        foreach (var row in details.Votes)
                        {
                            PdfPCell cell1 = new PdfPCell(new Phrase(row.Item1, dataFont));
                            PdfPCell cell2 = new PdfPCell(new Phrase(row.Item2, resultFont));

                            cell1.HorizontalAlignment = Element.ALIGN_CENTER;
                            cell1.VerticalAlignment = Element.ALIGN_MIDDLE;
                            cell1.FixedHeight = 40f;
                            cell1.Colspan = 2;

                            cell2.HorizontalAlignment = Element.ALIGN_CENTER;
                            cell2.VerticalAlignment = Element.ALIGN_MIDDLE;
                            cell2.Colspan = 1; 


                            table.AddCell(cell1);
                            table.AddCell(cell2);
                        }

                        document.Add(table);
                    }

                    //Signature Issuer
                    float fontSize = 14;
                    float marginBetweenTexts = 10f;
                    Font font = new Font(baseFont, fontSize, Font.BOLD);
                    PdfContentByte contentByte = writer.DirectContent;
                    float text1Width = baseFont.GetWidthPoint(details.Position, fontSize);
                    float text2Width = baseFont.GetWidthPoint(details.Signature, fontSize);
                    float totalWidth = Math.Max(text1Width, text2Width);

                    float x = document.PageSize.Width - document.RightMargin - text1Width - 10f;
                    float y = document.BottomMargin + font.GetCalculatedLeading(5f);

                    contentByte.BeginText();
                    contentByte.SetFontAndSize(baseFont, fontSize);

                    ColumnText ct1 = new ColumnText(contentByte);
                    ct1.SetSimpleColumn(new Phrase(details.Position, font), x, y, document.PageSize.Width - document.RightMargin, 0, fontSize, Element.ALIGN_RIGHT);
                    ct1.Go();

                    ColumnText ct2 = new ColumnText(contentByte);
                    ct2.SetSimpleColumn(new Phrase(details.Signature, font), x, y - fontSize - marginBetweenTexts, x + totalWidth+2, 0, fontSize, Element.ALIGN_RIGHT);
                    ct2.Go();

                    contentByte.EndText();



                }
                catch (IOException)
                {
                    //MessageBox.Show"Dokument jest otwarty");
                    throw;
                }
                catch
                {
                    //MessageBox.Show("Coś poszlo nie tak");
                    throw;
                }
                finally
                {
                    document.Close();
                }

                return memoryStream.ToArray();
            }
        }
    }
}

