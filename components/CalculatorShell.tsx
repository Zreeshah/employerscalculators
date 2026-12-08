import CalculatorForm from "./CalculatorForm";
import type { NhsCalculatorPreset } from "@/content/types";
import type { TeacherRegion } from "@/data/teachers-pay-scales";
import type { CalculatorKind } from "@/lib/calculators";

// Shared wrapper every calculator page uses: input panel + live result panel,
// calculator front-and-center above the fold.
export default function CalculatorShell({
  kind,
  defaults,
  nhsPreset,
  teacherRegion,
}: {
  kind: CalculatorKind;
  defaults?: Record<string, number>;
  nhsPreset?: NhsCalculatorPreset;
  teacherRegion?: TeacherRegion;
}) {
  return (
    <section aria-label="Calculator">
      <CalculatorForm kind={kind} defaults={defaults} nhsPreset={nhsPreset} teacherRegion={teacherRegion} />
    </section>
  );
}
