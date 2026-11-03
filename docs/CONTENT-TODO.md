# Owner content still needed

Education, employment, research methods, tools, languages, email, and LinkedIn have been populated from the owner-supplied CV and subsequent owner updates. A sanitized downloadable PDF is available, and `/cv/` renders the same data as a printable HTML CV. The code and layout support these remaining additions without redesigning the site.

| Item                                                                  | Where to add it            | Current public behavior                                                                            |
| --------------------------------------------------------------------- | -------------------------- | -------------------------------------------------------------------------------------------------- |
| Approved articles                                                     | `src/content/mywritings/`  | Honest empty state; RSS exists with no items                                                       |
| Your original research notes                                          | `src/content/notes/`       | No note or quotation is published                                                                  |
| Certificates: exact titles, issuers, and dates                        | `src/content/credentials/` | `/credentials/` shows a neutral empty message. CV and About omit the section until an entry exists |
| Detailed research analyses, findings, publications, posters, datasets | research collection        | CV-sourced context and methods; no invented outcomes                                               |

The CV mentions animal-model research certification without its title, institution, or date, so it has not been turned into a credential entry. The English IELTS score appears under Languages without an invented exam date or certificate link.

The research spotlight states the thesis question and the documented analysis contribution, but candidate-level results, figures, and any outputs still need owner-supplied, validated material before they are added.

The earlier September 2026 PDF was compared with the site on 4 October 2026, before the November employment corrections. Education, exchange, graduate research, and internship dates matched. The PDF still titles the A Coruña period as a B.Sc. line; the site keeps it as exchange study, not a second degree. The PDF also includes a BSc GPA of 2.68, an English level of “Proficient,” and screen details (2,981 genes, 10 sgRNAs per gene, plus named pathways) that are not on the public research page. Confirm those before adding them. That earlier check did not regenerate the PDF.

On 3 November 2026, the owner corrected Ecegen to March to October 2026 and added Phegenix, Co-Founder / Bioinformatics Engineer, October 2026 to present. The website profile and downloadable PDF reflect these updates. The public PDF was regenerated from the CV source with the telephone field removed.

For CV updates, replace the sanitized PDF in `public/cv/` and update `src/data/profile.ts` together; `/cv/` will pick up the change. Keep telephone numbers, private addresses, IDs, signatures, private QR codes, and unnecessary personal information out of public assets. The supplied original remains outside the repository, unchanged.

Draft templates contain authoring examples, not publishable personal statements. Review and replace their full contents before publishing. Never add real sensitive content to a draft assuming Git protects it: a public source repository can expose draft files even though the generated website does not.
