import{j as e}from"./ui-CODWdxmS.js";import{r}from"./vendor-DU8b7Rjc.js";import{c as p,S as h,e as s}from"./index-wG--S7Xt.js";import{I as a,T as x}from"./textarea-tW0RIhQN.js";import{a as b}from"./router-D8obkaQW.js";import{A as f}from"./arrow-left-BXSWYzzR.js";/**
 * @license lucide-react v0.462.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const g=p("Printer",[["path",{d:"M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2",key:"143wyd"}],["path",{d:"M6 9V3a1 1 0 0 1 1-1h10a1 1 0 0 1 1 1v6",key:"1itne7"}],["rect",{x:"6",y:"14",width:"12",height:"8",rx:"1",key:"1ue0tg"}]]),k=()=>{const o=b(),[i,l]=r.useState({studentName:"",rotationDates:"",personalInterest:""});r.useEffect(()=>{document.title="Clinical Rotation Form - Internal Medicine and Cardiology",window.scrollTo(0,0)},[]);const c=()=>{window.print()},n=(t,m)=>{l(d=>({...d,[t]:m}))};return e.jsxs("div",{className:"bg-white print:bg-white print:relative print-root clinical-form-zoom",children:[e.jsx(h,{title:"Clinical Rotation Application | Kissimmee, Osceola FL",description:"Apply for a clinical rotation in Kissimmee, Osceola County FL. Real-world internal medicine and cardiology training with HCA-affiliated leadership.",path:"/clinical-rotation-form",crumbs:[{name:"Home",path:"/"},{name:"Clinical Rotation Application",path:"/clinical-rotation-form"}],schema:{"@context":"https://schema.org","@type":"WebPage",name:"Clinical Rotation Application",inLanguage:"en-US"}}),e.jsx("style",{children:`
          .clinical-form-zoom {
            transform: scale(1.3);
            transform-origin: top center;
            width: 76.92%;
            margin: 0 auto;
          }

          @media print {
            @page {
              margin: 0.3in;
              size: letter;
            }
            html, body {
              margin: 0 !important;
              padding: 0 !important;
              -webkit-print-color-adjust: exact;
              print-color-adjust: exact;
            }
            .clinical-form-zoom {
              transform: none !important;
              width: 100% !important;
              margin: 0 !important;
            }
            .print-root {
              font-size: 11px !important;
              line-height: 1.4 !important;
            }
            .print-watermark::before {
              content: "UNOFFICIAL COPY";
              position: fixed;
              top: 50%;
              left: 50%;
              transform: translate(-50%, -50%) rotate(-45deg);
              font-size: 80px;
              color: rgba(0,0,0,0.06);
              font-weight: 900;
              white-space: nowrap;
              pointer-events: none;
              z-index: 9999;
            }
            .mb-2, .mb-3, .mb-4 { margin-bottom: 0.35rem !important; }
            .mb-6 { margin-bottom: 0.5rem !important; }
            .p-2, .p-3, .p-4 { padding: 0.3rem !important; }
            .p-6 { padding: 0.4rem !important; }
            .space-y-2 > * + *, .space-y-3 > * + * { margin-top: 0.25rem !important; }
            .page-one {
              page-break-after: always;
              break-after: page;
              min-height: calc(100vh - 0.6in);
            }
            .page-two {
              page-break-before: always;
              break-before: page;
              min-height: calc(100vh - 0.6in);
            }
            ul {
              margin: 0.3rem 0 !important;
              padding-left: 1.2rem !important;
            }
            li {
              margin-bottom: 0.2rem !important;
            }
            p {
              margin-bottom: 0.3rem !important;
            }
            h3 {
              margin-bottom: 0.3rem !important;
            }
            textarea {
              min-height: 100px !important;
            }
          }
        `}),e.jsx("div",{className:"print:fixed print:inset-0 print:z-0 print:pointer-events-none print:opacity-10 print:hidden sm:print:block",children:e.jsx("div",{className:"print:w-full print:h-full print:bg-repeat print:bg-center",style:{backgroundImage:"url('/imandcard/lovable-uploads/42960095-157c-47c9-a396-2e5de50863d8.png')",backgroundSize:"300px 300px"}})}),e.jsxs("div",{className:"print:hidden p-4",children:[e.jsxs(s,{onClick:()=>o("/our-team"),variant:"outline",className:"mb-4",children:[e.jsx(f,{className:"mr-2 h-4 w-4"}),"Back to Our Team"]}),e.jsx("span",{className:"text-red-600 text-sm font-semibold ml-4",children:'In order to save response, please change destination as "Save as PDF"'}),e.jsxs(s,{onClick:c,variant:"outline",className:"mb-4 ml-4",children:[e.jsx(g,{className:"mr-2 h-4 w-4"}),"Print Form"]})]}),e.jsxs("div",{className:"max-w-4xl mx-auto p-8 print:p-2 print:max-w-none print:relative print:z-10 print-watermark",children:[e.jsxs("div",{className:"text-center mb-6 print:mb-4",children:[e.jsx("h1",{className:"text-2xl font-bold text-[#0a3450] mb-2 print:mb-1 print:text-lg font-serif",children:"Internal Medicine and Cardiology"}),e.jsx("h2",{className:"text-xl font-semibold text-[#0a3450] mb-2 print:mb-1 print:text-base font-serif",children:"Clinical Rotation Form"}),e.jsx("div",{className:"text-red-600 text-sm font-semibold mb-3 print:mb-2 print:text-[10px]",children:"*Only fill form if connected to device that can PRINT or SAVE in PDF as this form does not save on phone*"}),e.jsx("p",{className:"text-sm text-gray-600 mb-4 print:mb-2 print:text-[10px] font-serif",children:"Date Revised: 6/2/26"})]}),e.jsxs("div",{className:"page-one space-y-4 print:space-y-2 text-sm leading-relaxed font-serif",children:[e.jsxs("div",{className:"grid grid-cols-2 gap-8 print:gap-4 mb-4 print:mb-3",children:[e.jsxs("div",{children:[e.jsx("label",{className:"font-semibold font-serif",children:"Student Name:"}),e.jsx(a,{value:i.studentName,onChange:t=>n("studentName",t.target.value),className:"mt-1 print:border-b print:border-l-0 print:border-r-0 print:border-t-0 print:rounded-none print:bg-transparent print:shadow-none font-serif"})]}),e.jsxs("div",{children:[e.jsx("label",{className:"font-semibold font-serif",children:"Rotation Dates:"}),e.jsx(a,{value:i.rotationDates,onChange:t=>n("rotationDates",t.target.value),className:"mt-1 print:border-b print:border-l-0 print:border-r-0 print:border-t-0 print:rounded-none print:bg-transparent print:shadow-none font-serif"})]})]}),e.jsx("div",{className:"border-2 border-gray-400 p-3 print:p-2 mb-4 print:mb-3 bg-gray-50 print:bg-white",children:e.jsx("p",{className:"text-sm print:text-[10px] font-semibold text-center",children:"Unofficial Until Approved by Physician. This form is available on our website"})}),e.jsx("p",{className:"mb-3 print:mb-2",children:e.jsx("strong",{children:"Dear Clinical Student,"})}),e.jsx("p",{className:"mb-4 print:mb-3",children:"Welcome to your outpatient rotation. This experience is critical to your growth as a future clinician."}),e.jsxs("div",{className:"mb-4 print:mb-3",children:[e.jsx("p",{className:"mb-2 print:mb-1",children:"Once the patient signs in and is confirmed on the schedule, you may take them to the triage room to assess vitals. Measure heart rate, blood pressure, temperature, and weight."}),e.jsx("p",{className:"mb-2 print:mb-1",children:"Confirm their medications and chart review accordingly."}),e.jsx("p",{className:"mb-2 print:mb-1",children:"Draft the note with a thorough yet focused patient history."}),e.jsx("p",{className:"mb-2 print:mb-1",children:"Practice empathy and professionalism — treat every patient like family."}),e.jsx("p",{className:"mb-2 print:mb-1",children:"Present cases concisely to the attending or resident physician."}),e.jsx("p",{className:"mb-2 print:mb-1",children:"The attending will review the physical exam with you present, and it is vital to document findings accordingly."}),e.jsx("p",{className:"mb-2 print:mb-1",children:"Respect patient confidentiality and autonomy at all times"}),e.jsx("p",{className:"mb-2 print:mb-1",children:"Dress professionally: Dress shirt, white coat, closed-toed shoes. Avoid revealing or unprofessional attire."}),e.jsx("p",{className:"mb-2 print:mb-1",children:"Maintain a respectful attitude with patients and staff"}),e.jsx("p",{className:"mb-3 print:mb-2",children:"No phone use during clinical hours unless medically necessary"})]}),e.jsxs("div",{className:"mb-4 print:mb-3",children:[e.jsx("h3",{className:"text-lg print:text-sm font-bold text-[#0a3450] mb-2 print:mb-2",children:"Core Clinical Skills"}),e.jsxs("div",{className:"mb-3 print:mb-2",children:[e.jsxs("p",{className:"mb-2 print:mb-1",children:[e.jsx("strong",{children:"Taking efficient focused histories:"})," Stick to the main concern. Avoid drifting off-topic. For example, if the patient presents with chest pain, focus on:"]}),e.jsxs("ul",{className:"list-disc pl-5 space-y-1 print:space-y-0",children:[e.jsx("li",{children:"Cardiac history"}),e.jsx("li",{children:"Associated symptoms"}),e.jsx("li",{children:"Risk factors"}),e.jsx("li",{children:"Pertinent positives/negatives"}),e.jsx("li",{children:"Tailor your questioning to the complaint and know what is relevant"})]})]}),e.jsxs("ul",{className:"list-disc pl-5 space-y-1 print:space-y-0",children:[e.jsx("li",{children:"Performing basic and directed physical exams - although the physician provider usually does this with the student present"}),e.jsx("li",{children:"Interpreting vitals and basic lab/test results"}),e.jsx("li",{children:"Presenting cases clearly and efficiently"}),e.jsx("li",{children:"Developing initial differential diagnoses and basic management plans"})]})]})]}),e.jsxs("div",{className:"page-two",children:[e.jsx("div",{className:"mb-4 print:mb-3",children:e.jsxs("p",{children:[e.jsx("strong",{children:"Documentation Requirements:"})," Notes should be well structured, organized, detailed, with provided reasoning of why a test, image, procedure is warranted for the patient."]})}),e.jsxs("div",{className:"mb-4 print:mb-3",children:[e.jsx("h3",{className:"text-lg print:text-sm font-bold text-[#0a3450] mb-2 print:mb-2",children:"Tips for an Effective, Concise History ~ 15 - 20 minutes:"}),e.jsxs("div",{className:"mb-3 print:mb-2 p-3 print:p-2 bg-gray-50 rounded",children:[e.jsx("p",{className:"mb-2 print:mb-1",children:e.jsx("strong",{children:"Introduce yourself professionally:"})}),e.jsx("p",{className:"italic",children:`"Hi - I'm a clinical student rotating here. I will be triaging your vitals (basic blood pressure, pulse, respiratory rate, etc.) and taking your basic history before Dr. Rahmatullah comes in. Is it okay if I call you Mr./Ms. [Last Name]?"`})]}),e.jsxs("ul",{className:"list-disc pl-5 space-y-2 print:space-y-1",children:[e.jsxs("li",{children:[e.jsx("strong",{children:"Chief Complaint (CC):"})," Patient's own words; why are they here?"]}),e.jsxs("li",{children:[e.jsx("strong",{children:"History of Present Illness (HPI):"})," Use OLDCARTS (Onset, Location, Duration, Character, Aggravating/Alleviating factors, Radiation, Timing, Severity)"]}),e.jsxs("li",{children:[e.jsx("strong",{children:"Past Medical History (PMH):"})," Chronic illnesses, hospitalizations, surgeries"]}),e.jsxs("li",{children:[e.jsx("strong",{children:"Confirm the list of current medications in the chart:"})," Include OTC, supplements. Do they take their medications regularly?"]}),e.jsxs("li",{children:[e.jsx("strong",{children:"Allergies:"})," Specify reaction"]}),e.jsxs("li",{children:[e.jsx("strong",{children:"Family History:"})," Focus on first-degree relatives; relevant conditions"]}),e.jsxs("li",{children:[e.jsx("strong",{children:"Social History:"})," Smoking, alcohol, drugs, occupation, living situation, stresses"]}),e.jsxs("li",{children:[e.jsx("strong",{children:"Review of Systems (ROS):"})," Based on presenting symptoms (keep focused)"]}),e.jsxs("li",{children:[e.jsx("strong",{children:"Vitals & Objective Data:"})," Report HR, BP, Temp, Weight + any key physical exam findings"]})]}),e.jsx("p",{className:"mt-3 print:mt-2 text-sm print:text-[10px]",children:"Avoid trying to ask the same questions that are already provided in the patient chart. That is why while awaiting for the patient to be called back, it is best to chart review. In EMR CureMD, when you go to the patients chart --> click on documents --> it shows the list of labeled folders. The labeled folders are in the patients charts. We scan to the chart so it is easily searchable as we have labeled section in charts."})]}),e.jsxs("div",{className:"mb-4 print:mb-3",children:[e.jsxs("ul",{className:"list-disc pl-5 space-y-1 print:space-y-0",children:[e.jsx("li",{children:"Be on time and stay engaged in participation"}),e.jsx("li",{children:"Communicate clearly and kindly"}),e.jsx("li",{children:"Sign out with the attending each day"})]}),e.jsx("p",{className:"mt-3 print:mt-2",children:"This rotation is an opportunity to build a foundation. Your professionalism, attention to detail, and empathy will make a difference for every patient you see."})]}),e.jsxs("div",{className:"mb-4 print:mb-3",children:[e.jsx("h3",{className:"text-lg print:text-sm font-bold text-[#0a3450] mb-2 print:mb-2",children:"Recommendation"}),e.jsx("p",{className:"mb-2 print:mb-1 font-serif",children:"LORs will only be offered to students who:"}),e.jsxs("ul",{className:"list-disc pl-5 space-y-1 print:space-y-0 mb-3 print:mb-2 font-serif",children:[e.jsx("li",{children:"Show strong clinical performance and professionalism,"}),e.jsx("li",{children:"partake interest in a research project, showing effort toward publication."})]}),e.jsx("p",{className:"mb-3 print:mb-2 font-serif",children:"Please share which interests you in medicine, why you chose the field, what makes you unique to the team. Also include what specific specialty you are interested in. Whether you are drawn to primary care, cardiology, internal medicine, research, patient education, or another area, we aim to tailor part of your experience to support your growth."}),e.jsxs("div",{className:"mb-4 print:mb-3",children:[e.jsx("label",{className:"font-semibold block mb-2 print:mb-1 font-serif"}),e.jsx(x,{value:i.personalInterest,onChange:t=>n("personalInterest",t.target.value),className:"border border-gray-400 h-28 print:h-24 p-2 print:p-1 print:border print:border-gray-400 print:bg-transparent print:shadow-none font-serif",rows:5})]})]}),e.jsxs("div",{className:"border-t border-gray-400 pt-4 print:pt-3 mt-6 print:mt-4",children:[e.jsx("p",{className:"font-semibold mb-3 print:mb-2 font-serif",children:"Print this out and bring it with your name and dates of rotation on your first day of orientation."}),e.jsxs("div",{className:"text-center text-sm print:text-[10px] text-gray-600",children:[e.jsx("p",{className:"mb-1 print:mb-0 font-serif",children:"© 2026 Internal Medicine and Cardiology. All rights reserved."}),e.jsx("p",{className:"mb-1 print:mb-0 font-serif",children:"1819 West Oak St. Kissimmee, FL 34741"}),e.jsx("p",{className:"font-serif",children:"Phone: (407) 870-8220 | Text: (407) 205-7780"})]})]})]})]})]})};export{k as default};
