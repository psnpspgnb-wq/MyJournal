import { HistoryPage } from "../components/HistoryPage";
import { localDateString } from "../data";

export default function ArchivePage() {
  return <HistoryPage initialDate={localDateString()} />;
}
