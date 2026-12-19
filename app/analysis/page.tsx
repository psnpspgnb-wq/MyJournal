import { AnalysisPage } from "../components/AnalysisPage";
import { localDateString } from "../data";

export default function AnalysisRoute() {
  return <AnalysisPage initialDate={localDateString()} />;
}
