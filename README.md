# Labspace • Class 9 science

Open index.html in Chrome or Edge with WebGL enabled. For the shared catalogue use the hosted site or local server. The offline copy includes the 28 built-in activities only.

## Students

Choose a subject, select a practical and read the method and safety tabs. Drag to rotate the bench. Use the main action to progress, then record a reading. Changing inputs resets the trial. The notebook stays in that browser and is shared by anyone using that browser profile. Export CSV before clearing data. Use no personal information on shared devices.

## Teachers

Choose Teacher, select a simulation, adapt all six fields, save a draft and preview it. The original model still determines the apparatus and maths. Export JSON to move a draft to a different browser. Import only reviewed material. New physics or apparatus requires code.

## Administrators

Run `node admin.mjs` with Node 20 or newer in this folder. Use a private browser window to open http://127.0.0.1:8791/manage as admin with the random temporary password printed in your terminal. Keep it private. The service binds only to loopback. Do not expose it through a tunnel or forward its port. Close the private window and stop the process with Ctrl+C to revoke the password.

To import drafts, open http://127.0.0.1:8791/ in the same private session. Use Teacher to import and save each lesson, then reload /manage. Select the visible labs and drafts, prepare the catalogue and save locally. To share these changes, use the GitHub editor link and replace catalog.json with the prepared JSON. Review the diff and commit. GitHub handles authentication and write permissions. Enable two-factor authentication and restrict repository access. Everything committed is public. Hiding a lesson only removes it from the student menu.

## Sources and scope

Activities 1–13 follow the [CBSE Class IX standard Science list, page 19](https://cbseacademic.nic.in/web_material/CurriculumMain27/SecPart1/ScienceSt_SecP1_2026-27.pdf#page=19). The [CBSE Tuts index](https://www.cbsetuts.com/ncert-class-9-science-lab-manual/) is supplementary. Its physics topics are covered by 10 and 14–18, chemistry by 1–3 and 19–22, biology by 4, 5, 8 and 23–28. The density and buoyancy models also draw on the supplied school handouts. The unit gf denotes gram-force. The simulation uses idealised values, simplified drawings and accelerated or slowed time. It does not replace supervised work in school.

Three.js is distributed under the MIT licence in LICENSE.txt.
