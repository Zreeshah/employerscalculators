import type { Metadata } from "next";
import CalculatorForm from "@/components/CalculatorForm";
import employeeCost from "@/content/calculators/employee-cost";
import "./widget.css";

export const metadata: Metadata = {
  title: "Employee Cost Calculator Widget",
  description: "Embedded view of the UK Employee Cost Calculator.",
  robots: { index: false, follow: true },
  alternates: { canonical: "/employee-cost-calculator/" },
};

export default function EmployeeCostWidget() {
  return (
    <div data-embed-view className="mx-auto max-w-6xl px-3 py-5 sm:px-5">
      <h1 className="mb-4 text-xl font-semibold sm:text-2xl">Employee Cost Calculator</h1>
      <CalculatorForm kind="employee-cost" defaults={employeeCost.defaults} />
      <p className="mt-4 text-sm text-ink/70">
        Estimate only.{" "}
        <a href="/employee-cost-calculator/" target="_blank" rel="noopener noreferrer" className="font-medium text-accent-strong underline">
          Open the full Employee Cost Calculator
        </a>
      </p>
    </div>
  );
}
