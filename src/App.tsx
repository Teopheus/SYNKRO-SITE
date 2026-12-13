import { useState } from 'react';
import { Navbar } from './components/Navbar';
import { HeroConsole } from './components/HeroConsole';
import { ProblemSolutionAndPillars } from './components/ProblemSolutionAndPillars';
import { SyntheticReportSection } from './components/SyntheticReportSection';
import { RoadmapFaqFooter } from './components/RoadmapFaqFooter';
import { DemoModal, PdfPreviewModal, PolicyModal } from './components/DemoModal';
import { MovementTotals, SyntheticMovementRow } from './utils/wmsLogic';

export default function App() {
  const [demoModalOpen, setDemoModalOpen] = useState(false);
  const [policyModalOpen, setPolicyModalOpen] = useState(false);
  const [pdfPreviewData, setPdfPreviewData] = useState<{
    clientLabel: string;
    periodLabel: string;
    rows: Array<
      SyntheticMovementRow & {
        physicalBoxes: number;
        freeBoxes: number;
        totalWeightKg: number;
      }
    >;
    totals: MovementTotals;
  } | null>(null);

  return (
    <div className="min-h-screen bg-[#F8FAFC] text-[#0F172A]">
      <Navbar onOpenDemoModal={() => setDemoModalOpen(true)} />

      <main>
        <HeroConsole onOpenDemoModal={() => setDemoModalOpen(true)} />

        <ProblemSolutionAndPillars />

        <SyntheticReportSection
          onOpenPdfPreview={(clientLabel, periodLabel, rows, totals) =>
            setPdfPreviewData({ clientLabel, periodLabel, rows, totals })
          }
        />

        <RoadmapFaqFooter
          onOpenDemoModal={() => setDemoModalOpen(true)}
          onOpenPolicyModal={() => setPolicyModalOpen(true)}
        />
      </main>

      <DemoModal
        open={demoModalOpen}
        onClose={() => setDemoModalOpen(false)}
      />

      <PolicyModal
        open={policyModalOpen}
        onClose={() => setPolicyModalOpen(false)}
      />

      <PdfPreviewModal
        data={pdfPreviewData}
        onClose={() => setPdfPreviewData(null)}
      />
    </div>
  );
}
