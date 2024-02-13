using Sprache;
using System.Diagnostics.Metrics;
using System.Drawing.Printing;
using System.Xml.Linq;
using iTextSharp.text.pdf;
using iTextSharp.text;
using Votereum.Models.Dtos;
using Microsoft.EntityFrameworkCore.Metadata.Internal;
using Microsoft.AspNetCore.Http.HttpResults;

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
                    Font header1Font = new Font(baseFontBold, 28, Font.BOLD);
                    Font header2Font = new Font(baseFontBold, 24, Font.BOLD);
                    Font header3Font = new Font(baseFontBold, 20, Font.BOLD);
                    Font header4Font = new Font(baseFontBold, 16, Font.BOLD);
                    Paragraph header1 = new Paragraph(details.VotingNumber, header1Font);
                    Paragraph header2 = new Paragraph(details.Name, header2Font);
                    Paragraph header3 = new Paragraph(details.SessionName, header3Font);
                    Paragraph header4 = new Paragraph(details.SessionDate, header4Font);
                    header1.Alignment = Element.ALIGN_CENTER;
                    header2.Alignment = Element.ALIGN_CENTER;
                    header3.Alignment = Element.ALIGN_CENTER;
                    header4.Alignment = Element.ALIGN_CENTER;
                    document.Add(header1);
                    document.Add(header2);
                    document.Add(header3);
                    document.Add(header4);

                    // Space between header
                    Paragraph spacing = new Paragraph();
                    spacing.SpacingAfter = 20f;
                    document.Add(spacing);

                    Font dataFont = new Font(baseFont, 20);
                    //Add table with votes amount
                    PdfPTable dataTable = new PdfPTable(2);

                    // Table headers
                    Font headtableFont = new Font(baseFont, 16, Font.BOLD);
                    headtableFont.Color = BaseColor.WHITE;
                    PdfPCell headerCell1 = new PdfPCell(new Phrase(details.OptionsHeader, headtableFont));
                    PdfPCell headerCell2 = new PdfPCell(new Phrase(details.ResultHeader, headtableFont));
                    headerCell1.HorizontalAlignment = Element.ALIGN_CENTER;
                    headerCell1.VerticalAlignment = Element.ALIGN_MIDDLE;
                    headerCell1.BackgroundColor = BaseColor.BLACK;
                    headerCell1.FixedHeight = 40f;

                    headerCell2.HorizontalAlignment = Element.ALIGN_CENTER;
                    headerCell2.VerticalAlignment = Element.ALIGN_MIDDLE;
                    headerCell2.BackgroundColor = BaseColor.BLACK;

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

                    Font header5Font = new Font(baseFontBold, 12);
                    Paragraph header5 = new Paragraph(details.Resolution, header5Font);
                    header5.Alignment = Element.ALIGN_CENTER;
                    document.Add(header5);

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
                            PdfPCell cell1 = new PdfPCell(new Phrase(details.NamedColumn1, headtableFont));
                            PdfPCell cell2 = new PdfPCell(new Phrase(details.NamedColumn2, headtableFont));

                            cell1.HorizontalAlignment = Element.ALIGN_CENTER;
                            cell1.VerticalAlignment = Element.ALIGN_MIDDLE;
                            cell1.BackgroundColor = BaseColor.BLACK;
                            cell1.FixedHeight = 25f;
                            cell1.NoWrap = true;

                            cell2.HorizontalAlignment = Element.ALIGN_CENTER;
                            cell2.VerticalAlignment = Element.ALIGN_MIDDLE;
                            cell2.BackgroundColor = BaseColor.BLACK;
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
                        var mod = details.Votes.Count % 4;
                        if (mod != 0)
                        {
                            var amount = 4 - mod;
                            for (int i = 0; i < amount; i++)
                            {
                                PdfPCell cell1 = new PdfPCell(new Phrase("", dataFont));
                                PdfPCell cell2 = new PdfPCell(new Phrase("", resultFont));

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
                    ct2.SetSimpleColumn(new Phrase(details.Signature, font), x, y - fontSize - marginBetweenTexts, x + totalWidth + 2, 0, fontSize, Element.ALIGN_RIGHT);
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

